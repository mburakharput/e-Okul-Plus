(() => {
  'use strict';
  if (window !== window.top || !/\/IOK10016\.aspx$/i.test(location.pathname)) return;
  if (document.querySelector('#oa-dev-helper')) return;

  const FILTER_RE = /sınıf|sinif|şube|sube|dönem|donem|ders|alan|öğrenci|ogrenci|kurum|yıl|yil/i;

  function findEvaluationSelects() {
    const all = [...document.querySelectorAll('select')].filter(s => {
      if (s.closest('#oa-sync-ready,#oa-dev-helper,#oa-main-menu')) return false;
      if (s.disabled || !s.getClientRects().length || s.options.length < 2) return false;
      const meta = `${s.name || ''} ${s.id || ''} ${s.getAttribute('aria-label') || ''}`;
      if (FILTER_RE.test(meta)) return false;
      return true;
    });
    return all;
  }

  function optionList(selects) {
    if (!selects.length) return [];
    const seen = new Map();
    for (const s of selects) {
      for (const opt of s.options) {
        const val = String(opt.value || '').trim();
        const label = String(opt.textContent || '').trim();
        if (!val && !label) continue;
        if (!seen.has(val)) seen.set(val, label || val);
      }
    }
    return [...seen.entries()];
  }

  const panel = document.createElement('section');
  panel.id = 'oa-sync-ready';
  panel.dataset.helper = 'development';
  panel.style.cssText = 'position:fixed;right:14px;bottom:14px;width:390px;max-width:95vw;max-height:75vh;overflow:auto;z-index:2147483500;background:#fff;border:1px solid #dce3f4;border-radius:16px;padding:16px;color:#243b72;font:13px/1.5 system-ui;box-shadow:0 8px 30px #20335722';

  const title = document.createElement('h3');
  title.textContent = 'e-Okul+ · Gelişim Düzeyleri';
  title.style.cssText = 'margin:0 0 8px;color:#3048a5;font-size:14px';

  const info = document.createElement('p');
  info.style.cssText = 'margin:0 0 10px;font-size:12px;color:#475569';

  const select = document.createElement('select');
  select.style.cssText = 'width:100%;padding:8px;border:1px solid #d7e0f4;border-radius:8px;margin-bottom:8px';

  const onlyEmptyLabel = document.createElement('label');
  onlyEmptyLabel.style.cssText = 'display:flex;align-items:center;gap:6px;margin-bottom:10px;font-size:12px';
  const onlyEmpty = document.createElement('input');
  onlyEmpty.type = 'checkbox';
  onlyEmpty.checked = true;
  onlyEmptyLabel.append(onlyEmpty, document.createTextNode('Yalnız boş bırakılan satırları doldur'));

  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';

  const refreshBtn = document.createElement('button');
  refreshBtn.type = 'button';
  refreshBtn.textContent = 'Alanları Tara';
  refreshBtn.style.cssText = 'padding:8px 12px;border:1px solid #dce3f4;border-radius:8px;background:#eef2ff;color:#243b72;cursor:pointer;font-weight:600';

  const applyBtn = document.createElement('button');
  applyBtn.type = 'button';
  applyBtn.textContent = 'Seçimi Uygula';
  applyBtn.className = 'primary';
  applyBtn.style.cssText = 'padding:8px 12px;border:none;border-radius:10px;cursor:pointer;font-weight:600';

  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.style.cssText = 'margin:10px 0 0;font-size:12px;color:#0f766e';

  const kvkk = document.createElement('small');
  kvkk.textContent = 'KVKK: Tüm işlemler yalnızca tarayıcınızda yapılır; veriler dışarı gönderilmez. Kaydetmek için e-Okul’un kendi Kaydet düğmesini kullanın.';
  kvkk.style.cssText = 'display:block;margin-top:8px;font-size:11px;color:#64748b';

  function scan() {
    const selects = findEvaluationSelects();
    select.innerHTML = '';
    const opts = optionList(selects);
    if (!selects.length || !opts.length) {
      info.textContent = 'Bu ekranda henüz doldurulabilir gelişim düzeyi kutusu bulunamadı. Sınıf/öğrenci listesini açıp “Alanları Tara”ya basın.';
      applyBtn.disabled = true;
      return;
    }
    info.textContent = `${selects.length} değerlendirme alanı bulundu. Toplu uygulamak istediğiniz düzeyi seçin:`;
    for (const [val, label] of opts) {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = label;
      select.append(o);
    }
    applyBtn.disabled = false;
  }

  refreshBtn.onclick = scan;
  applyBtn.onclick = async () => {
    const selects = findEvaluationSelects();
    const target = select.value;
    const candidates = onlyEmpty.checked
      ? selects.filter(s => !String(s.value || '').trim() || String(s.value) === '0' || /^seç/i.test(s.options[s.selectedIndex]?.textContent || ''))
      : selects;
    if (!candidates.length) {
      status.textContent = 'Uygulanacak uygun satır bulunamadı.';
      return;
    }
    const label = select.options[select.selectedIndex]?.textContent || target;
    if (!confirm(`${candidates.length} değerlendirme alanına “${label}” uygulanacak. Kaydetme yapılmaz; onaylıyor musunuz?`)) return;
    let changed = 0;
    for (const s of candidates) {
      if (globalThis.OAPace?.isSessionBlocked?.(document)) {
        status.textContent = `Oturum/güvenlik kodu algılandı; ${changed}. alanda güvenli olarak durduruldu.`;
        return;
      }
      if ([...s.options].some(o => o.value === target)) {
        globalThis.OAPace?.focusRow?.(s);
        s.value = target;
        s.dispatchEvent(new Event('change', { bubbles: true }));
        changed++;
        await globalThis.OAPace?.fieldPause?.();
        await globalThis.OAPace?.maybeRestPause?.(changed);
      }
    }
    status.textContent = `${changed} alan güncellendi. Kontrol edip e-Okul’un Kaydet düğmesine basabilirsiniz.`;
  };

  row.append(refreshBtn, applyBtn);
  panel.append(title, info, select, onlyEmptyLabel, row, status, kvkk);
  document.body.append(panel);
  globalThis.OADecoratePanel?.(panel);
  scan();
})();
