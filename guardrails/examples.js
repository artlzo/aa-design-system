// Pictures for the Guardrails page, one pair per rule in rules.mjs: id: [wrong, right, caption, caption].
// The wrong ones break the rules on purpose. Styles are in examples.css.
(() => {
  const i = (n, x = '') => `<i data-icon="${n}" ${x} aria-hidden="true"></i>`;
  const btn = (t, v = '', x = '') => `<span class="aa-btn"${v ? ` data-variant="${v}"` : ''} ${x}>${t}</span>`;
  const ib = (n, x = '') => `<span class="aa-icon-btn" ${x}>${i(n)}</span>`;
  const card = (html, x = '') => `<div class="gx-card" ${x}>${html}</div>`;
  const row = (html, x = '') => `<div class="gx-row" ${x}>${html}</div>`;
  const say = t => `<div class="gx-say">${i('volume-2', 'class="aa-icon"')}“${t}”</div>`;
  const phone = (html, x = '') => `<div class="gx-phone" ${x}>${html}</div>`;
  const field = (t, cls = '') => `<div class="gx-field ${cls}">${t}</div>`;
  const take = (a, b, c = '') => card(`<p class="gx-t">${a}</p><p class="gx-s">${b}</p>${c}`);
  const cursor = i('mouse-pointer-2', 'class="aa-icon gx-cursor" data-icon-fill');
  const both = c => `<div class="gx-two">${['light', 'dark'].map(t => `<div class="gx-card" data-aa-theme="${t}" data-aa-palette="neutral"><p class="gx-t">Take 4</p><p class="gx-s" style="color:${c}">Today, 0:42</p></div>`).join('')}</div>`;
  const lines = w => w.map(x => `<i style="width:${x}%"></i>`).join('');
  const site = `<div class="gx-page"><b></b><div class="gx-lines">${lines([90, 70, 80])}</div><div class="gx-tiles"><i></i><i></i><i></i></div><div class="gx-lines">${lines([85, 60])}</div></div>`;

  window.AA_EXAMPLES = {
    color: [both('#55565c'), both('var(--aa-content-secondary)'), 'Lost in dark mode', 'Reads in both'],
    token: [row(`<span class="gx-tag">Live</span>${btn('Record', '', 'style="background:none;border-color:transparent"')}`), row(`<span class="gx-tag is-on">Live</span>${btn('Record', 'primary')}`), 'No color at all', 'Colors show up'],
    'old-token': [`<div class="gx-names"><i style="background:var(--aa-content-primary)"></i><b>Ink</b><i style="background:var(--aa-surface-secondary)"></i><b>Fill</b><i style="background:var(--aa-border-primary)"></i><b>Line</b></div>`, `<div class="gx-names"><i style="background:var(--aa-content-primary)"></i><b>Content</b><i style="background:var(--aa-surface-secondary)"></i><b>Surface</b><i style="background:var(--aa-border-primary)"></i><b>Border</b></div>`, 'Named by look', 'Named by job'],

    'font-size': [card('<p style="font-size:17px">Night session</p><p class="gx-s" style="font-size:15px">Four takes</p><p style="font-size:11.5px;margin-top:8px">Last edit</p><p class="gx-s" style="font-size:16px">January 4</p>'), card('<p class="gx-h">Night session</p><p class="gx-s">Four takes</p><p style="margin-top:8px;justify-content:start">Last edit</p><p class="gx-s">January 4</p>'), 'Four odd sizes', 'Two clear sizes'],
    'font-weight': [card('<p style="font-weight:900">Night session</p><p style="font-weight:600">Four takes</p><p style="font-weight:300">96 BPM</p><p style="font-weight:700">Shared with Ana</p>'), card('<p class="gx-t">Night session</p><p class="gx-s">Four takes</p><p class="gx-s">96 BPM</p><p class="gx-s">Shared with Ana</p>')],
    uppercase: [card(`<p style="text-transform:uppercase;letter-spacing:.12em;font-size:11px" class="gx-s">Recent takes</p>${row(btn('<span style="letter-spacing:.1em;font-size:11px">EXPORT</span>', 'primary'), 'style="margin-top:8px;justify-content:start"')}`), card(`<p class="gx-s">Recent takes</p>${row(btn('Export', 'primary'), 'style="margin-top:8px;justify-content:start"')}`)],
    'sentence-case': [`<div class="gx-col">${btn('Export All Takes')}${btn('Share With A Link')}</div>`, `<div class="gx-col">${btn('Export all takes')}${btn('Share with a link')}</div>`],

    class: [row('<span class="gx-native">Cancel</span><span class="gx-native">Save</span>'), row(btn('Cancel') + btn('Save', 'primary')), 'Plain browser buttons', 'From the kit'],
    variant: [`<div class="gx-col">${btn('Save', 'primary')}${btn('Not now')}</div>`, `<div class="gx-col">${btn('Save', 'primary')}${btn('Not now', 'ghost')}</div>`, 'Asked for quiet, got an outline', 'Quiet, as meant'],
    restyle: [`<div class="gx-saves">${btn('Save', 'primary', 'style="border-radius:99px;background:#7c3aed;color:#fff;padding:0 11px"') + btn('Save', 'primary', 'style="border-radius:0;height:36px"') + btn('Save', 'primary')}</div>`, `<div class="gx-saves">${btn('Save', 'primary').repeat(3)}</div>`, 'Three looks', 'One look'],
    'one-primary': [`<div class="gx-col">${['Export', 'Share', 'Duplicate'].map(t => btn(t, 'primary')).join('')}</div>`, `<div class="gx-col">${btn('Export', 'primary')}${btn('Share')}${btn('Duplicate')}</div>`],
    switch: [card(`<div class="gx-between"><span>Click</span><span class="gx-seg"><b>Off</b><b class="is-on">On</b></span></div>`), card(`<div class="gx-between"><span>Click</span><label class="aa-switch"><input type="checkbox" role="switch" checked aria-label="Click track"><span class="aa-switch-track"></span></label></div>`)],
    'browser-dialog': [`<div class="gx-alert"><b>mysite.com says</b><p>Are you sure?</p><div><span>Cancel</span><span class="is-ok">OK</span></div></div>`, card(`<p class="gx-t">Delete this take?</p><p class="gx-s">You can't get it back.</p>${row(btn('Cancel') + btn('Delete', 'destructive'), 'style="margin-top:12px;justify-content:end"')}`, 'style="box-shadow:var(--aa-shadow-float)"')],

    'icon-set': [`<div class="gx-icons"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 3 10v12h6v-7h6v7h6V10z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><circle cx="10" cy="10" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".8"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></svg></div>`, `<div class="gx-icons">${i('house')}${i('search')}${i('sliders-horizontal')}</div>`],
    'drawn-icon': [row(ib('undo-2') + `<span class="aa-icon-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 21 4 8l14-1 2 13zM9 7l1-5 5 1v4"/></svg></span>` + ib('copy')), row(ib('undo-2') + ib('trash-2') + ib('copy')), 'The middle one is off', 'All match'],
    emoji: [`<div class="gx-col">${btn('🗑️ Delete')}${btn('🎵 Add sound')}</div>`, `<div class="gx-col">${btn(i('trash-2') + 'Delete')}${btn(i('music') + 'Add sound')}</div>`],

    'icon-label': [`<div class="gx-col is-mid">${ib('undo-2')}${say('Button')}</div>`, `<div class="gx-col is-mid">${ib('undo-2')}${say('Undo, button')}</div>`, 'What does it do?', 'Says what it does'],
    'field-label': [`<div class="gx-form">${field('Paris')}${field('Monroe')}</div>`, `<div class="gx-form"><span>City</span>${field('Paris')}<span>Last name</span>${field('Monroe')}</div>`],
    'focus-ring': [`<div class="gx-col is-mid">${row(btn('Cancel') + btn('Save', 'primary'))}<kbd class="aa-kbd">Tab</kbd></div>`, `<div class="gx-col is-mid">${row(btn('Cancel', '', 'data-ring') + btn('Save', 'primary'))}<kbd class="aa-kbd">Tab</kbd></div>`, 'Which one am I on?', 'On Cancel'],
    alt: [`<div class="gx-col is-mid"><span class="gx-art"></span>${say('IMG 4127 final 2')}</div>`, `<div class="gx-col is-mid"><span class="gx-art"></span>${say('Blue crystal cover')}</div>`],
    clickable: [`<div class="gx-list"><span data-ring>Kick</span><span class="is-skip">Snare</span><span>Hat</span></div>`, `<div class="gx-list"><span>Kick</span><span data-ring>Snare</span><span>Hat</span></div>`, 'Tab skips Snare', 'Tab reaches it'],
    'dead-link': [`<div class="gx-col is-mid"><span class="gx-link">Session notes${cursor}</span><span class="gx-s">…</span></div>`, `<div class="gx-col is-mid"><span class="gx-link">Session notes${cursor}</span>${i('arrow-down', 'class="aa-icon"')}<div class="gx-mini"><b>Session notes</b><div class="gx-lines">${lines([90, 65])}</div></div></div>`, 'Nothing happens', 'Opens the page'],
    'two-tooltips': [`<div class="gx-tips"><span class="gx-tip">Undo</span>${ib('undo-2')}<span class="gx-tip is-os">Undo</span></div>`, `<div class="gx-tips"><span class="gx-tip">Undo</span>${ib('undo-2')}</div>`],

    viewport: [phone(`<div class="gx-tiny">${site}</div>`), phone(site), 'A tiny desktop page', 'Made for the phone'],
    zoom: [phone(`<p class="gx-read">Tune the snare a little lower than the kick.</p>${i('lock', 'class="aa-icon gx-badge"')}`), phone(`<p class="gx-read is-big">Tune the snare a little</p>${i('zoom-in', 'class="aa-icon gx-badge"')}`), 'Stuck this small', 'Grows when you pinch'],
    'screen-height': [phone(`<div class="gx-fill"><div class="gx-lines">${lines([80, 60])}</div>${btn('Save', 'primary')}</div><div class="gx-bar">mysite.com</div>`, 'data-cut'), phone(`<div class="gx-fill"><div class="gx-lines">${lines([80, 60])}</div>${btn('Save', 'primary')}</div><div class="gx-bar">mysite.com</div>`), 'Save is cut off', 'Save is in view'],

    spacing: [`<div class="gx-stack" style="gap:0"><i></i><i style="margin-top:3px"></i><i style="margin-top:15px"></i><i style="margin-top:7px"></i></div>`, `<div class="gx-stack" style="gap:8px"><i></i><i></i><i></i><i></i></div>`],
    radius: [`<div class="gx-boxes"><i style="border-radius:0"></i><i style="border-radius:22px"></i><i style="border-radius:5px 16px"></i></div>`, `<div class="gx-boxes"><i></i><i></i><i></i></div>`],
    shadow: [take('Take 4', 'Today, 0:42').replace('gx-card"', 'gx-card" style="border-color:transparent;box-shadow:0 10px 28px rgb(0 0 0 / .5),0 0 14px #7c3aed88"'), take('Take 4', 'Today, 0:42').replace('gx-card"', 'gx-card" style="box-shadow:var(--aa-shadow-float)"')],
    'transition-all': [`<span class="aa-btn gx-wobble">Export</span>`, `<span class="aa-btn gx-tint">Export</span>`, 'Everything moves', 'Only the color moves'],
    motion: [`<span class="gx-sw is-slow"><i></i></span>`, `<span class="gx-sw"><i></i></span>`, 'Slow', 'Quick'],
  };
})();
