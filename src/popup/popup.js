(() => {
  'use strict';
  const menu = document.querySelector('#menu');
  const status = document.querySelector('#status');
  const clearBtn = document.querySelector('#kvkk-clear');
  const paceToggle = document.querySelector('#pace-toggle');
  const paceOptions = document.querySelector('#pace-options');
  const paceMinutes = document.querySelector('#pace-minutes');
  const paceNote = document.querySelector('#pace-note');
  const PACE_KEY = 'oa:pace-settings';

  function renderPace(enabled, minutes) {
    if (paceToggle) paceToggle.checked = enabled;
    if (paceMinutes) paceMinutes.value = String(minutes || 0);
    if (paceOptions) paceOptions.style.display = enabled ? 'block' : 'none';
    if (paceNote) {
      paceNote.textContent = enabled
        ? (minutes ? `Açık: hedef ${minutes} dk + güvenli bekleme.` : 'Açık: istekler arası 3–7 sn güvenli bekleme.')
        : 'Kapalı: bekleme eklenmez.';
    }
  }

  async function savePace() {
    const next = { enabled: Boolean(paceToggle?.checked), minutes: Number(paceMinutes?.value || 0) };
    renderPace(next.enabled, next.minutes);
    try {
      await OAWebExt.storage.local.set({ [PACE_KEY]: next });
    } catch (e) {
      status.textContent = e?.message || 'Hız ayarı kaydedilemedi.';
    }
  }

  if (paceToggle && paceMinutes) {
    OAWebExt.storage.local.get(PACE_KEY).then(data => {
      const saved = data?.[PACE_KEY];
      renderPace(saved?.enabled === true, Number(saved?.minutes || 0));
    }).catch(() => renderPace(false, 0));
    paceToggle.onchange = savePace;
    paceMinutes.onchange = savePace;
  }

  if (clearBtn) {
    clearBtn.onclick = async () => {
      if (!confirm('Eklentinin tarayıcıdaki tüm geçici kayıtları temizlenecek. e-Okul verileri etkilenmez. Devam edilsin mi?')) return;
      try {
        await OAWebExt.storage.local.clear();
        renderPace(false, 0);
        status.textContent = 'Geçici eklenti verileri temizlendi.';
      } catch (e) {
        status.textContent = e?.message || 'Temizleme yapılamadı.';
      }
    };
  }

  for (const [key, title, description, path] of OAMenu) {
    const button = document.createElement('button');
    const name = document.createElement('strong');
    const detail = document.createElement('span');
    name.textContent = (globalThis.OAMenuIcons?.[key] || '✨') + '  ' + title.replace(/^👥\s*/, '');
    detail.textContent = description;
    button.append(name, detail);
    button.onclick = async () => {
      try {
        const [tab] = await OAWebExt.tabs.query({ active: true, currentWindow: true });
        if (tab?.url?.startsWith('https://e-okul.meb.gov.tr/')) {
          const r = await OAWebExt.tabs.sendMessage(tab.id, { bridge: 'oa-menu', action: 'navigate', screen: key }, { frameId: 0 });
          if (!r?.ok) throw Error(r?.error || 'e-Okul sayfasını yenileyin.');
        } else if (key === 'photos') {
          const opened = await OAWebExt.tabs.query({ url: 'https://e-okul.meb.gov.tr/*' });
          if (opened.length !== 1) throw Error('İşlem yapacağınız açık e-Okul sekmesini seçip Fotoğraf İşlemleri menüsüne yeniden tıklayın.');
          const target = opened[0];
          const result = await OAWebExt.tabs.sendMessage(target.id, { bridge: 'oa-menu', action: 'navigate', screen: key }, { frameId: 0 });
          if (!result?.ok) throw Error(result?.error || 'e-Okul sayfasını yenileyin.');
          await OAWebExt.tabs.update(target.id, { active: true });
        } else {
          await OAWebExt.tabs.create({ url: 'https://e-okul.meb.gov.tr/IlkOgretim/OKL/' + path });
        }
        window.close();
      } catch (e) {
        status.textContent = e.message;
      }
    };
    menu.append(button);
  }
})();
