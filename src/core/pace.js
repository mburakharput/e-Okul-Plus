(function(root) {
  'use strict';
  const STORAGE_KEY = 'oa:pace-settings';
  const durations = [5, 10, 15, 30, 45, 60];
  let settings = {enabled: false, minutes: 0};

  function applySettings(raw) {
    if (!raw || typeof raw !== 'object') {
      settings = {enabled: false, minutes: 0};
      return;
    }
    const mins = Number(raw.minutes);
    settings = {
      enabled: raw.enabled === true,
      minutes: durations.includes(mins) ? mins : 0
    };
  }

  function loadSettings() {
    try {
      const storage = root.OAWebExt?.storage?.local || root.chrome?.storage?.local;
      if (!storage?.get) return Promise.resolve(settings);
      return Promise.resolve(storage.get(STORAGE_KEY)).then(data => {
        applySettings(data?.[STORAGE_KEY]);
        return settings;
      }).catch(() => settings);
    } catch {
      return Promise.resolve(settings);
    }
  }

  try {
    const onChanged = root.OAWebExt?.storage?.onChanged || root.chrome?.storage?.onChanged;
    onChanged?.addListener?.((changes, area) => {
      if (area === 'local' && changes[STORAGE_KEY]) applySettings(changes[STORAGE_KEY].newValue);
    });
  } catch {}
  void loadSettings();

  function isEnabled() {
    return settings.enabled === true;
  }

  function getSettings() {
    return {...settings};
  }

  function selector(defaultLabel) {
    const label = document.createElement('label');
    const input = document.createElement('select');
    label.append('Hedef işlem süresi ', input);
    if (defaultLabel) {
      const option = document.createElement('option');
      option.value = '0';
      option.textContent = defaultLabel;
      input.append(option);
    }
    for (const minutes of durations) {
      const option = document.createElement('option');
      option.value = String(minutes);
      option.textContent = minutes + ' dk';
      input.append(option);
    }
    input.value = String(settings.minutes || 0);
    return {label, input, minutes: () => Number(input.value)};
  }

  function interval(minutes, count) {
    if (!durations.includes(minutes) || !Number.isInteger(count) || count < 1) {
      throw Error('Süre veya işlem sayısı geçersiz.');
    }
    return count === 1 ? 0 : Math.max(1000, Math.ceil(minutes * 60000 / (count - 1)));
  }

  function wait(ms, signal) {
    if (signal?.aborted) return Promise.resolve(false);
    if (ms <= 0) return Promise.resolve(true);
    return new Promise(resolve => {
      const timer = setTimeout(() => finish(true), ms);
      const cancel = () => finish(false);
      function finish(completed) {
        clearTimeout(timer);
        signal?.removeEventListener('abort', cancel);
        resolve(completed);
      }
      signal?.addEventListener('abort', cancel, {once: true});
    });
  }

  function schedule(minutes, count) {
    if (!isEnabled()) return {gap: 0, nextAt: 0, endsAt: Infinity};
    const m = minutes || settings.minutes;
    if (!m) return {gap: randomGap(3000, 7000), nextAt: 0, endsAt: Date.now() + 60 * 60000};
    return {gap: interval(m, count), nextAt: 0, endsAt: Date.now() + (m + 10) * 60000};
  }

  function remaining(pace) {
    if (!isEnabled()) return 0;
    return Math.max(0, (pace?.nextAt || 0) - Date.now());
  }

  function mark(pace) {
    if (pace && isEnabled()) pace.nextAt = Date.now() + pace.gap;
  }

  function randomGap(minimum, maximum) {
    return minimum + Math.floor(Math.random() * (maximum - minimum + 1));
  }

  function stepDelay(minutes, count, minimum, maximum) {
    if (!isEnabled() || count === 1) return 0;
    const m = minutes || settings.minutes;
    const target = m ? interval(m, count) : 0;
    return Math.max(target, randomGap(minimum, maximum));
  }

  let requestTail = Promise.resolve();
  let nextRequestAt = 0;
  const documentLifetime = new AbortController();
  root.addEventListener?.('pagehide', () => documentLifetime.abort(), {once: true});

  function request(send, signal = documentLifetime.signal) {
    if (!isEnabled()) return send();
    const task = requestTail.then(async () => {
      const ready = await wait(Math.max(0, nextRequestAt - Date.now()), signal);
      if (!ready || signal.aborted || documentLifetime.signal.aborted) {
        throw new DOMException('İşlem durduruldu.', 'AbortError');
      }
      try {
        return await send();
      } finally {
        if (isEnabled()) nextRequestAt = Date.now() + randomGap(3000, 7000);
      }
    });
    requestTail = task.catch(() => {});
    return task;
  }

  const navigationGaps = {menu: 3000, reading: 4000, studentBooks: 5000, dates: 6000, library: 6000};
  const navigationKey = 'oa:last-automated-navigation';

  function recordNavigation(kind) {
    if (!isEnabled()) return;
    root.sessionStorage?.setItem(navigationKey, Date.now() + ':' + (navigationGaps[kind] || 3000));
  }

  function claimNavigation(kind) {
    if (!isEnabled()) return 0;
    const gap = navigationGaps[kind] || 3000;
    const now = Date.now();
    const [last, lastGap] = (root.sessionStorage?.getItem(navigationKey) || '').split(':').map(Number);
    const left = last + Math.max(lastGap || 0, gap) - now;
    if (left > 0 && left <= 6000) return left;
    recordNavigation(kind);
    return 0;
  }

  async function waitNavigation(kind) {
    if (!isEnabled()) return true;
    while (!documentLifetime.signal.aborted) {
      const delay = claimNavigation(kind);
      if (!delay) return true;
      if (!(await wait(delay, documentLifetime.signal))) break;
    }
    return false;
  }

  function focusRow(el) {
    if (!isEnabled() || !el || typeof el.scrollIntoView !== 'function') return;
    try {
      el.scrollIntoView({behavior: 'smooth', block: 'center'});
    } catch {}
  }

  function fieldPause(signal) {
    if (!isEnabled()) return Promise.resolve(true);
    return wait(randomGap(200, 700), signal);
  }

  function maybeRestPause(processedCount, signal) {
    if (!isEnabled() || !Number.isInteger(processedCount) || processedCount < 1) {
      return Promise.resolve(true);
    }
    const checkpoint = randomGap(10, 15);
    if (processedCount % checkpoint !== 0) return Promise.resolve(true);
    return wait(randomGap(10000, 25000), signal);
  }

  function isSessionBlocked(doc = root.document) {
    if (!doc) return false;
    const text = String(doc.body?.innerText || '').toLocaleLowerCase('tr-TR');
    return /güvenlik kodu|oturumunuz sonland|lütfen yeniden giriş|kullanıcı adı.*şifre/.test(text);
  }

  const api = {
    STORAGE_KEY,
    durations,
    isEnabled,
    getSettings,
    loadSettings,
    selector,
    interval,
    wait,
    schedule,
    remaining,
    mark,
    request,
    stepDelay,
    focusRow,
    fieldPause,
    maybeRestPause,
    isSessionBlocked,
    claimNavigation,
    waitNavigation,
    recordNavigation
  };
  root.OAPace = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
