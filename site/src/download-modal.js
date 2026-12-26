export function setupDownloadModal() {
  const dialog = document.getElementById('dxp-download-modal');
  if (!dialog) return;

  const platformWarn = document.getElementById('dxp-dl-platform-note');
  let lastTrigger = null;

  const isWindows = () => {
    const uaData = navigator.userAgentData;
    if (uaData && typeof uaData.platform === 'string') {
      return /win/i.test(uaData.platform);
    }
    return /win/i.test(navigator.platform || navigator.userAgent || '');
  };

  const restoreFocus = () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      try { lastTrigger.focus(); } catch (_) {}
    }
    lastTrigger = null;
  };

  const openModal = (trigger) => {
    lastTrigger = trigger || document.activeElement || null;
    if (platformWarn) {
      platformWarn.hidden = isWindows();
    }
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  const closeModal = () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      restoreFocus();
    }
  };

  dialog.addEventListener('close', restoreFocus);

  for (const trigger of document.querySelectorAll('[data-open-download]')) {
    trigger.addEventListener('click', (ev) => {
      ev.preventDefault();
      openModal(trigger);
    });
  }

  for (const closer of dialog.querySelectorAll('[data-close-download]')) {
    closer.addEventListener('click', closeModal);
  }

  dialog.addEventListener('click', (ev) => {
    if (ev.target === dialog) closeModal();
  });
}
