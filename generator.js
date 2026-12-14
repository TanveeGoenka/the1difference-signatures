/* The One Difference – signature generator.
   buildSignature() returns the email-safe HTML (tables + inline CSS, no JS). The same function
   writes signatures/*.html (node tools/build_signatures.js) and drives the live preview. */
(function (root) {
  'use strict';

  var CONFIG = {
    // Gmail and Outlook can only show images that live online. These are served by GitHub Pages
    // from this repository's /assets folder, so updating a file there updates every signature.
    assetBaseUrl: 'https://tanveegoenka.github.io/the1difference-signatures/assets/',
    // Optional per-file overrides (leave empty to use assetBaseUrl).
    assetUrls: {}
  };

  var DEFAULTS = {
    name: 'Tanvee Goenka', title: 'Design & Research', email: 'tanvee@the1difference.in',
    phone: '+91 98XXX XXXXX', location: 'Pune, India', website: 'www.the1difference.in'
  };

  var THEMES = {
    light: { bg: '#FFFFFF', name: '#0B3A54', title: '#5E86A6', text: '#0F4A63', sep: '#A9BCC6', divider: '#CFE6EE' },
    dark:  { bg: '#002442', name: '#FFFFFF', title: '#6DB5E6', text: '#E8F2F8', sep: '#9DBBD0', divider: '#17B3CE' }
  };

  var FONT = "Arial,Helvetica,sans-serif";

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad(base) { return base && base.slice(-1) !== '/' ? base + '/' : (base || 'assets/'); }
  function spacer(w, h) {
    return '<td width="' + w + '"' + (h ? ' height="' + h + '"' : '') + ' style="width:' + w + 'px;' + (h ? 'height:' + h + 'px;' : '') +
      'font-size:1px;line-height:1px;mso-line-height-rule:exactly;">&nbsp;</td>';
  }
  function img(src, w, h, alt, extra) {
    return '<img src="' + esc(src) + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" border="0" style="display:block;border:0;outline:none;text-decoration:none;width:' + w + 'px;height:' + h + 'px;' + (extra || '') + '">';
  }
  function href(url) { return /^(https?:|mailto:|tel:)/i.test(url) ? url : 'https://' + url; }

  function buildSignature(data, theme, assetBase) {
    var d = {}, k;
    for (k in DEFAULTS) d[k] = (data && data[k] != null) ? String(data[k]).trim() : DEFAULTS[k];
    var t = THEMES[theme === 'dark' ? 'dark' : 'light'], th = theme === 'dark' ? 'dark' : 'light';
    var a = function (n) { if (assetBase === undefined && CONFIG.assetUrls[n]) return CONFIG.assetUrls[n]; return pad(assetBase === undefined ? CONFIG.assetBaseUrl : assetBase) + n; };
    var tx = 'font-family:' + FONT + ';color:' + t.text + ';font-size:12px;line-height:16px;mso-line-height-rule:exactly;white-space:nowrap;';
    var link = 'color:' + t.text + ';text-decoration:none;';

    // contact items: icon + text
    function item(icon, alt, text, url) {
      var inner = url ? '<a href="' + esc(url) + '" target="_blank" style="' + link + '">' + esc(text) + '</a>' : esc(text);
      return { w: 26 + text.length * 5.6,
        html: '<td width="14" valign="middle" style="width:14px;padding:0 12px 0 0;">' + img(a('icon-' + icon + '.png'), 14, 14, alt) + '</td>' +
              '<td valign="middle" style="' + tx + '">' + inner + '</td>' };
    }
    function row(items, h) {
      items = items.filter(Boolean);
      if (!items.length) return '';
      var width = 0, i;
      for (i = 0; i < items.length; i++) width += items[i].w + (i ? 46 : 0);
      var sep = '<td style="width:27px;font-size:1px;line-height:1px;">&nbsp;</td>' +
        '<td width="1" height="12" bgcolor="' + t.sep + '" style="width:1px;height:12px;background-color:' + t.sep + ';font-size:1px;line-height:1px;">&nbsp;</td>' +
        '<td style="width:18px;font-size:1px;line-height:1px;">&nbsp;</td>';
      var out = '';
      if (width > 340 && items.length > 1) { // too long for one line: stack, never overflow
        for (i = 0; i < items.length; i++) out += rowTable(items[i].html, h);
        return out;
      }
      return rowTable(items.map(function (x) { return x.html; }).join(sep), h);
    }
    function rowTable(cells, h) {
      return '<tr><td height="' + h + '" valign="middle" style="height:' + h + 'px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>' + cells + '</tr></table></td></tr>';
    }

    var mail = d.email ? item('email', 'Email', d.email, 'mailto:' + d.email) : null;
    var tel = d.phone ? item('phone', 'Phone', d.phone, 'tel:' + d.phone.replace(/[^\d+]/g, '')) : null;
    var loc = d.location ? item('location', 'Location', d.location) : null;
    var web = d.website ? item('website', 'Website', d.website, href(d.website)) : null;

    var textBlock = '<table role="presentation" cellpadding="0" cellspacing="0" border="0">' +
      '<tr><td height="22" valign="middle" style="height:22px;font-family:' + FONT + ';font-size:17px;line-height:22px;mso-line-height-rule:exactly;font-weight:bold;color:' + t.name + ';">' + esc(d.name) + '</td></tr>' +
      '<tr><td height="20" valign="middle" style="height:20px;font-family:' + FONT + ';font-size:11px;line-height:16px;mso-line-height-rule:exactly;letter-spacing:2px;color:' + t.title + ';">' + esc(d.title) + '</td></tr>' +
      '<tr><td height="10" style="height:10px;font-size:1px;line-height:1px;">&nbsp;</td></tr>' +
      row([mail, tel], 24) + row([loc, web], 25) + '</table>';

    var content = '<table role="presentation" width="592" cellpadding="0" cellspacing="0" border="0" style="width:592px;border-collapse:collapse;">' +
      '<tr><td colspan="6" height="40" style="height:40px;font-size:1px;line-height:1px;">&nbsp;</td></tr>' +
      '<tr>' + spacer(33) +
      '<td width="171" valign="middle" style="width:171px;padding:0 0 8px 0;"><a href="' + esc(href(d.website || DEFAULTS.website)) + '" target="_blank" style="text-decoration:none;">' + img(a('logo-' + th + '.png'), 171, 53, 'The 1 Difference') + '</a></td>' +
      spacer(25) +
      '<td width="1" bgcolor="' + t.divider + '" style="width:1px;background-color:' + t.divider + ';font-size:1px;line-height:1px;">&nbsp;</td>' +
      '<td width="22" style="width:22px;font-size:1px;line-height:1px;">&nbsp;</td>' +
      '<td valign="middle" style="width:340px;">' + textBlock + '</td></tr>' +
      '<tr><td colspan="6" height="1" style="height:1px;font-size:1px;line-height:1px;">&nbsp;</td></tr></table>';

    var cell = 'background-color:' + t.bg + ';';
    return '<table role="presentation" width="700" cellpadding="0" cellspacing="0" border="0" bgcolor="' + t.bg + '" style="width:700px;' + cell + 'border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">' +
      '<tr><td colspan="2" width="592" valign="top" bgcolor="' + t.bg + '" style="width:592px;' + cell + '">' + content + '</td>' +
      '<td width="108" valign="bottom" bgcolor="' + t.bg + '" style="width:108px;' + cell + 'font-size:0;line-height:0;">' + img(a('wave-' + th + '-top.png'), 108, 42, '') + '</td></tr>' +
      '<tr><td width="342" height="78" bgcolor="' + t.bg + '" style="width:342px;height:78px;' + cell + 'font-size:1px;line-height:1px;">&nbsp;</td>' +
      '<td colspan="2" width="358" valign="bottom" bgcolor="' + t.bg + '" style="width:358px;' + cell + 'font-size:0;line-height:0;">' + img(a('wave-' + th + '.png'), 358, 78, '') + '</td></tr></table>';
  }

  function wrapDocument(inner, title) {
    return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(title) + '</title></head>\n<body style="margin:0;padding:20px;background:#ffffff;">\n' + inner + '\n</body></html>\n';
  }

  var api = { buildSignature: buildSignature, wrapDocument: wrapDocument, DEFAULTS: DEFAULTS, CONFIG: CONFIG };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  else { root.SignatureLib = api; }

  /* ---------------- UI (browser only) ---------------- */
  if (typeof document === 'undefined') return;
  var $ = function (id) { return document.getElementById(id); };
  var fields = ['name', 'title', 'email', 'phone', 'location', 'website'];
  var theme = 'light';
  try { $('assetUrl').value = localStorage.getItem('tod-asset-url') || CONFIG.assetBaseUrl; } catch (e) { $('assetUrl').value = CONFIG.assetBaseUrl; }

  function values() { var o = {}; fields.forEach(function (f) { o[f] = $(f).value; }); return o; }
  function base() { return $('assetUrl').value.trim() || undefined; }
  function absolute(html) { // clipboard/export need absolute image addresses so the mail client can fetch them
    return html.replace(/src="([^"]+)"/g, function (m, s) { return 'src="' + esc(new URL(s.replace(/&amp;/g, '&'), document.baseURI).href) + '"'; });
  }
  function render() {
    $('preview').innerHTML = buildSignature(values(), theme, base());
    $('preview').className = 'preview-stage ' + theme;
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      var on = b.dataset.theme === theme; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on);
    });
    var local = !/^https?:/i.test($('assetUrl').value.trim()) && !Object.keys(CONFIG.assetUrls).length;
    $('hostNote').hidden = !local;
  }
  function toast(msg, bad) {
    var t = $('toast'); t.textContent = msg; t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.className = 'toast'; }, 3200);
  }

  fields.forEach(function (f) { $(f).addEventListener('input', render); });
  document.querySelectorAll('.theme-btn').forEach(function (b) { b.addEventListener('click', function () { theme = b.dataset.theme; render(); }); });
  $('assetUrl').addEventListener('input', function () { try { localStorage.setItem('tod-asset-url', $('assetUrl').value.trim()); } catch (e) {} render(); });

  $('reset').addEventListener('click', function () {
    fields.forEach(function (f) { $(f).value = DEFAULTS[f]; }); theme = 'light'; render(); toast('Form reset to the example.');
  });

  $('export').addEventListener('click', function () {
    var html = wrapDocument(absolute(buildSignature(values(), theme, base())), 'Email signature');
    var slug = (values().name || 'signature').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    a.download = 'signature-' + theme + '-' + slug + '.html';
    document.body.appendChild(a); a.click(); a.remove(); toast('HTML file downloaded.');
  });

  $('copy').addEventListener('click', function () {
    var html = absolute(buildSignature(values(), theme, base()));
    var plain = [values().name, values().title, values().email, values().phone, values().location, values().website].filter(Boolean).join('\n');
    function fallback() {
      var r = document.createRange(); r.selectNode($('preview').firstElementChild);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      s.removeAllRanges(); ok ? toast('Signature copied. Paste it into your email settings.') : toast('Copy failed – select the preview and press Ctrl/Cmd+C.', true);
    }
    if (navigator.clipboard && window.ClipboardItem) {
      navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([plain], { type: 'text/plain' })
      })]).then(function () { toast('Signature copied. Paste it into your email settings.'); }, fallback);
    } else { fallback(); }
  });

  render();
})(typeof window !== 'undefined' ? window : this);
