/* @ds-bundle: {"format":4,"namespace":"FlorenciaUX","components":[{"name":"Button"},{"name":"Badge"},{"name":"Card"},{"name":"SectionHeader"},{"name":"Tabs"},{"name":"Stat"},{"name":"Progress"},{"name":"Field"},{"name":"Toggle"},{"name":"Callout"},{"name":"EmptyState"},{"name":"Accordion"},{"name":"Checklist"},{"name":"FilterChips"},{"name":"Quote"},{"name":"Steps"},{"name":"SideNav"},{"name":"Pager"},{"name":"OpenCue"},{"name":"SelectionFrame"},{"name":"MetaList"},{"name":"Hero"},{"name":"Prose"},{"name":"Reflection"},{"name":"Toast"},{"name":"IconButton"},{"name":"Table"},{"name":"Timeline"},{"name":"Matrix"},{"name":"Glossary"},{"name":"BarList"},{"name":"Apply"},{"name":"ActionPlan"},{"name":"Shift"},{"name":"Scale"},{"name":"Select"},{"name":"Dialog"},{"name":"SkipLink"},{"name":"DownloadPdf"},{"name":"Sticker"},{"name":"Canvas"},{"name":"CaseList"},{"name":"ProcessSteps"},{"name":"Decisions"},{"name":"SystemMap"},{"name":"CaseOutline"},{"name":"NotebookSheet"},{"name":"GlassPanel"}]} */
(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function pad(n) { return typeof n === 'number' ? (n < 10 ? '0' : '') + n : n; }
  function OpenCue(p) {
    return h('span', { className: cx('fa-opencue', p.className), 'aria-hidden': 'true' },
      h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: 'M7 17L17 7M8 7h9v9' })));
  }
  function Frame(on) { return h('span', { className: cx('fa-frame', on && 'fa-frame-on'), 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')); }
  function SelectionFrame(p) {
    return h(p.as || 'div', { className: cx('fa-framed', p.className), style: p.style }, p.children, Frame(true));
  }
  function omit(o, keys) { var r = {}; for (var k in o) if (keys.indexOf(k) < 0) r[k] = o[k]; return r; }

  function Button(p) {
    var v = p.variant || 'primary', rest = omit(p, ['variant', 'size', 'block', 'className', 'children', 'as']);
    return h(p.as || 'button', Object.assign({ type: p.as ? undefined : 'button' }, rest, { className: cx('fa-btn', 'fa-btn-' + v, p.size === 'sm' && 'fa-btn-sm', p.block && 'fa-btn-block', p.className) }), p.children);
  }
  function Badge(p) {
    return h('span', { className: cx('fa-badge', p.tone && p.tone !== 'neutral' && 'fa-badge-' + p.tone, p.dot && 'fa-badge-dot', p.className) }, p.children);
  }
  function Card(p) {
    var tag = p.href ? 'a' : p.onClick ? 'button' : 'article', interactive = tag !== 'article';
    return h(tag, { className: cx('fa-card', p.tone && p.tone !== 'default' && 'fa-card-' + p.tone, interactive && 'fa-card-interactive', p.className), onClick: p.onClick, href: p.href, target: p.target, rel: p.target === '_blank' ? 'noopener' : undefined, type: tag === 'button' ? 'button' : undefined },
      p.eyebrow ? h('p', { className: 'fa-eyebrow' }, p.eyebrow) : null,
      p.title ? h('h3', { className: 'fa-card-title' }, p.title) : null,
      p.children ? h('div', { className: 'fa-card-body' }, p.children) : null,
      p.footer ? h('div', { className: 'fa-card-footer' }, p.footer) : null,
      interactive ? h(OpenCue) : null,
      interactive ? Frame(false) : null);
  }
  function SectionHeader(p) {
    return h('header', { className: cx('fa-section', p.className) },
      h('div', { className: 'fa-section-text' },
        p.eyebrow ? h('p', { className: 'fa-eyebrow' }, p.eyebrow) : null,
        h(p.level === 1 ? 'h1' : 'h2', { className: 'fa-section-title' }, p.title),
        p.description ? h('p', { className: 'fa-section-desc' }, p.description) : null),
      p.actions ? h('div', { className: 'fa-row', style: { padding: 0 } }, p.actions) : null);
  }
  function Tabs(p) {
    var items = p.items || [];
    var st = R.useState(p.defaultValue || (items[0] && items[0].id)), inner = st[0], setInner = st[1];
    var val = p.value !== undefined ? p.value : inner;
    function pick(id) { if (p.value === undefined) setInner(id); if (p.onChange) p.onChange(id); }
    function onKey(e) {
      var i = items.findIndex(function (t) { return t.id === val; });
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = items[(i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length];
        pick(n.id); var el = e.currentTarget.querySelector('[data-id="' + n.id + '"]'); if (el) el.focus();
      }
    }
    return h('div', { role: 'tablist', 'aria-label': p.label, className: cx('fa-tabs', p.className), onKeyDown: onKey },
      items.map(function (t) {
        var on = t.id === val;
        return h('button', { key: t.id, 'data-id': t.id, role: 'tab', type: 'button', 'aria-selected': on ? 'true' : 'false', tabIndex: on ? 0 : -1, className: 'fa-tab', onClick: function () { pick(t.id); } }, t.label);
      }));
  }
  function Stat(p) {
    return h('div', { className: cx('fa-stat', p.className) },
      h('span', { className: 'fa-stat-label' }, p.label),
      h('span', { className: 'fa-stat-value' }, p.value),
      (p.hint || p.badge) ? h('span', { className: 'fa-stat-hint' }, p.badge || null, p.hint || null) : null);
  }
  function Progress(p) {
    var max = p.max || 100, pct = Math.max(0, Math.min(100, (p.value / max) * 100));
    return h('div', { className: cx('fa-progress', p.className) },
      p.label ? h('div', { className: 'fa-progress-head' }, h('span', null, p.label), h('span', null, p.valueLabel || Math.round(pct) + '%')) : null,
      h('div', { className: 'fa-progress-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': p.value, 'aria-label': p.label },
        h('div', { className: 'fa-progress-bar', style: { width: pct + '%' } })));
  }
  var uid = 0;
  function Field(p) {
    var idRef = R.useRef(p.id || 'fa-f-' + (++uid)), id = idRef.current;
    var rest = omit(p, ['label', 'hint', 'error', 'multiline', 'className', 'id']);
    return h('div', { className: cx('fa-field', p.className) },
      h('label', { className: 'fa-field-label', htmlFor: id }, p.label),
      h(p.multiline ? 'textarea' : 'input', Object.assign({}, rest, { id: id, className: 'fa-input', 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': (p.error || p.hint) ? id + '-d' : undefined })),
      p.error ? h('span', { id: id + '-d', className: 'fa-field-error' }, p.error) : p.hint ? h('span', { id: id + '-d', className: 'fa-field-hint' }, p.hint) : null);
  }
  function Toggle(p) {
    var rest = omit(p, ['label', 'className']);
    return h('label', { className: cx('fa-toggle', p.className) }, h('input', Object.assign({ type: 'checkbox', role: 'switch' }, rest)), h('span', null, p.label));
  }
  function Callout(p) {
    var t = p.tone === 'gold' ? 'accent' : (p.tone || 'accent');
    return h('div', { role: t === 'danger' ? 'alert' : 'note', className: cx('fa-callout', t !== 'accent' && 'fa-callout-' + t, p.className) },
      p.title ? h('p', { className: 'fa-callout-title' }, p.title) : null,
      h('div', { className: 'fa-callout-body' }, p.children));
  }
  function EmptyState(p) {
    return h('div', { className: cx('fa-empty', p.className) },
      h('p', { className: 'fa-empty-title' }, p.title),
      p.description ? h('p', { className: 'fa-empty-desc' }, p.description) : null,
      p.action || null);
  }
  window.FlorenciaUX = Object.assign(window.FlorenciaUX || {}, { Button: Button, Badge: Badge, Card: Card, SectionHeader: SectionHeader, Tabs: Tabs, Stat: Stat, Progress: Progress, Field: Field, Toggle: Toggle, Callout: Callout, EmptyState: EmptyState });
  function Accordion(p) {
    return h('div', { className: cx('fa-accordion', p.className) }, (p.items || []).map(function (it) {
      return h('details', { key: it.id, className: 'fa-acc', open: (p.defaultOpen || []).indexOf(it.id) >= 0 || undefined },
        h('summary', null,
          it.number != null ? h('span', { className: 'fa-acc-num' }, pad(it.number)) : h('span'),
          h('span', null, h('span', { className: 'fa-acc-title' }, it.title), it.done ? h('span', { className: 'fa-acc-done' }, h(Badge, { tone: 'success' }, it.doneLabel || 'Leído')) : null, it.subtitle ? h('span', { className: 'fa-acc-sub' }, it.subtitle) : null),
          h('span', { className: 'fa-acc-chev', 'aria-hidden': 'true' })),
        h('div', { className: 'fa-acc-body' }, it.content));
    }));
  }
  function useMaybeControlled(value, def, onChange) {
    var st = R.useState(def), inner = st[0], set = st[1];
    var cur = value !== undefined ? value : inner;
    return [cur, function (v) { if (value === undefined) set(v); if (onChange) onChange(v); }];
  }
  function Checklist(p) {
    var s = useMaybeControlled(p.value, p.defaultValue || [], p.onChange), val = s[0], set = s[1], items = p.items || [];
    function flip(id) { set(val.indexOf(id) >= 0 ? val.filter(function (x) { return x !== id; }) : val.concat([id])); }
    return h('div', { className: cx('fa-checklist', p.className) },
      items.map(function (it) {
        return h('label', { key: it.id, className: 'fa-check' },
          h('input', { type: 'checkbox', checked: val.indexOf(it.id) >= 0, onChange: function () { flip(it.id); } }),
          h('span', null, h('span', { className: 'fa-check-label' }, it.label), it.description ? h('span', { className: 'fa-check-desc' }, it.description) : null));
      }),
      p.showCount ? h('div', { className: 'fa-checklist-count', 'aria-live': 'polite' }, val.length + ' de ' + items.length + ' hechas') : null);
  }
  function FilterChips(p) {
    var multi = !!p.multiple, opts = p.options || [];
    var s = useMaybeControlled(p.value, p.defaultValue !== undefined ? p.defaultValue : (multi ? [] : (opts[0] && opts[0].id)), p.onChange), val = s[0], set = s[1];
    function on(id) { return multi ? val.indexOf(id) >= 0 : val === id; }
    function pick(id) { if (!multi) return set(id); set(on(id) ? val.filter(function (x) { return x !== id; }) : val.concat([id])); }
    return h('div', { className: cx('fa-chips', p.className), role: 'group', 'aria-label': p.label },
      opts.map(function (o) { return h('button', { key: o.id, type: 'button', className: 'fa-chip', 'aria-pressed': on(o.id) ? 'true' : 'false', onClick: function () { pick(o.id); } }, o.label); }));
  }
  function Quote(p) {
    return h('figure', { className: cx('fa-quote', p.size === 'lg' && 'fa-quote-lg', p.className) },
      h('span', { className: 'fa-quote-mark', 'aria-hidden': 'true' }, '\u201C'),
      h('blockquote', { className: 'fa-quote-text' }, p.children),
      p.cite ? h('figcaption', { className: 'fa-quote-cite' }, p.cite) : null);
  }
  function Steps(p) {
    var layout = p.layout || 'list', start = p.start || 1;
    return h('ol', { className: cx('fa-steps', 'fa-steps-' + layout, p.className) }, (p.items || []).map(function (it, i) {
      var num = pad(it.number != null ? it.number : (p.numbered === false ? null : start + i));
      return h('li', { key: i, className: 'fa-step' },
        num != null ? h('span', { className: 'fa-step-num' }, num) : null,
        h('span', null, h('span', { className: 'fa-step-title' }, it.title), it.description ? h('span', { className: 'fa-step-desc' }, it.description) : null));
    }));
  }
  function SideNav(p) {
    var items = p.items || [], o = R.useState(false), open = o[0], setOpen = o[1];
    function row(it, close) {
      return h('li', { key: it.id }, h('button', { type: 'button', className: 'fa-nav-item', 'aria-current': it.id === p.value ? 'true' : 'false', onClick: function () { if (p.onChange) p.onChange(it.id); if (close) setOpen(false); } },
        it.number != null ? h('span', { className: 'fa-nav-num' }, pad(it.number)) : null, h('span', { className: 'fa-nav-label' }, it.label),
        it.done ? h('span', { className: 'fa-nav-done' }, h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M5 12.5l4.5 4.5L19 7.5' })), h('span', { className: 'fa-sr' }, ' (leído)')) : null));
    }
    function list(close) {
      var out = [], grp = null;
      items.forEach(function (it) {
        if (it.group && it.group !== grp) { grp = it.group; out.push(h('li', { key: 'g-' + grp, className: 'fa-nav-group', role: 'presentation' }, grp)); }
        out.push(row(it, close));
      });
      var done = items.filter(function (x) { return x.done; }).length;
      return h(R.Fragment, null, h('ul', { className: 'fa-nav-list' }, out),
        p.showProgress ? h('div', { className: 'fa-nav-progress' }, h(Progress, { label: 'Leído', value: done, max: items.length || 1, valueLabel: done + ' de ' + items.length })) : null);
    }
    R.useEffect(function () {
      if (!open) return;
      function k(e) { if (e.key === 'Escape') setOpen(false); }
      document.addEventListener('keydown', k); return function () { document.removeEventListener('keydown', k); };
    }, [open]);
    return h(R.Fragment, null,
      h('div', { className: 'fa-sidenav-top' }, h('span', { className: 'fa-sidenav-top-title' }, p.title),
        h('button', { type: 'button', className: 'fa-burger', 'aria-label': 'Abrir índice', 'aria-expanded': open ? 'true' : 'false', onClick: function () { setOpen(true); } }, h('i'))),
      open ? h('div', { className: 'fa-drawer' },
        h('button', { type: 'button', className: 'fa-drawer-scrim', 'aria-label': 'Cerrar índice', onClick: function () { setOpen(false); } }),
        h('nav', { className: cx('fa-drawer-panel', p.variant === 'flags' && 'fa-nav-flags'), 'aria-label': p.label || 'Índice' }, h('p', { className: 'fa-nav-head' }, p.drawerTitle || 'Índice'), list(true))) : null,
      h('nav', { className: cx('fa-sidenav-side', p.variant === 'flags' && 'fa-nav-flags'), 'aria-label': p.label || 'Índice' },
        h('p', { className: 'fa-nav-head' }, p.title), p.subtitle ? h('p', { className: 'fa-nav-sub' }, p.subtitle) : null, list(false)));
  }
  function Pager(p) {
    var n = p.count || 0, i = p.value || 0, go = p.onChange || function () {}, nv = p.nextVariant || 'primary';
    if (p.variant === 'links') {
      var L = p.labels || [];
      function link(k, dir) {
        if (k < 0 || k >= n) return h('span', { className: 'fa-pager-gap' });
        return h('button', { type: 'button', className: cx('fa-pager-link', 'fa-open', dir === 'next' && 'fa-pager-next'), onClick: function () { go(k); } },
          h('span', { className: 'fa-pager-text' }, h('span', { className: 'fa-eyebrow' }, dir === 'next' ? (p.nextLabel || 'Siguiente') : (p.prevLabel || 'Anterior')), h('span', { className: 'fa-pager-title' }, L[k] || ('Sección ' + (k + 1)))),
          h(OpenCue, { className: dir === 'prev' ? 'fa-opencue-back' : '' }));
      }
      return h('nav', { className: cx('fa-pager fa-pager-links', p.className), 'aria-label': 'Secciones' }, link(i - 1, 'prev'), link(i + 1, 'next'));
    }
    return h('nav', { className: cx('fa-pager', p.className), 'aria-label': 'Paginación' },
      h(Button, { variant: 'secondary', size: 'sm', disabled: i <= 0, onClick: function () { go(i - 1); } }, p.prevLabel || 'Anterior'),
      h('div', { className: 'fa-dots' }, Array.from({ length: n }, function (_, k) {
        return h('button', { key: k, type: 'button', className: 'fa-dot', 'aria-label': (p.labels && p.labels[k]) || ('Página ' + (k + 1)), 'aria-current': k === i ? 'true' : 'false', onClick: function () { go(k); } });
      })),
      h(Button, { variant: nv, size: 'sm', disabled: i >= n - 1, onClick: function () { go(i + 1); } }, p.nextLabel || 'Siguiente'));
  }
  function MetaList(p) {
    return h('dl', { className: cx('fa-meta', p.className) }, (p.items || []).map(function (it, i) {
      return h('div', { key: i, className: 'fa-meta-row' }, h('dt', null, it.label), h('dd', null, it.value));
    }));
  }

  var ICONS = {
    menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6L6 18', sun: 'M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z',
    moon: 'M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z', star: 'M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z',
    download: 'M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14', copy: 'M9 9h10v10H9zM5 15V5h10', search: 'M10.5 5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11zM15 15l4.5 4.5'
  };
  function Icon(name, filled) { return h('svg', { viewBox: '0 0 24 24', fill: filled ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: ICONS[name] || '' })); }
  function IconButton(p) {
    var rest = omit(p, ['icon', 'label', 'className', 'variant', 'pressed']);
    return h('button', Object.assign({ type: 'button' }, rest, { 'aria-label': p.label, title: p.label, 'aria-pressed': p.pressed === undefined ? undefined : (p.pressed ? 'true' : 'false'), className: cx('fa-iconbtn', p.variant === 'ghost' && 'fa-iconbtn-ghost', p.className) }), Icon(p.icon, p.icon === 'star' && p.pressed));
  }
  function Hero(p) {
    return h('header', { className: cx('fa-hero', p.className) },
      p.eyebrow ? h('p', { className: 'fa-eyebrow' }, p.eyebrow) : null,
      h('h1', { className: 'fa-hero-title' }, p.title),
      p.description ? h('p', { className: 'fa-hero-desc' }, p.description) : null,
      p.meta ? h('div', { className: 'fa-hero-meta' }, h(MetaList, { items: p.meta })) : null,
      p.actions ? h('div', { className: 'fa-hero-actions' }, p.actions) : null);
  }
  function Prose(p) { return h(p.as || 'div', { className: cx('fa-prose', p.className) }, p.children); }
  function readStore(k) { try { return k ? window.localStorage.getItem(k) : null; } catch (e) { return null; } }
  function Reflection(p) {
    var init = R.useState(function () { var v = readStore(p.storageKey); return v != null ? v : (p.defaultValue || ''); });
    var val = p.value !== undefined ? p.value : init[0], st = R.useState('idle'), status = st[0], setStatus = st[1];
    var idRef = R.useRef(p.id || 'fa-r-' + (++uid)), id = idRef.current, ta = R.useRef(null), timer = R.useRef(null);
    function grow() { var el = ta.current; if (el) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; } }
    R.useEffect(grow, [val]);
    function change(e) {
      var v = e.target.value; if (p.value === undefined) init[1](v); if (p.onChange) p.onChange(v);
      if (!p.storageKey) return;
      setStatus('saving'); clearTimeout(timer.current);
      timer.current = setTimeout(function () { try { window.localStorage.setItem(p.storageKey, v); setStatus('saved'); } catch (err) { setStatus('error'); } }, 600);
    }
    var msg = { saving: 'Guardando…', saved: 'Guardado', error: 'No se pudo guardar en este navegador' }[status];
    return h('div', { className: cx('fa-reflection', p.paper && 'fa-reflection-paper', p.className) },
      p.eyebrow ? h('p', { className: 'fa-eyebrow' }, p.eyebrow) : null,
      h('label', { className: 'fa-reflection-q', htmlFor: id }, p.question),
      p.hint ? h('p', { className: 'fa-reflection-hint', id: id + '-h' }, p.hint) : null,
      h('textarea', { ref: ta, id: id, className: 'fa-reflection-input', rows: p.rows || 3, value: val, placeholder: p.placeholder || 'Escribí acá…', onChange: change, 'aria-describedby': p.hint ? id + '-h' : undefined }),
      h('div', { className: cx('fa-reflection-status', status === 'error' && 'is-error'), 'aria-live': 'polite' }, msg || ''));
  }
  function Toast(p) {
    R.useEffect(function () {
      if (!p.open || !p.onClose) return;
      var t = setTimeout(p.onClose, p.duration || 2400); return function () { clearTimeout(t); };
    }, [p.open, p.children]);
    return h('div', { className: cx('fa-toast', p.open && 'is-open', p.inline && 'fa-toast-inline'), role: 'status', 'aria-live': 'polite' }, p.open ? p.children : null);
  }

  function ico(d) { return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: d })); }
  var I_HOME = 'M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z', I_WORK = 'M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16', I_ARROW = 'M5 12h14M13 6l6 6-6 6';
  function Table(p) {
    var cols = p.columns || [];
    return h('div', { className: cx('fa-table-wrap', p.className), role: 'region', 'aria-label': p.caption || 'Tabla', tabIndex: 0 },
      h('table', { className: cx('fa-table', p.zebra && 'fa-table-zebra') },
        p.caption ? h('caption', null, p.caption) : null,
        h('thead', null, h('tr', null, cols.map(function (c) { return h('th', { key: c.key, scope: 'col', className: c.num ? 'is-num' : undefined }, c.label); }))),
        h('tbody', null, (p.rows || []).map(function (r, i) {
          return h('tr', { key: i }, cols.map(function (c, j) {
            return (j === 0 && p.rowHeader !== false) ? h('th', { key: c.key, scope: 'row' }, r[c.key]) : h('td', { key: c.key, className: c.num ? 'is-num' : undefined }, r[c.key]);
          }));
        }))));
  }
  function Timeline(p) {
    return h('ol', { className: cx('fa-timeline', p.className) }, (p.items || []).map(function (it, i) {
      return h('li', { key: i, className: cx('fa-tl-item', it.key && 'is-key') },
        h('span', { className: 'fa-tl-when' }, it.when), h('span', { className: 'fa-tl-dot', 'aria-hidden': 'true' }),
        h('span', { className: 'fa-tl-body' }, h('span', { className: 'fa-tl-title' }, it.title), it.description ? h('span', { className: 'fa-tl-desc' }, it.description) : null));
    }));
  }
  function Matrix(p) {
    var c = p.cells || [], x = p.x || {}, y = p.y || {};
    function cell(k, i) { var it = c[i] || {}; return h('div', { key: k, className: cx('fa-matrix-cell', it.focus && 'is-focus') }, it.eyebrow ? h('p', { className: 'fa-eyebrow' }, it.eyebrow) : null, h('strong', null, it.title), it.text ? h('span', null, it.text) : null); }
    return h('figure', { className: cx('fa-matrix-fig', p.className), style: { margin: 0 } },
      h('div', { className: 'fa-matrix', role: 'group', 'aria-label': p.label },
        h('div', { className: 'fa-matrix-y', 'aria-hidden': 'true' }, h('span', null, (y.low || '') ), h('span', null, (y.label ? y.label + ' · ' : '') + (y.high || ''))),
        cell('tl', 0), cell('tr', 1), cell('bl', 2), cell('br', 3),
        h('div', { className: 'fa-matrix-x', 'aria-hidden': 'true' }, h('span', null, x.low || ''), h('span', null, x.label || ''), h('span', null, x.high || ''))),
      p.caption ? h('figcaption', { className: 'fa-step-desc', style: { marginTop: '12px' } }, p.caption) : null);
  }
  function Glossary(p) {
    return h('dl', { className: cx('fa-glossary', p.className) }, (p.items || []).map(function (it, i) {
      return h('div', { key: i, className: 'fa-gl-row' }, h('dt', null, it.term), h('dd', null, it.definition));
    }));
  }
  function BarList(p) {
    var items = p.items || [], max = p.max || Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
    return h('div', { className: cx('fa-bars', p.className), role: 'list', 'aria-label': p.label }, items.map(function (it, i) {
      var pct = Math.max(0, Math.min(100, it.value / max * 100));
      return h('div', { key: i, role: 'listitem', className: cx('fa-bar-row', it.muted && 'is-muted') },
        h('span', { className: 'fa-bar-label' }, it.label),
        h('span', { className: 'fa-bar-track', 'aria-hidden': 'true' }, h('span', { className: 'fa-bar-fill', style: { width: pct + '%', display: 'block' } })),
        h('span', { className: 'fa-bar-val' }, it.valueLabel != null ? it.valueLabel : it.value));
    }));
  }
  function Apply(p) {
    function col(d, kind, label, icon) {
      if (!d) return null;
      return h('section', { className: cx('fa-apply-col', 'fa-apply-' + kind), 'aria-label': label },
        h('div', { className: 'fa-apply-head' }, ico(icon), h('p', { className: 'fa-eyebrow' }, d.label || label)),
        d.title ? h('h4', { className: 'fa-card-title' }, d.title) : null,
        d.text ? h('p', null, d.text) : null, d.children || null,
        d.try ? h('div', { className: 'fa-apply-try' }, h('b', null, d.tryLabel || 'Para probar esta semana'), d.try) : null);
    }
    return h('div', { className: cx('fa-apply', p.className) }, col(p.personal, 'personal', 'En tu vida', I_HOME), col(p.work, 'work', 'En tu trabajo', I_WORK));
  }
  function ActionPlan(p) {
    var rows = [['when', 'Cuándo'], ['trigger', 'Si pasa'], ['action', 'Entonces voy a'], ['first', 'Primer paso'], ['signal', 'Cómo sé que funciona']];
    return h('div', { className: cx('fa-plan', p.className), role: 'group', 'aria-label': p.label || 'Plan de acción' }, rows.filter(function (r) { return p[r[0]]; }).map(function (r) {
      var hl = r[0] === 'action';
      return h('div', { key: r[0], className: cx('fa-plan-row', hl && 'fa-plan-if') }, h('span', { className: 'fa-plan-k' }, (p.labels && p.labels[r[0]]) || r[1]), h('span', { className: 'fa-plan-v' }, p[r[0]]));
    }));
  }
  function Shift(p) {
    return h('div', { className: cx('fa-shift', p.className) },
      h('div', { className: 'fa-shift-side fa-shift-from' }, h('p', { className: 'fa-eyebrow' }, p.fromLabel || 'Antes'), h('p', null, h('span', { className: 'fa-sr' }, 'Antes: '), p.from)),
      h('div', { className: 'fa-shift-arrow', 'aria-hidden': 'true' }, ico(I_ARROW)),
      h('div', { className: 'fa-shift-side fa-shift-to' }, h('p', { className: 'fa-eyebrow' }, p.toLabel || 'Ahora'), h('p', null, p.to)));
  }
  function Scale(p) {
    var n = p.max || 5, s = useMaybeControlled(p.value, p.defaultValue, p.onChange), val = s[0], set = s[1];
    var nameRef = R.useRef(p.name || 'fa-scale-' + (++uid));
    return h('fieldset', { className: cx('fa-scale', p.className) },
      h('legend', null, p.label),
      h('div', { className: 'fa-scale-opts', style: { '--n': n } }, Array.from({ length: n }, function (_, i) {
        var v = i + 1;
        return h('label', { key: v }, h('input', { type: 'radio', name: nameRef.current, value: v, checked: val === v, onChange: function () { set(v); }, 'aria-label': v + ' de ' + n }), h('span', { 'aria-hidden': 'true' }, v));
      })),
      (p.minLabel || p.maxLabel) ? h('div', { className: 'fa-scale-ends', 'aria-hidden': 'true' }, h('span', null, p.minLabel), h('span', null, p.maxLabel)) : null);
  }
  function Select(p) {
    var idRef = R.useRef(p.id || 'fa-s-' + (++uid)), id = idRef.current, rest = omit(p, ['label', 'hint', 'options', 'className', 'id', 'placeholder']);
    return h('div', { className: cx('fa-field', p.className) },
      h('label', { className: 'fa-field-label', htmlFor: id }, p.label),
      h('select', Object.assign({}, rest, { id: id, className: 'fa-input fa-select', 'aria-describedby': p.hint ? id + '-d' : undefined }),
        p.placeholder ? h('option', { value: '', disabled: true }, p.placeholder) : null,
        (p.options || []).map(function (o) { return h('option', { key: o.value, value: o.value }, o.label); })),
      p.hint ? h('span', { id: id + '-d', className: 'fa-field-hint' }, p.hint) : null);
  }
  function Dialog(p) {
    var ref = R.useRef(null);
    R.useEffect(function () {
      var d = ref.current; if (!d || p.inline) return;
      if (p.open && !d.open && d.showModal) d.showModal(); if (!p.open && d.open) d.close();
    }, [p.open]);
    return h('dialog', { ref: ref, className: cx('fa-dialog', p.inline && 'fa-dialog-inline'), open: p.inline ? true : undefined, 'aria-labelledby': 'fa-dlg-t', onClose: p.onClose, onCancel: p.onClose },
      h('h2', { id: 'fa-dlg-t' }, p.title), h('div', { className: 'fa-dialog-body' }, p.children),
      p.actions ? h('div', { className: 'fa-dialog-actions' }, p.actions) : null);
  }
  function SkipLink(p) { return h('a', { href: p.href || '#contenido', className: cx('fa-skip', p.className) }, p.children || 'Saltar al contenido'); }

  var dlPromise = null;
  function getDownloads() {
    if (dlPromise) return dlPromise;
    var C = window.claude;
    dlPromise = (C && typeof C.use === 'function') ? Promise.resolve(C.use('downloads')).catch(function () { return null; }) : Promise.resolve(null);
    return dlPromise;
  }
  function downloadPdf(opts) {
    opts = opts || {};
    var el = opts.element || document.querySelector('[data-pdf-root]') || document.querySelector('main') || document.body;
    var base = String(opts.filename || document.title || 'artifact').replace(/\.pdf$/i, '').replace(/[\\\/:*?"<>|]+/g, '').trim() || 'artifact';
    var name = base + '.pdf', root = document.documentElement, prevTheme = root.getAttribute('data-theme'), opened = [];
    function before() {
      if (opts.theme !== 'current') root.setAttribute('data-theme', 'light');
      root.classList.add('fa-exporting');
      Array.prototype.forEach.call(document.querySelectorAll('details:not([open])'), function (d) { d.open = true; opened.push(d); });
    }
    function after() {
      opened.forEach(function (d) { d.open = false; }); root.classList.remove('fa-exporting');
      if (opts.theme !== 'current') { if (prevTheme == null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', prevTheme); }
      if (opts.onAfter) opts.onAfter();
    }
    return Promise.resolve(opts.onBefore ? opts.onBefore() : null).then(function () {
      before();
      return new Promise(function (r) { setTimeout(r, 120); });
    }).then(function () {
      if (!window.html2pdf) { window.print(); after(); return { via: 'print' }; }
      var bg = getComputedStyle(document.body).backgroundColor;
      return window.html2pdf().set({
        margin: [14, 12, 16, 12], filename: name, image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: bg },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'], before: '.fa-pdf-break', avoid: ['.fa-card', '.fa-acc', '.fa-quote', '.fa-callout', '.fa-apply-col', '.fa-plan', '.fa-shift', '.fa-matrix', 'tr', '.fa-reflection'] }
      }).from(el).outputPdf('blob').then(function (blob) {
        after();
        return getDownloads().then(function (dl) {
          if (dl) return dl.save({ filename: name, data: blob }).then(function () { return { via: 'downloads' }; });
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
          return { via: 'link' };
        });
      }, function (e) { after(); throw e; });
    });
  }
  function DownloadPdf(p) {
    var st = R.useState('idle'), status = st[0], set = st[1];
    R.useEffect(function () { getDownloads(); }, []);
    function go() {
      set('working');
      downloadPdf({ element: p.target ? document.querySelector(p.target) : undefined, filename: p.filename, onBefore: p.onBefore, onAfter: p.onAfter, theme: p.theme })
        .then(function (r) { set(r && r.via === 'print' ? 'print' : 'done'); })
        .catch(function (e) { set(e && e.code === 'declined' ? 'idle' : 'error'); });
    }
    var msg = { working: 'Preparando el PDF…', done: 'Listo', print: 'Elegí "Guardar como PDF" en la ventana de impresión.', error: 'No se pudo armar el PDF. Probá con Imprimir y "Guardar como PDF".' }[status];
    return h('span', { className: cx('fa-pdf-btn fa-no-pdf', p.className) },
      h(Button, { variant: p.variant || 'secondary', size: p.size, onClick: go, disabled: status === 'working' }, ico('M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14'), p.children || 'Descargar PDF'),
      h('span', { className: 'fa-pdf-status', role: 'status', 'aria-live': 'polite' }, msg || ''));
  }

  var STICKERS = {"cat": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M17 46 L20 12 L44 30 Z\" fill=\"#f4a259\" /> <path d=\"M83 46 L80 12 L56 30 Z\" fill=\"#f4a259\" /> <path d=\"M24 37 L25 21 L36 30 Z\" fill=\"#ffb5c8\" stroke=\"none\" /> <path d=\"M76 37 L75 21 L64 30 Z\" fill=\"#ffb5c8\" stroke=\"none\" /> <ellipse cx=\"50\" cy=\"58\" rx=\"36\" ry=\"31\" fill=\"#f4a259\" /> <path d=\"M50 30 L50 40 M40 32 L42 40 M60 32 L58 40\" fill=\"none\" stroke=\"#c9691c\" /> <ellipse cx=\"50\" cy=\"69\" rx=\"14\" ry=\"10\" fill=\"#ffe8cf\" stroke=\"none\" /> <ellipse cx=\"36\" cy=\"56\" rx=\"4.5\" ry=\"6\" fill=\"#1b1030\" stroke=\"none\" /> <ellipse cx=\"64\" cy=\"56\" rx=\"4.5\" ry=\"6\" fill=\"#1b1030\" stroke=\"none\" /> <circle cx=\"37.6\" cy=\"54\" r=\"1.7\" fill=\"#fff\" stroke=\"none\" /> <circle cx=\"65.6\" cy=\"54\" r=\"1.7\" fill=\"#fff\" stroke=\"none\" /> <path d=\"M46 65 L54 65 L50 70 Z\" fill=\"#ff6b8b\" stroke=\"none\" /> <path d=\"M50 70 Q50 76 44 76 M50 70 Q50 76 56 76\" fill=\"none\" stroke-width=\"2.5\" /> <path d=\"M13 62 L30 66 M13 72 L30 71 M87 62 L70 66 M87 72 L70 71\" fill=\"none\" stroke-width=\"2\" /> <ellipse cx=\"26\" cy=\"68\" rx=\"5\" ry=\"3\" fill=\"#ff8fab\" opacity=\"0.6\" stroke=\"none\" /> <ellipse cx=\"74\" cy=\"68\" rx=\"5\" ry=\"3\" fill=\"#ff8fab\" opacity=\"0.6\" stroke=\"none\" /> </g>", "mug": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M36 26 Q30 19 36 13 Q42 8 36 3\" fill=\"none\" /> <path d=\"M52 26 Q46 19 52 13 Q58 8 52 3\" fill=\"none\" /> <path d=\"M74 44 H83 Q92 44 92 54 Q92 66 80 66 H73\" fill=\"none\" /> <path d=\"M22 34 H74 V64 Q74 88 48 88 Q22 88 22 64 Z\" fill=\"#ff006e\" /> <ellipse cx=\"48\" cy=\"34\" rx=\"26\" ry=\"5.5\" fill=\"#8b5a2b\" /> <path d=\"M60 36 L67 21\" fill=\"none\" stroke-width=\"2\" /> <rect x=\"63\" y=\"13\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#fff\" transform=\"rotate(14 69 19)\" /> <path d=\"M48 76 C36 68 34 58 42 56 C46 55 48 58 48 60 C48 58 50 55 54 56 C62 58 60 68 48 76 Z\" fill=\"#fff\" stroke=\"none\" /> </g>", "pizza": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M10 26 Q50 8 90 26 L50 94 Z\" fill=\"#ffc84a\" /> <path d=\"M8 27 Q50 6 92 27 Q92 35 85 34 Q50 20 15 34 Q8 35 8 27 Z\" fill=\"#e5a04b\" /> <circle cx=\"38\" cy=\"46\" r=\"7\" fill=\"#d7263d\" stroke-width=\"2.5\" /> <circle cx=\"63\" cy=\"48\" r=\"7\" fill=\"#d7263d\" stroke-width=\"2.5\" /> <circle cx=\"50\" cy=\"69\" r=\"6\" fill=\"#d7263d\" stroke-width=\"2.5\" /> </g>", "fries": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"24\" y=\"14\" width=\"10\" height=\"46\" rx=\"3\" fill=\"#ffd23f\" transform=\"rotate(-14 29 60)\" /> <rect x=\"34\" y=\"8\" width=\"10\" height=\"52\" rx=\"3\" fill=\"#ffd23f\" transform=\"rotate(-6 39 60)\" /> <rect x=\"45\" y=\"6\" width=\"10\" height=\"54\" rx=\"3\" fill=\"#ffd23f\" /> <rect x=\"56\" y=\"10\" width=\"10\" height=\"50\" rx=\"3\" fill=\"#ffd23f\" transform=\"rotate(7 61 60)\" /> <rect x=\"66\" y=\"16\" width=\"10\" height=\"44\" rx=\"3\" fill=\"#ffd23f\" transform=\"rotate(15 71 60)\" /> <path d=\"M20 52 H80 L73 91 Q72.6 94 70 94 H30 Q27.4 94 27 91 Z\" fill=\"#e63946\" /> <path d=\"M24 66 H76 L74 79 H26 Z\" fill=\"#fff\" stroke=\"none\" /> </g>", "swim": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M15 50 Q3 52 4 66\" fill=\"none\" stroke=\"#263159\" stroke-width=\"6\" /> <path d=\"M85 50 Q97 52 96 66\" fill=\"none\" stroke=\"#263159\" stroke-width=\"6\" /> <rect x=\"45\" y=\"46\" width=\"10\" height=\"7\" rx=\"2.5\" fill=\"#263159\" stroke-width=\"2\" /> <ellipse cx=\"32\" cy=\"50\" rx=\"19\" ry=\"15\" fill=\"#00c2e0\" stroke=\"#263159\" stroke-width=\"4\" /> <ellipse cx=\"68\" cy=\"50\" rx=\"19\" ry=\"15\" fill=\"#00c2e0\" stroke=\"#263159\" stroke-width=\"4\" /> <path d=\"M21 45 Q26 39 34 40 M57 45 Q62 39 70 40\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" /> <path d=\"M8 80 Q18 72 28 80 T48 80 T68 80 T88 80\" fill=\"none\" stroke=\"#00b8d4\" stroke-width=\"5\" /> <path d=\"M8 92 Q18 84 28 92 T48 92 T68 92 T88 92\" fill=\"none\" stroke=\"#7fe3f2\" stroke-width=\"5\" /> </g>", "pilates": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <circle cx=\"50\" cy=\"46\" r=\"32\" fill=\"#b388ff\" /> <path d=\"M50 14 Q28 46 50 78 M50 14 Q72 46 50 78 M18 46 Q50 56 82 46\" fill=\"none\" stroke-width=\"2.5\" /> <path d=\"M30 32 Q36 24 46 22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" opacity=\"0.85\" /> <rect x=\"12\" y=\"82\" width=\"76\" height=\"12\" rx=\"6\" fill=\"#ff006e\" /> <path d=\"M22 88 H78\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.5\" opacity=\"0.7\" /> </g>", "laptop": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"14\" y=\"20\" width=\"72\" height=\"48\" rx=\"5\" fill=\"#2b2b3a\" /> <path d=\"M6 72 H94 L88 80 Q87 82 84 82 H16 Q13 82 12 80 Z\" fill=\"#c8ccd6\" /> <g stroke=\"none\"> <path d=\"M50 28 H45 A5 5 0 0 0 45 38 H50 Z\" fill=\"#f24e1e\" /> <path d=\"M50 28 H55 A5 5 0 0 1 55 38 H50 Z\" fill=\"#ff7262\" /> <path d=\"M50 38 H45 A5 5 0 0 0 45 48 H50 Z\" fill=\"#a259ff\" /> <circle cx=\"55\" cy=\"43\" r=\"5\" fill=\"#1abcfe\" /> <path d=\"M45 48 A5 5 0 0 0 45 58 A5 5 0 0 0 50 53 V48 Z\" fill=\"#0acf83\" /> </g> </g>", "flag": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"6\" y=\"14\" width=\"4\" height=\"74\" rx=\"2\" fill=\"#5b4636\" /> <path d=\"M10 22 Q30 12 50 22 T90 22 V62 Q70 72 50 62 T10 62 Z\" fill=\"#74acdf\" /> <path d=\"M10 35 Q30 25 50 35 T90 35 V49 Q70 59 50 49 T10 49 Z\" fill=\"#fff\" stroke=\"none\" /> <path d=\"M10 22 Q30 12 50 22 T90 22 V62 Q70 72 50 62 T10 62 Z\" fill=\"none\" /> <circle cx=\"50\" cy=\"42\" r=\"5\" fill=\"#f6b40e\" stroke-width=\"1.5\" stroke=\"#85340a\" /> </g>", "pump": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M62 24 Q76 10 90 24\" fill=\"none\" stroke=\"#00b8d4\" stroke-width=\"4\" /> <path d=\"M68 30 Q76 22 84 30\" fill=\"none\" stroke=\"#00b8d4\" stroke-width=\"4\" /> <circle cx=\"76\" cy=\"37\" r=\"3.5\" fill=\"#00b8d4\" stroke-width=\"2\" /> <path d=\"M60 52 Q80 52 80 68 V78\" fill=\"none\" stroke-width=\"4.5\" /> <rect x=\"73\" y=\"76\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#ffd23f\" /> <rect x=\"14\" y=\"20\" width=\"46\" height=\"70\" rx=\"6\" fill=\"#ff006e\" /> <rect x=\"21\" y=\"28\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#0a0a0a\" /> <path d=\"M26 37 H48\" fill=\"none\" stroke=\"#00e5ff\" stroke-width=\"3\" /> <rect x=\"21\" y=\"54\" width=\"32\" height=\"8\" rx=\"2\" fill=\"#fff\" /> <rect x=\"8\" y=\"86\" width=\"58\" height=\"9\" rx=\"3\" fill=\"#2b2b3a\" /> </g>", "code": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"8\" y=\"14\" width=\"84\" height=\"72\" rx=\"12\" fill=\"#2b2b3a\" /> <circle cx=\"21\" cy=\"27\" r=\"3.5\" fill=\"#ff006e\" stroke-width=\"1.5\" /> <circle cx=\"32\" cy=\"27\" r=\"3.5\" fill=\"#ffd23f\" stroke-width=\"1.5\" /> <circle cx=\"43\" cy=\"27\" r=\"3.5\" fill=\"#0acf83\" stroke-width=\"1.5\" /> <path d=\"M36 47 L23 59 L36 71\" fill=\"none\" stroke=\"#00e5ff\" stroke-width=\"6\" /> <path d=\"M64 47 L77 59 L64 71\" fill=\"none\" stroke=\"#ff006e\" stroke-width=\"6\" /> <path d=\"M55 43 L45 75\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" /> </g>", "health": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M50 90 C8 62 6 30 29 23 C41 20 50 29 50 36 C50 29 59 20 71 23 C94 30 92 62 50 90 Z\" fill=\"#ff006e\" /> <path d=\"M44 40 H56 V50 H66 V62 H56 V72 H44 V62 H34 V50 H44 Z\" fill=\"#fff\" stroke=\"none\" /> <path d=\"M20 38 Q22 31 30 30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" opacity=\"0.7\" /> </g>", "agro": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M64 64 L88 88\" fill=\"none\" stroke=\"#1b1030\" stroke-width=\"13\" /> <path d=\"M64 64 L88 88\" fill=\"none\" stroke=\"#c9691c\" stroke-width=\"7\" /> <circle cx=\"42\" cy=\"42\" r=\"30\" fill=\"#c8f0b0\" /> <path d=\"M42 66 V28\" fill=\"none\" stroke=\"#5b8c2a\" stroke-width=\"3\" /> <g fill=\"#e5a04b\" stroke-width=\"2\"> <ellipse cx=\"42\" cy=\"22\" rx=\"4\" ry=\"7\" /> <ellipse cx=\"34\" cy=\"34\" rx=\"4\" ry=\"7\" transform=\"rotate(-32 34 34)\" /> <ellipse cx=\"50\" cy=\"34\" rx=\"4\" ry=\"7\" transform=\"rotate(32 50 34)\" /> <ellipse cx=\"34\" cy=\"47\" rx=\"4\" ry=\"7\" transform=\"rotate(-32 34 47)\" /> <ellipse cx=\"50\" cy=\"47\" rx=\"4\" ry=\"7\" transform=\"rotate(32 50 47)\" /> </g> <path d=\"M22 30 Q26 21 34 18\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" opacity=\"0.85\" /> </g>", "cylinder": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"44\" y=\"8\" width=\"12\" height=\"16\" rx=\"3\" fill=\"#c8ccd6\" /> <path d=\"M38 8 H62\" fill=\"none\" stroke-width=\"4\" /> <path d=\"M30 42 Q30 22 50 22 Q70 22 70 42 V78 Q70 94 50 94 Q30 94 30 78 Z\" fill=\"#29b6f6\" /> <rect x=\"30\" y=\"48\" width=\"40\" height=\"24\" fill=\"#fff\" /> <text x=\"50\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#1b1030\" stroke=\"none\" font-family=\"Space Grotesk, sans-serif\" > GNC </text> <path d=\"M37 34 Q38 28 44 26\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" opacity=\"0.8\" /> </g>", "house": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <rect x=\"66\" y=\"20\" width=\"10\" height=\"20\" fill=\"#c8ccd6\" /> <rect x=\"18\" y=\"46\" width=\"64\" height=\"42\" fill=\"#ffe8cf\" /> <path d=\"M8 50 L50 14 L92 50 Z\" fill=\"#ff006e\" /> <rect x=\"42\" y=\"60\" width=\"16\" height=\"28\" rx=\"2\" fill=\"#00b8d4\" /> <circle cx=\"54\" cy=\"75\" r=\"1.8\" fill=\"#1b1030\" stroke=\"none\" /> <rect x=\"24\" y=\"56\" width=\"12\" height=\"12\" fill=\"#c8f0ff\" stroke-width=\"2.5\" /> <rect x=\"64\" y=\"56\" width=\"12\" height=\"12\" fill=\"#c8f0ff\" stroke-width=\"2.5\" /> <path d=\"M22 44 L44 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" opacity=\"0.6\" /> </g>", "scales": "<g stroke=\"#1b1030\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"> <path d=\"M20 34 L8 60 M20 34 L32 60 M80 34 L68 60 M80 34 L92 60\" fill=\"none\" stroke-width=\"2.5\" /> <rect x=\"46\" y=\"20\" width=\"8\" height=\"62\" fill=\"#ffc84a\" /> <rect x=\"12\" y=\"26\" width=\"76\" height=\"9\" rx=\"4.5\" fill=\"#ffc84a\" /> <circle cx=\"50\" cy=\"18\" r=\"6.5\" fill=\"#ffc84a\" /> <path d=\"M6 60 H34 Q34 75 20 75 Q6 75 6 60 Z\" fill=\"#ff006e\" /> <path d=\"M66 60 H94 Q94 75 80 75 Q66 75 66 60 Z\" fill=\"#00b8d4\" /> <rect x=\"28\" y=\"80\" width=\"44\" height=\"11\" rx=\"3.5\" fill=\"#ffc84a\" /> </g>"};
  function Sticker(p) {
    var art = STICKERS[p.name] || STICKERS.cat, size = p.size || 84;
    return h('figure', { className: cx('fa-sticker', p.className), style: { '--rot': (p.rotate || 0) + 'deg' } },
      h('svg', { viewBox: '-8 -8 116 120', width: size, height: Math.round(size * 120 / 116), 'aria-hidden': p.label ? undefined : 'true', role: p.label ? 'img' : undefined, 'aria-label': p.label,
        dangerouslySetInnerHTML: { __html: '<g class="sticker-shadow" transform="translate(0 5)">' + art + '</g><g class="sticker-outline">' + art + '</g>' + art } }),
      p.caption ? h('figcaption', null, p.caption) : null);
  }
  Sticker.names = Object.keys(STICKERS);
  function Canvas(p) {
    return h('div', { className: cx('fa-canvas', p.className), role: p.label ? 'group' : undefined, 'aria-label': p.label },
      ['tl', 'tr', 'bl', 'br'].map(function (k) { return h('span', { key: k, className: 'fa-handle fa-h-' + k, 'aria-hidden': 'true' }); }),
      p.title ? h('p', { className: 'fa-canvas-title' }, p.title) : null, p.children);
  }
  window.FlorenciaUX = Object.assign(window.FlorenciaUX || {}, { Sticker: Sticker, Canvas: Canvas, downloadPdf: downloadPdf, Table: Table, Timeline: Timeline, Matrix: Matrix, Glossary: Glossary, BarList: BarList, Apply: Apply, ActionPlan: ActionPlan, Shift: Shift, Scale: Scale, Select: Select, Dialog: Dialog, SkipLink: SkipLink, DownloadPdf: DownloadPdf, Hero: Hero, Prose: Prose, Reflection: Reflection, Toast: Toast, IconButton: IconButton, OpenCue: OpenCue, SelectionFrame: SelectionFrame, MetaList: MetaList, Accordion: Accordion, Checklist: Checklist, FilterChips: FilterChips, Quote: Quote, Steps: Steps, SideNav: SideNav, Pager: Pager });
})();

(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function svg(d) { return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: d })); }
  var ARROW_UP_RIGHT = 'M7 17L17 7M7 7h10v10', ARROW_RIGHT = 'M5 12h14M12 5l7 7-7 7';
  function Handles() { return ['tl', 'tr', 'bl', 'br'].map(function (k) { return h('span', { key: k, className: 'fx-handle fx-h-' + k, 'aria-hidden': 'true' }); }); }

  function Button(p) {
    var v = p.variant || 'primary', cls = cx('fx-btn', 'fx-btn-' + v, p.className);
    if (p.href) return h('a', { href: p.href, target: p.target, rel: p.target === '_blank' ? 'noopener noreferrer' : p.rel, className: cls }, p.children);
    return h('button', { type: 'button', onClick: p.onClick, disabled: p.disabled, className: cls }, p.children);
  }
  function OpenCue(p) { return h('span', { className: cx('fx-cue', p.className), 'aria-hidden': 'true' }, svg(ARROW_UP_RIGHT)); }
  function SectionHeader(p) {
    return h('div', { className: cx('fx-section-head', p.className) },
      h(p.level === 1 ? 'h1' : 'h2', { className: 'fx-h1' }, p.title),
      p.intro ? h('p', { className: 'fx-s1' }, p.intro) : null);
  }
  function CaseList(p) {
    return h('div', { className: cx('fx-cases', p.className) }, (p.items || []).map(function (it, i) {
      return h('a', { key: it.href || i, href: it.href, onClick: it.onClick, className: 'fx-case fx-open' },
        h('span', { className: 'fx-num fx-case-num', 'aria-hidden': 'true' }, pad(i + 1)),
        h('div', { className: 'fx-case-body' },
          it.sector ? h('p', { className: 'fx-eyebrow' }, it.sector) : null,
          h('h3', { className: 'fx-h2' }, it.name),
          it.tagline ? h('p', { className: 'fx-caption' }, it.tagline) : null),
        h(OpenCue));
    }));
  }
  function ProcessSteps(p) {
    var items = p.items || [];
    return h('ol', { className: cx('fx-steps', p.className) }, items.map(function (it, i) {
      return h('li', { key: i, className: 'fx-step' },
        h('span', { className: 'fx-num fx-gradient', 'aria-hidden': 'true' }, pad(i + 1)),
        h('h3', { className: 'fx-h3' }, it.title),
        h('p', { className: 'fx-body' }, it.description),
        i < items.length - 1 ? h('span', { className: 'fx-step-link', 'aria-hidden': 'true' }, svg(ARROW_RIGHT)) : null);
    }));
  }
  function Decisions(p) {
    return h('ol', { className: cx('fx-decisions', p.className) }, (p.items || []).map(function (it, i) {
      return h('li', { key: i, className: 'fx-decision' },
        h('span', { className: 'fx-decision-num', 'aria-hidden': 'true' }, pad(i + 1)),
        h('div', null, h('h3', { className: 'fx-h3' }, it.title), h('p', { className: 'fx-body' }, it.text)));
    }));
  }
  function MetaList(p) {
    return h('dl', { className: cx('fx-meta', p.className) }, (p.items || []).map(function (it, i) {
      return h('div', { key: i, className: 'fx-meta-row' }, h('dt', null, it.label), h('dd', null, it.value));
    }));
  }
  var TILTS = ['-1deg', '0.8deg', '-0.6deg'];
  function SystemMap(p) {
    var steps = p.steps || [], out = [];
    steps.forEach(function (s, i) {
      out.push(h('li', { key: 's' + i, className: 'fx-note fx-note-' + (i % 3 + 1), style: { '--tilt': TILTS[i % 3] } },
        h('span', { className: 'fx-eyebrow', 'aria-hidden': 'true' }, pad(i + 1)),
        h('h3', { className: 'fx-compact' }, s.title),
        s.text ? h('p', { className: 'fx-caption' }, s.text) : null));
      if (i < steps.length - 1) out.push(h('li', { key: 'l' + i, className: 'fx-link', 'aria-hidden': 'true' }));
    });
    return h('div', { className: cx('fx-canvas', p.className) }, Handles(), h('ol', { className: 'fx-flow', 'aria-label': p.label }, out));
  }
  function CaseOutline(p) {
    var items = p.items || [], st = R.useState(p.value || (items[0] && items[0].id)), cur = p.value !== undefined ? p.value : st[0];
    return h('nav', { className: cx('fx-outline', p.className), 'aria-label': 'En esta página' },
      h('p', { className: 'fx-eyebrow' }, 'En esta página'),
      h('ul', null, items.map(function (it, i) {
        return h('li', { key: it.id }, h('button', { type: 'button', className: 'fx-flag-' + (i % 5 + 1), 'aria-current': it.id === cur ? 'location' : undefined, onClick: function () { st[1](it.id); if (p.onChange) p.onChange(it.id); } }, it.label));
      })));
  }
  function NotebookSheet(p) { return h('div', { className: cx('fx-notebook', p.className) }, p.children); }
  function SelectionFrame(p) {
    return h('div', { className: p.className },
      h('div', { className: 'fx-frame' }, Handles(), p.children),
      p.bar ? h('div', { className: 'fx-frame-bar' }, p.bar) : null);
  }
  function GlassPanel(p) { return h('div', { className: cx('fx-glass', p.className) }, p.children); }

  window.FlorenciaUX = Object.assign(window.FlorenciaUX || {}, { CaseList: CaseList, ProcessSteps: ProcessSteps, Decisions: Decisions, SystemMap: SystemMap, CaseOutline: CaseOutline, NotebookSheet: NotebookSheet, GlassPanel: GlassPanel });
})();
