(function(root) {
  'use strict';

  async function readTableRows(file) {
    if (!file) throw Error('Önce bir dosya seçin.');
    if (!file.size || file.size > 20 * 1024 * 1024) throw Error('Dosya en fazla 20 MB olabilir.');
    const ext = (file.name.split('.').pop() || '').toLowerCase();

    if (ext === 'xlsx' || ext === 'xls') {
      if (typeof XLSX === 'undefined') throw Error('Excel okuyucu yüklenemedi.');
      const book = XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' });
      const rows = [];
      for (const name of book.SheetNames) {
        rows.push(...XLSX.utils.sheet_to_json(book.Sheets[name], { header: 1, defval: '', raw: false }));
      }
      return { ext, rows };
    }

    if (ext === 'docx') {
      if (typeof fflate === 'undefined') throw Error('Word okuyucu yüklenemedi.');
      const entries = fflate.unzipSync(new Uint8Array(await file.arrayBuffer()), {
        filter: e => e.name === 'word/document.xml' && e.originalSize <= 20 * 1024 * 1024
      });
      const xml = entries['word/document.xml'];
      if (!xml) throw Error('Word belgesi okunamadı.');
      const doc = new DOMParser().parseFromString(fflate.strFromU8(xml), 'application/xml');
      if (doc.querySelector('parsererror')) throw Error('Word belgesi bozuk.');
      const tables = [...doc.getElementsByTagNameNS('*', 'tbl')].filter(t => !t.parentElement?.closest('tbl'));
      const rows = [];
      if (tables.length) {
        for (const t of tables) {
          for (const tr of [...t.getElementsByTagNameNS('*', 'tr')]) {
            rows.push([...tr.children].filter(c => c.localName === 'tc').map(c =>
              [...c.getElementsByTagNameNS('*', 't')].map(n => n.textContent).join('').trim()
            ));
          }
        }
      } else {
        for (const p of [...doc.getElementsByTagNameNS('*', 'p')]) {
          const line = [...p.getElementsByTagNameNS('*', 't')].map(n => n.textContent).join('').trim();
          if (line) {
            const m = line.match(/^(\d{1,12})\s*[-–;,\t:]\s*(.+)$/);
            rows.push(m ? [m[1], m[2].trim()] : [line]);
          }
        }
      }
      return { ext, rows };
    }

    if (ext === 'pdf') {
      if (typeof pdfjsLib === 'undefined') throw Error('PDF okuyucu yüklenemedi.');
      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        isEvalSupported: false,
        useSystemFonts: true
      }).promise;
      try {
        if (pdf.numPages > 40) throw Error('PDF en fazla 40 sayfa olabilir.');
        const rows = [];
        for (let p = 1; p <= pdf.numPages; p++) {
          const content = await (await pdf.getPage(p)).getTextContent();
          const lines = new Map();
          for (const item of content.items) {
            if (!item.str?.trim()) continue;
            const y = Math.round(item.transform[5] / 4) * 4;
            if (!lines.has(y)) lines.set(y, []);
            lines.get(y).push(item);
          }
          for (const [, items] of [...lines].sort((a, b) => b[0] - a[0])) {
            const sorted = items.sort((a, b) => a.transform[4] - b.transform[4]);
            const cells = [];
            let end = -Infinity;
            for (const item of sorted) {
              const x = item.transform[4];
              if (cells.length && x - end < 10) cells[cells.length - 1] += ' ' + item.str;
              else cells.push(item.str);
              end = x + item.width;
            }
            rows.push(cells);
          }
        }
        return { ext, rows };
      } finally {
        await pdf.destroy();
      }
    }

    if (ext === 'csv' || ext === 'tsv' || ext === 'txt') {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter(l => l.trim());
      const rows = lines.map(l =>
        (l.includes('\t') ? l.split('\t') : l.includes(';') ? l.split(';') : l.split(',')).map(c => c.trim())
      );
      return { ext, rows };
    }

    if (ext === 'json') {
      return { ext, data: JSON.parse(await file.text()), rows: [] };
    }

    throw Error('Desteklenen dosya türleri: Word (.docx), PDF, Excel (.xlsx/.xls), CSV veya JSON.');
  }

  function extractNoAndText(rows) {
    const out = [];
    for (const r of rows || []) {
      const cells = (Array.isArray(r) ? r : []).map(v => String(v ?? '').trim()).filter(Boolean);
      if (cells.length < 2) continue;
      const noIdx = cells.findIndex(c => /^\d{1,12}$/.test(c));
      if (noIdx < 0) continue;
      const rest = cells.filter((_, i) => i !== noIdx);
      const text = rest[rest.length - 1];
      if (text && text.length > 1) out.push({ student_no: cells[noIdx], text });
    }
    return out;
  }

  const api = { readTableRows, extractNoAndText };
  root.OAFileReader = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
