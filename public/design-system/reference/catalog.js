const paths = {
  library: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m3-12h6m-6 4h6"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  side: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v16M5 8h2m-2 3h2m-2 3h2"/>',
  column: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 8h14m-11 4h8m-8 4h6"/>',
  actions: '<rect x="2" y="5" width="9" height="5" rx="2.5"/><rect x="13" y="5" width="9" height="5" rx="2.5"/><path d="M2 19v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"/>',
  row: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 12h20M5 8h8m-8 8h8m4-8h1m-1 8h1"/>',
  filter: '<path d="M3 6h18M3 12h18M3 18h18"/><path stroke-width="4" d="M8 4v4m8 2v4m-6 2v4"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>'
};
function icon(name, size = 18) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const filterMarkup = `<fieldset class="ed-filter">
  <legend>Status</legend>
  <label><input type="radio" name="status" value="all" checked> All items</label>
  <label><input type="radio" name="status" value="draft"> Drafts</label>
</fieldset>`;
const sidebarMarkup = `<aside class="ed-sidebar">
  <nav class="ed-nav" aria-label="Workspace">
    <a href="/campaigns" aria-current="page">Campaigns</a>
    <a href="/settings">Settings</a>
  </nav>
</aside>`;
const actionMarkup = `<div class="ed-actions" role="group" aria-label="Campaign actions">
  <a class="ed-button ed-button-primary" href="/campaigns/new">New campaign</a>
  <a class="ed-button" href="/campaigns/export">Export list</a>
</div>`;
const rowMarkup = `<div class="ed-row"><span>Spring campaign</span><a href="/campaigns/spring">Open campaign</a></div>`;
const chevronMarkup = `<a class="ed-chevron-row" href="#column">
  <span>Card column<small>Structure, spacing, and minimum height</small></span>
</a>
<details>
  <summary class="ed-chevron-row"><span>Row alignment</span></summary>
  <div class="ed-card-body">The label shares the card title’s gutter. The divider spans both edges.</div>
</details>`;
const cardMarkup = `<section class="ed-card" aria-labelledby="campaigns-title">
  <header class="ed-card-head"><h1 id="campaigns-title">Campaigns</h1></header>
  <div class="ed-card-body">
    ${rowMarkup}
  </div>
</section>`;
const shellMarkup = `<div class="ed-root ed-shell">
${sidebarMarkup}
  <main class="ed-column">
${actionMarkup}
${cardMarkup}
  </main>
</div>`;
const items = [
 {id:'workspace', name:'Workspace shell', group:'Layout', symbol:'library', desc:'A sidebar, an action row, and one focused card column.', rule:'Put the page title, explanation, examples, and records inside one card column. The sidebar sets the context and the action row above the card holds workspace tools. The card fills the remaining height through the fold.', code:shellMarkup},
 {id:'sidebar', name:'Sidebar', group:'Layout', symbol:'side', desc:'Give each workspace a short list of destinations.', rule:'Place sidebar links and filters directly on the canvas surrounding the card. Use spacing to group them and highlight the current destination. Keep labels visible. On narrow screens, place navigation before the column or expose it through a labeled menu button.', code:sidebarMarkup},
 {id:'column', name:'Card column', group:'Layout', symbol:'column', desc:'Keep related content together under one title.', rule:'Keep the title and rows together at the top. Let the card surface continue below the fold even with a single row. Longer content extends the page naturally. At the end of the scroll, leave 40–64px of canvas beneath the card. Use sections and dividers within it for closely related information. Add another card when the user moves to a distinct task.', code:'<main class="ed-column">\n'+cardMarkup+'\n</main>'},
 {id:'actions', name:'Action row', group:'Actions', symbol:'actions', desc:'Put workspace tools directly above their card.', rule:'Lead with the most likely next action. Keep secondary tools beside it and allow them to wrap on small screens. A form submit stays with the fields it commits.', code:actionMarkup},
 {id:'filters', name:'Sidebar filters', group:'Actions', symbol:'filter', desc:'Narrow the current collection in place.', rule:'Introduce filters when a collection has meaningful subsets. Give each set a visible label and an All option. Keep the selected value visible and update the result count when it changes.', code:filterMarkup},
 {id:'rows', name:'Content row', group:'Content', symbol:'row', desc:'Pair an item with the action that belongs to it.', rule:'Use a row action when it applies to one named item. Use a table when the user needs to compare the same fields across many items.', code:rowMarkup},
 {id:'chevron-row', name:'Chevron row', group:'Content', symbol:'row', desc:'Open an item from anywhere along its row.', rule:'Give each row one destination or disclosure. The hit area and divider span the card, while the label and optional description follow the title gutter. Use a link to navigate or a summary to reveal details in place.', code:chevronMarkup}
];
const groups = ['All components','Layout','Actions','Content'];
const main = document.querySelector('main');
const filterPlace = document.querySelector('#filter-place');
let group = groups[0];
const drawing = `<div class="drawing"><svg class="art" role="img" aria-label="Workspace diagram showing a sidebar on the shared canvas to the left, actions above a titled card, and a short list inside a card that continues through the bottom of the viewport." viewBox="0 0 620 238">
<g fill="none" stroke="#566b99" stroke-width="1.25">
<rect x="122" y="25" width="367" height="192" rx="9" fill="#d6deef" opacity=".75" transform="translate(4 4)"/>
<rect x="122" y="25" width="367" height="192" rx="9" fill="#f7f9ff"/>
<path d="M122 43h367"/><g fill="#8494b4" stroke="none"><circle cx="133" cy="34" r="2"/><circle cx="140" cy="34" r="2"/><circle cx="147" cy="34" r="2"/></g>
<rect x="135" y="58" width="11" height="11" rx="2" fill="#5b709e"/><path stroke-width="2" d="M152 63h35"/>
<rect x="132" y="83" width="64" height="15" rx="3" fill="#c2cfe8" stroke="none"/>
<path stroke="#8395b8" stroke-width="2.5" d="M139 90h39m-39 18h49m-49 18h35m-35 18h43"/>
<rect x="223" y="58" width="57" height="14" rx="7" fill="#596f9f"/><path stroke="#fff" d="M235 65h32"/>
<rect x="286" y="58" width="43" height="14" rx="7"/><path d="M296 65h23"/>
<path d="M223 217V91q0-8 8-8h233q8 0 8 8v126" fill="#fff"/><path d="M223 217h249"/><path d="M223 112h249"/>
<path stroke-width="4" d="M236 98h62"/>
<g stroke="#97a7c4"><path stroke-width="3" d="M237 128h113"/><path d="M237 135h70"/></g>
<g stroke-dasharray="3 3"><path d="M53 158h48l34-28"/><path d="M329 65h178l15-16h52"/><path d="M467 183h46l11 13h58"/></g>
</g><g fill="#435887" font-size="12" font-family="ui-monospace,monospace"><text x="43" y="151">Sidebar</text><text x="511" y="42">Action row</text><text x="510" y="213">Card column</text></g></svg></div>`;
const sourceDialog = document.querySelector('dialog');
function showSource(title, content) {
  document.querySelector('#dialog-title').textContent = title;
  sourceDialog.querySelector('code').textContent = content;
  document.querySelector('#copy-status').textContent = '';
  sourceDialog.showModal();
}
document.querySelector('#copy').onclick = async () => {
  const code = sourceDialog.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    document.querySelector('#copy-status').textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.querySelector('#copy-status').textContent = 'Code selected. Use your copy shortcut.';
  }
};
function pageCard(title, description, content) {
  return '<article class="ed-card"><header class="ed-card-head"><h1>'+title+'</h1><p class="intro">'+description+'</p></header>'+content+'</article>';
}
function renderList() {
  document.querySelector('.plate').hidden = group !== groups[0];
  const shown = items.filter(i => group === groups[0] || i.group === group);
  document.querySelector('#results').innerHTML = `<header class="ed-card-head list-head"><h2>${group}</h2><span role="status">${shown.length} ${shown.length === 1 ? 'component' : 'components'}</span></header>${shown.map(i=>`<a class="ed-chevron-row entry" href="#${i.id}"><span class="thumb ${i.group.toLowerCase()}">${icon(i.symbol,26)}</span><span>${i.name}<small>${i.desc}</small></span></a>`).join('')}`;
}
function library() {
  main.innerHTML = `<div class="ed-actions"><a class="ed-button ed-button-primary" href="#guide">${icon('book',15)} Get started</a><button class="ed-button" id="import">${icon('code',15)} Stylesheet import</button></div>`+
    pageCard('Component library','Shared building blocks for focused, single-column workspaces.',
      `<a class="plate" href="#workspace">${drawing}<div class="caption"><div><h2>Workspace shell</h2><p>${items[0].desc}</p></div><span class="round">${icon('arrow')}</span></div></a><section id="results"></section>`);
  document.querySelector('#import').onclick = () => showSource('Stylesheet import','import "@emotive-dynamics/design-system/styles.css";');
  filterPlace.innerHTML = '<fieldset class="ed-filter"><legend>Filter by purpose</legend>'+groups.map((g,n)=>`<label><input type="radio" name="purpose" value="${n}" ${group===g?'checked':''}> ${g}<span class="count">${n===0?items.length:items.filter(i=>i.group===g).length}</span></label>`).join('')+'</fieldset>';
  filterPlace.onchange = e => { group = groups[Number(e.target.value)]; renderList(); };
  renderList();
}
function docCard(title, body) {
  return '<section class="ed-card-body doc"><h2>'+title+'</h2>'+body+'</section>';
}
function block(title, body) { return '<section><h3>'+title+'</h3><p>'+body+'</p></section>'; }
const workflowLink = '<a class="ed-chevron-row" href="#workflow-sidebar"><span>Workflow sidebar<small>Review one item and decide what happens next.</small></span></a>';
function workflowGuide() {
  return pageCard('Workflow sidebar', 'Use a right-hand panel when someone works through a queue, one item and one decision at a time.',
    docCard('Review queue', block('Keep the work in the column', 'Give the video and its draft caption the widest surface. Keep playback on the video and editing beside the caption. Put queue position and previous or next controls in the card header. A position such as “2 of 8” works even for a long queue.')+
      block('Give the panel one item', 'Align a compact panel with the top of the card. Let it end after its controls while the main card continues through the fold. Lead with the current title and source so the reviewer can tell exactly which item they are approving.')+
      block('Order controls the way the decision is made', 'After the title and source, show only the choices needed for this review, such as timeliness and subtitle placement. Give each choice a visible label and selected value. Finish with a prominent Approve button and a quieter Reject button in consistent positions.')+
      block('Keep queue-wide tools above the card', '“Add a video” changes the queue and belongs above the column. “Approve” commits the choices for the video on screen and belongs beside those choices. Collection filters and destination links can stay on the surrounding canvas.')+
      block('Make each handoff explicit', 'Moving to the next item leaves the review decision open. When approval advances the queue, wait for the save to succeed, acknowledge the decision, and load the next title, preview, and settings together. If saving fails, keep the item and its choices available for retry. After the last decision, show that the queue is complete.')+
      block('Keep the same reading order on mobile', 'Stack the item settings and decision controls immediately after the preview, inside the main card. Let the card take up any remaining viewport height below the controls. Use that same order for keyboard navigation and announce the new item when the queue advances.')));
}
function render() {
  const route = location.hash.slice(1);
  const item = items.find(i => i.id === route);
  const page = route === 'workflow-sidebar' ? 'guide' : ['guide','foundations'].includes(route) ? route : 'library';
  document.querySelectorAll('.ed-nav a').forEach(a => {
    if (a.hash === '#'+page) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  filterPlace.replaceChildren();
  if (item) {
    main.innerHTML = '<div class="ed-actions"><a class="ed-button" href="#library">← Component library</a><button id="markup" class="ed-button ed-button-primary">'+icon('code',15)+' View markup</button></div>'+
      pageCard(item.name,item.desc,(item.id==='workspace'?drawing:'')+
        docCard('When to use it', '<p>'+item.rule+'</p>')+(item.id==='chevron-row'?chevronMarkup:'')+(item.id==='sidebar'?workflowLink:''));
    document.querySelector('#markup').onclick = () => showSource(item.name+' markup',item.code);
  } else if (route==='workflow-sidebar') {
    main.innerHTML = '<div class="ed-actions"><a class="ed-button" href="#guide">← Usage guide</a></div>'+workflowGuide();
  } else if (page==='guide') {
    main.innerHTML = '<div class="ed-actions"><a class="ed-button" href="src/system.css" download>Download stylesheet</a></div>'+
      pageCard('Usage guide','Bring the card column into another project.',docCard('Set up a workspace', block('1. Load the stylesheet','Serve the downloaded CSS with your app and link it from your page, or install the local package and import its stylesheet.')+
      '<pre>import "@emotive-dynamics/design-system/styles.css";</pre>'+
      block('2. Start with the shell','Use the <a href="#workspace">workspace shell markup</a> as a starting point. Point its links at your routes and connect filters to your collection.')+
      block('3. Give each control a scope','Put tools that act on the collection above its card. Put persistent collection filters in the sidebar. Keep row actions beside their item and save buttons beside their form.')+
      block('4. Apply your product typography','Override the custom properties on your .ed-root element. Set --ed-title-font for editorial headings or --ed-action for a product-specific primary color.'))+workflowLink);
  } else if (page==='foundations') {
    main.innerHTML = '<div class="ed-actions"><a class="ed-button" href="src/system.css" download>Download tokens and styles</a></div>'+
      pageCard('Foundations','The shared defaults behind the workspace.',docCard('Color and proportion', '<div>'+[['Canvas','#f5f5f2'],['Surface','#ffffff'],['Ink','#22251f'],['Divider','#d7dad1'],['Focus','#3354ac']].map(([name,value])=>`<div class="ed-row"><span><i class="swatch" style="background:${value}"></i>${name}</span><code>${value}</code></div>`).join('')+'</div>'+
      block('Type','Body text uses a 15px system sans with a 1.5 line height. Card titles use a 22px semibold face. Set --ed-font and --ed-title-font on the workspace to match the host product.')+
      block('Layout','A 240px sidebar anchors a column up to 1080px wide. Gutters grow from 16px to 40px. At 720px and below, the sidebar moves above the column and card corners reduce from 22px to 16px.')));
  } else library();
  document.title = main.querySelector('h1').textContent+' · Emotive Dynamics';
}
const menu = document.querySelector('.menu');
menu.onclick = () => menu.setAttribute('aria-expanded',String(document.querySelector('aside').classList.toggle('open')));
window.addEventListener('hashchange', () => {
  if (location.hash === '#content') return;
  render();
  document.querySelector('aside').classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
});
render();
