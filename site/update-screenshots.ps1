$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function Get-Sha256($path) {
    $stream = [IO.File]::OpenRead($path)
    $algorithm = [Security.Cryptography.SHA256]::Create()
    try { [BitConverter]::ToString($algorithm.ComputeHash($stream)).Replace('-', '').ToLowerInvariant() }
    finally { $algorithm.Dispose(); $stream.Dispose() }
}

$root = Split-Path -Parent $PSScriptRoot
$output = Join-Path $root '.dexport-local-preview'
$staging = Join-Path $output ([Guid]::NewGuid().ToString('N'))
$sources = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'showcases.json') -Raw | ConvertFrom-Json
$seen = @{}
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$options = [Drawing.Imaging.EncoderParameters]::new(1)
$options.Param[0] = [Drawing.Imaging.EncoderParameter]::new([Drawing.Imaging.Encoder]::Quality, [long]93)
$null = New-Item -ItemType Directory -Path $staging -Force
try {
    foreach ($entry in $sources) {
        $name = $entry.id
        if ($entry.enabled -isnot [bool] -or !$entry.enabled -or $name -isnot [string] -or
            $name -cnotmatch '^[a-z][a-z0-9-]{0,47}$' -or $seen.ContainsKey($name) -or
            $entry.filename -isnot [string] -or $entry.filename -notmatch '^[a-zA-Z0-9][a-zA-Z0-9_-]*[.]png$') { continue }
        $seen[$name] = $true
        $original = Join-Path (Join-Path $root 'assets') $entry.filename
        try {
            $sourceHash = Get-Sha256 $original
            $source = [Drawing.Image]::FromFile($original)
        } catch {
            Write-Warning ("Missing or invalid PNG for {0}. {1}" -f $name, $_.Exception.Message)
            continue
        }
        try {
            if ($source.RawFormat.Guid -ne [Drawing.Imaging.ImageFormat]::Png.Guid) {
                Write-Warning "Expected a PNG for $name."
                continue
            }
            $widths = 768, 1120, 1600, 2240 | ForEach-Object { [Math]::Min($_, $source.Width) } | Sort-Object -Unique
            $index = Join-Path $output "$name.json"
            if (Test-Path -LiteralPath $index -PathType Leaf) {
                try {
                    $existing = Get-Content -LiteralPath $index -Raw | ConvertFrom-Json
                    $unchanged = $existing.encoder -eq 1 -and $existing.sourceSha256 -ceq $sourceHash
                    foreach ($width in $widths) {
                        $filename = "$name-$width.jpg"
                        $digest = Get-Sha256 (Join-Path $output $filename)
                        $unchanged = $unchanged -and $existing.derivatives.$filename -ceq $digest
                    }
                    if ($unchanged) { Write-Output "$name unchanged"; continue }
                } catch { }
            }
            $manifest = @{ encoder = 1; sourceSha256 = $sourceHash; derivatives = @{} }
            foreach ($width in $widths) {
                $height = [Math]::Max(1, [int][Math]::Round($width * $source.Height / $source.Width))
                $bitmap = [Drawing.Bitmap]::new($width, $height, [Drawing.Imaging.PixelFormat]::Format24bppRgb)
                try {
                    $graphics = [Drawing.Graphics]::FromImage($bitmap)
                    try {
                        $graphics.Clear([Drawing.Color]::FromArgb(11, 11, 13))
                        $graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                        $graphics.DrawImage($source, 0, 0, $width, $height)
                    } finally { $graphics.Dispose() }
                    $filename = "$name-$width.jpg"
                    $target = Join-Path $staging $filename
                    $bitmap.Save($target, $jpeg, $options)
                    $manifest.derivatives[$filename] = Get-Sha256 $target
                } finally { $bitmap.Dispose() }
            }
            $manifest | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $staging "$name.json") -Encoding Ascii
            Write-Output "$name ($($source.Width) x $($source.Height)): $($widths -join ', ') px"
        } finally { $source.Dispose() }
    }
    foreach ($file in Get-ChildItem -LiteralPath $staging -File) {
        [IO.File]::Copy($file.FullName, (Join-Path $output $file.Name), $true)
    }
} finally {
    $options.Dispose()
    Get-ChildItem -LiteralPath $staging -File | ForEach-Object { Remove-Item -LiteralPath $_.FullName }
    Remove-Item -LiteralPath $staging
}
