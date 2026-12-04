# DexPort screenshot showcases

Edit [site/showcases.json](site/showcases.json) to manage sections. Save valid JSON, then restart the local server. Each enabled entry gets the same responsive layout, scroll entrance and replay behavior. Missing files, stale previews and unavailable public approvals display the existing placeholder.

## Replace or add a screenshot

1. Put the PNG in `assets/`. For a replacement, keep the existing filename or update `filename` in the entry. Keep a backup of any original you replace.
2. For a new section, add a unique lowercase hyphenated `id`, a simple PNG filename, and the visible `label`, `headline`, `description` and descriptive `alt`. Set `enabled` to `true` and `visibility` to `"private"`.
3. Choose a numeric `order` (lowest first) and `alignment` of `"left"`, `"right"` or `"center"`. Update wording in the same entry. To hide a section set `enabled` to `false`; to remove it, delete its entry.
4. From PowerShell, with the preview stopped, run:

```powershell
Set-Location 'D:\DexPort Website\site'
npm.cmd run update-screenshots
npm.cmd run dev
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/). The encoder preserves PNG originals, reads the new dimensions, creates JPEGs without upscaling, and skips unchanged, verified derivatives. Malformed JSON stops startup with a parse error. Invalid or duplicate entries are skipped with a warning. If an image is missing, check its filename, confirm it is a valid PNG, regenerate and restart the preview.

## Configure automatic focal regions

Use `"animation": "standard"` for the base entrance, `"lift"` for vertical detail accents, or `"sweep"` for horizontal accents. Add up to three `focalRegions`, each an array of normalized `[left, top, width, height]` values relative to the whole image. For example, `[0.17, 0.01, 0.24, 0.25]` begins 17% from the left and 1% from the top. Keep each rectangle inside the image and use positive dimensions smaller than 1.

After changing the screenshot, check the rectangles against the new UI and set `focalSha256` to the new source hash. Missing, invalid or stale focal regions use the standard entrance. Reduced motion and narrow screens skip cropped accents.

```powershell
(Get-FileHash -Algorithm SHA256 '..\assets\DexPort_Overview_4x.png').Hash.ToLowerInvariant()
```

## Approve or revoke a public screenshot

Review the actual PNG and every generated JPEG before explicitly approving their contents. For the Overview example, generate derivatives first and get both hashes from the `site/` directory:

```powershell
npm.cmd run update-screenshots
(Get-FileHash -Algorithm SHA256 '..\assets\DexPort_Overview_4x.png').Hash.ToLowerInvariant()
(Get-FileHash -Algorithm SHA256 '..\.dexport-local-preview\overview.json').Hash.ToLowerInvariant()
```

Set `visibility` to `"public"`, copy those values to `approvedSourceSha256` and `approvedManifestSha256` respectively, then run `npm.cmd run build`. The build verifies the source bytes and every derivative against the approved manifest and emits only the verified JPEGs. A changed PNG, manifest, or derivative invalidates the release gate. To revoke approval, set `visibility` to `"private"`, remove both approval hashes, and rebuild. Deploy only separately authorized `site/dist/` output. The approval hashes are local project configuration, not authorization to deploy.

## Future Calendar & Slots example

This example is documentation only. Change `enabled` to `true` only after adding the PNG and choosing to preview it.

```json
{
  "id": "calendar-slots",
  "label": "Calendar & Slots",
  "headline": "See your publishing schedule.",
  "description": "Review scheduled releases in the calendar.",
  "alt": "DexPort Calendar & Slots screen showing scheduled releases",
  "filename": "DexPort_Calendar_Slots.png",
  "order": 30,
  "alignment": "center",
  "enabled": false,
  "animation": "standard",
  "visibility": "private"
}
```
