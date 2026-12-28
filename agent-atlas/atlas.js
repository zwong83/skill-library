'use strict';
const $ = (id) => document.getElementById(id);
const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const paths = {
  map: 'M9 3h6v5H9z M2 16h7v5H2z M15 16h7v5h-7z M12 8v4 M5 16v-4h14v4',
  agents:
    'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 3.6a4 4 0 0 1 0 7.8 M17 14a5 5 0 0 1 5 5v2',
  gem: 'M7 3h10l5 7-10 11L2 10Z M2 10h20M7 3l5 18 5-18',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9.2 9a2.8 2.8 0 1 1 4 2.5c-1.2.5-1.2 1.3-1.2 2m0 3h.01',
  layers: 'M12 2 2 7l10 5 10-5z M2 12l10 5 10-5M2 17l10 5 10-5',
  overview: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list: 'M9 5h12M9 12h12M9 19h12M2 5l1.5 1.5L6 3.5M2 12l1.5 1.5L6 10.5M2 19l1.5 1.5L6 17.5',
  case: 'M3 7h18v14H3z M9 7V4h6v3M3 12q9 4 18 0M12 12v3',
  box: 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  scan: 'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5M8 14v-3m4 3V7m4 7V9',
  server:
    'M4 3h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm0 11h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2v-3q0-2 2-2ZM6 6.5h.1M6 17.5h.1',
  monitor: 'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm8 14v4m-4 0h8',
  blocks: 'M9 2h6v6H9z M2 15h6v6H2z M16 15h6v6h-6zM15 5h4v6M5 11V5h4M8 18h8',
  shield: 'M12 2Q8 5 4 5v6q0 7 8 11 8-4 8-11V5q-4 0-8-3ZM8.5 12l2.3 2.3 5-5',
  shuffle: 'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',
  pulse: 'M2 12h5l3-9 4 18 3-9h5',
  rocket:
    'M8 14Q11 3 21 3q0 10-11 13zM8 14l-5-2q1-5 8-4m-1 8 2 5q5-1 4-8M7 17q-4-1-4 4 5 0 4-4M17 8a1 1 0 1 0-2 0 1 1 0 0 0 2 0',
  badge: 'M8 4l4-2 4 2 4 1 1 4 1 3-2 4-1 3-4 1-3 2-4-2-3-1-1-4-2-3 2-4 1-3zM8 12l3 3 5-6',
  layout: 'M3 3h18v18H3zM3 9h18M10 9v12',
  component: 'M12 2l4 4-4 4-4-4zM6 8l4 4-4 4-4-4zM18 8l4 4-4 4-4-4zM12 14l4 4-4 4-4-4z',
  pen: 'M3 21l3-13 9-3 4 4-3 9zM3 21l7-7M13 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M14 4l2-2 6 6-2 2z',
  check: 'M4 3h16v18H4zM8 12l3 3 5-6',
  files: 'M8 3h9l4 4v11H8zM16 3v5h5M4 6v15h13M11 12h6',
  code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16',
  cycle: 'M3 10a9 9 0 0 1 16-4l2 2m0-5v5h-5M21 14a9 9 0 0 1-16 4l-2-2m0 5v-5h5',
  clipboard: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
  message: 'M3 4h18v13H9l-6 4zM7 9h10m-10 4h5',
  link: 'M10 14l4-4M8 11l-3 3a4 4 0 0 0 6 6l3-3M16 13l3-3a4 4 0 0 0-6-6l-3 3',
  route:
    'M8 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 5h10a3.5 3.5 0 0 1 0 7H6a3.5 3.5 0 0 0 0 7h10',
  flask: 'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
  next: 'M9 6l6 6-6 6',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M6 18 18 6',
  fit: 'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6M9 9h6v6H9z',
  external: 'M14 3h7v7m0-7L11 13M9 4H4v16h16v-5',
  move: 'M2 12h20M12 2v20M5 9l-3 3 3 3m14-6 3 3-3 3M9 5l3-3 3 3M9 19l3 3 3-3',
  pane: 'M3 4h18v16H3zM15 4v16',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  github:
    'M12 .9a11.2 11.2 0 0 0-3.5 21.85c.55.1.76-.24.76-.53v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.11-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.22 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.14 5.55.41.35.77 1.03.77 2.09v3.09c0 .3.2.64.78.53A11.2 11.2 0 0 0 12 .9Z',
};
function icon(name, size = 18) {
  const paint =
    name === 'github'
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint}><path d="${paths[name]}"/></svg>`;
}
document
  .querySelectorAll('[data-icon]')
  .forEach((el) => (el.outerHTML = icon(el.dataset.icon, el.dataset.icon === 'github' ? 22 : 19)));
const agents = catalog.filter((x) => x.stage),
  skills = catalog.filter((x) => !x.stage);
const byId = Object.fromEntries(catalog.map((x) => [x.id, x]));
const a = (key) => byId[key + '-agent'];
const group = (n) => agents.filter((x) => x.stage === n);
const users = (skill) => agents.filter((x) => x.skills.includes(skill.id));
const stages = [
  ['overview', 'Overview', 'overview', 'Delivery lifecycle'],
  ['requirements', 'Requirements', 'files', 'BRD, PRD, SRS and FRS'],
  ['analysis', 'System Analysis', 'scan', 'Logical flows and data'],
  ['design', 'System Design', 'layers', 'OpenAPI and technical design'],
  ['openspec', 'OpenSpec', 'list', 'Approved tasks and scenarios'],
  ['build', 'Implementation', 'code', 'Code and local evidence'],
  ['testing', 'Testing', 'flask', 'Independent verification'],
];
const roots = stages.map((s, i) => group(i)[0]);
const teams = {
  'system-design': [a('backend-design'), a('frontend-design')],
  'backend-design': group(3).slice(2, 8),
  'frontend-design': group(3).slice(9),
  'spec-driven-development': [a('openspec-planning')],
  implementation: group(5).slice(1),
};
const children = (x) => teams[x.id.replace(/-agent$/, '')] || [];
const parent = (x) => agents.find((y) => children(y).includes(x));
const handoffs = [
  ['business', 'product', 'Business requirements'],
  ['product', 'system-analysis', 'Approved requirements'],
  ['product', 'test-analysis', 'Feature acceptance'],
  ['product', 'bdd-testing', 'Shared FRS scenarios'],
  ['system-analysis', 'system-design', 'Logical design'],
  ['system-design', 'spec-driven-development', 'Approved design'],
  ['system-design', 'test-analysis', 'Technical constraints'],
  ['spec-driven-development', 'implementation', 'Approved task package'],
  ['spec-driven-development', 'test-analysis', 'Scenario and task context'],
  ['implementation', 'test-analysis', 'Snapshot and local checks'],
  ['implementation', 'spec-driven-development', 'Evidence for convergence'],
  ...group(6)
    .slice(1)
    .flatMap((t) => [
      ['test-analysis', t.id.slice(0, -6), 'Cases and scope'],
      ['implementation', t.id.slice(0, -6), 'Code and local evidence'],
      [t.id.slice(0, -6), 'implementation', 'Defect evidence'],
      [t.id.slice(0, -6), 'spec-driven-development', 'Verification evidence'],
    ]),
].map(([from, to, label]) => [a(from), a(to), label]);
const notes = {
  'system-design':
    'Defines the shared API contract, coordinates backend and frontend design, and checks both branches against the approved requirements.',
  'backend-design':
    'Reviews the contract, then coordinates six ordered stages. Delivery & Operations applies when deployment, configuration or support changes.',
  'frontend-design':
    'Checks the API against user journeys. If UX choices are missing, Frontend Experience establishes them before architecture and returns later for detailed interaction design.',
  'spec-driven-development':
    'Plans tasks from the approved design. Later, the same owner reviews implementation and test evidence before an explicitly authorized sync or archive.',
  implementation:
    'Chooses TDD before coding when behavior has a stable automated check. Other authorized tasks go to backend or frontend specialists. Independent testing is invoked separately.',
  'test-analysis':
    'Maps business rules to cases and owners. Decide contract and end-to-end coverage by risk, then independently invoke the specialists needed. Reuse valid TDD evidence.',
  'contract-testing':
    'Required for affected compatibility promises across versions, independent consumers or shared schemas. Record Not Applicable only if no obligation is affected or named tests fully cover it.',
  'system-e2e-testing':
    'Required for critical journeys or deployed behavior that lower-level tests cannot prove. Justify exclusions with the unaffected scope or specific alternative coverage.',
  'bdd-testing':
    'Use one set of approved scenarios from the FRS or equivalent acceptance criteria. Link implementation and testing to the same IDs, with separate execution evidence.',
  'performance-testing':
    'Checks speed and capacity under approved workloads. Stress testing explores limits alongside load, spike, soak and recovery checks.',
  'system-analysis':
    'Turns approved requirements into logical process, state, data and integration diagrams. Technical choices follow during System Design.',
};
const purpose = (x) => notes[x.id.replace(/-agent$/, '')] || x.description;
const role = (x) =>
  !x.stage
    ? 'Skill'
    : children(x).length
      ? 'Coordinator'
      : parent(x) || (x.stage === 6 && x !== roots[6])
        ? 'Specialist'
        : 'Agent';
function hue(x) {
  if (!x.stage) return 'amber';
  if (
    teams['backend-design'].includes(x) ||
    ['backend-design', 'backend-implementation'].some((k) => x === a(k))
  )
    return 'blue';
  if (
    teams['frontend-design'].includes(x) ||
    ['frontend-design', 'frontend-implementation'].some((k) => x === a(k))
  )
    return 'teal';
  return ['purple', 'blue', 'teal', 'purple', 'amber', 'blue', 'rose'][x.stage];
}
function badge(x) {
  return `<span class="badge ${hue(x)}">${icon(x.icon || 'gem', 20)}</span>`;
}
const chip = (n, label) => `<span class="count" title="${n} ${label}">${n}</span>`;
const href = (x) => '#' + x.id;
const repo = 'https://github.com/zwong83/skill-library/blob/main/';
let view = 'map',
  stage = 3,
  active,
  tab = 0,
  showPanel = true;
const small = matchMedia('(max-width: 850px)');
const narrow = matchMedia('(max-width: 730px)');
const folded = new Set();
const board = $('board'),
  canvas = $('canvas'),
  world = $('world'),
  panel = $('panel');

function topNav() {
  $('views').innerHTML = [
    ['map', 'Workflow map', 'map'],
    ['agents', 'Agents', 'agents', agents.length],
    ['skills', 'Skills', 'gem', skills.length],
  ]
    .map(
      ([id, name, glyph, num]) =>
        `<a href="#${id === 'map' ? stages[stage][0] : id}" ${id === view ? 'aria-current="page"' : ''}>${icon(glyph)}${name}${num ? chip(num, name) : ''}</a>`,
    )
    .join('');
  $('stages').innerHTML = stages
    .map(
      ([key, name, glyph], i) =>
        (i > 1 ? icon('next', 15) : '') +
        `<a href="#${key}" ${i === stage ? 'aria-current="step"' : ''}>${icon(glyph, 17)}${name}</a>`,
    )
    .join('');
  $('stages').hidden = view !== 'map';
  $('stagepicker').hidden = view !== 'map';
  $('stagepicker').innerHTML =
    `<a href="#overview" aria-label="Overview">${icon('overview')} Overview</a>
    <select aria-label="Stage">${stages.map(([key, label], i) => `<option value="${key}" ${stage === i ? 'selected' : ''}>${label}</option>`).join('')}</select>
    <a href="#${stages[(stage + 1) % stages.length][0]}" aria-label="Next stage">${icon('next')}</a>`;
  $('stagepicker').querySelector('select').onchange = (e) => (location.hash = e.target.value);
  $('stages').querySelector('[aria-current]')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
}
function row(x, meta = '', dir = false) {
  return `<a class="item" href="${href(x)}">${badge(x)}<span><strong>${esc(x.name)}</strong>${meta ? `<small>${esc(meta)}</small>` : ''}</span>${icon(dir ? 'arrow' : 'next', 16)}</a>`;
}
const section = (title, body) => (body ? `<section><h3>${title}</h3>${body}</section>` : '');
function connections(x) {
  if (!x.stage)
    return section(
      'Used by ' + users(x).length + (users(x).length === 1 ? ' agent' : ' agents'),
      users(x)
        .map((y) =>
          row(y, stages[y.stage][1] + ' · ' + (y.skills.indexOf(x.id) < y.core ? 'Core' : 'As needed')),
        )
        .join(''),
    );
  const prev = parent(x),
    kids = children(x);
  const routes = kids
    .map((y) => {
      const scope = {
        'delivery-operations': 'Conditional',
        'openspec-planning': 'Optional',
        'backend-implementation': 'Non-TDD',
        'frontend-implementation': 'Non-TDD',
        tdd: 'Test first',
      };
      const label =
        scope[y.id.slice(0, -6)] || (children(y).length ? children(y).length + ' specialists' : '');
      return row(y, label);
    })
    .join('');
  const skillsList = x.skills.map((id, i) => row(byId[id], i < x.core ? '' : 'As needed')).join('');
  const transfer = (incoming) =>
    handoffs
      .filter((edge) => edge[incoming ? 1 : 0] === x)
      .map((edge) => row(edge[incoming ? 0 : 1], edge[2]))
      .join('');
  return (
    section('Delegates to', routes) +
    section('Uses skills', skillsList) +
    section('Assigned by', prev ? row(prev) : '') +
    section('Receives from', transfer(true)) +
    section('Hands off to', transfer(false))
  );
}
function overviewPanel() {
  return (
    `<div class="identity"><span class="badge purple">${icon('map', 22)}</span><b>Overview</b></div>
    <h2>Delivery workflow</h2><p>Follow an idea from business requirements through testing. Select a stage to see the agents and skills behind it.</p>` +
    overviewNotes()
  );
}
function overviewNotes() {
  return `${section('Reading the map', '<p>Coordinators delegate to specialists. Handoffs carry information between independently invoked workflows.</p>')}
    ${section('When to test', '<p>Test Analysis can plan cases before coding. TDD owns its own test-first cycle. After coding, independent testing reuses valid evidence and investigates gaps.</p>')}
    ${section('Closing the loop', '<p>Return defects to Implementation and supplied evidence to OpenSpec for convergence review. Sync and archive require explicit authorization.</p>')}
    <a class="primary" href="#requirements">Start with requirements ${icon('arrow')}</a>`;
}
function details() {
  board.classList.toggle('has-panel', showPanel);
  $('outline').inert = canvas.inert = small.matches && showPanel;
  panel.hidden = !showPanel;
  if (!showPanel) return;
  const x = active;
  const head = `<div class="panelhead"><span>${icon('pane', 17)} ${x ? (x.stage ? 'Agent' : 'Skill') + ' details' : 'Map guide'}</span>
  <button class="icon" data-close aria-label="Close details">${icon('close')}</button></div>`;
  if (!x) {
    panel.innerHTML = head + '<div class="inside">' + overviewPanel() + '</div>';
    return;
  }
  const workflow = x.steps
    .map(([title, description], i) => {
      const label = `<span class="stepno">${i + 1}</span><strong>${esc(title)}</strong>`;
      return description
        ? `<details><summary>${label}${icon('next', 15)}</summary><p>${esc(description)}</p></details>`
        : `<div class="onestep">${label}</div>`;
    })
    .join('');
  const content = [
    () => connections(x),
    () => section(x.guide ? 'Workflow summary' : x.steps.length + ' workflow steps', workflow),
    () =>
      [
        ['Required inputs', x.inputs],
        ['When applicable', x.extra],
        ['Outputs', x.outputs],
        ['Completion', x.gate],
      ]
        .map(([name, body]) => (body ? section(name, '<p>' + esc(body) + '</p>') : ''))
        .join(''),
  ];
  panel.innerHTML =
    head +
    `<div class="inside">
    <div class="identity ${hue(x)}">${badge(x)}<b>${role(x)}</b></div>
    <h2>${esc(x.name)}</h2><div class="slug">${x.id}<button data-copy class="icon" title="Copy identifier" aria-label="Copy identifier">${icon('copy', 14)}</button></div>
    <p>${esc(purpose(x))}</p>
    <div class="tabs">${['Connections', 'Workflow', 'Inputs & outputs'].map((s, i) => `<button data-tab="${i}" aria-pressed="${tab === i}">${s}</button>`).join('')}</div>
    <div class="detailbody">${content[tab]()}</div>
    <a class="source" target="_blank" rel="noopener" href="${repo}${x.stage ? 'agents' : 'skills'}/${x.id}/SKILL.md">${icon('book', 16)} View full SKILL.md ${icon('external', 14)}</a>
    ${x.runtime ? `<a class="source runtime" target="_blank" rel="noopener" href="${repo}adapters/codex/agents/${x.runtime}.toml">${icon('code', 16)} Codex role · ${x.runtime} ${icon('external', 14)}</a>` : ''}</div>`;
  panel.scrollTop = 0;
}
panel.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-close')) {
    showPanel = false;
    details();
    const link = (narrow.matches ? $('outline') : world).querySelector('[aria-current]');
    link?.focus({ preventScroll: true });
    if (narrow.matches) link?.scrollIntoView({ block: 'nearest' });
  }
  if (b.dataset.tab !== undefined) {
    tab = +b.dataset.tab;
    details();
    panel.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  }
  if (b.hasAttribute('data-copy')) {
    try {
      await navigator.clipboard.writeText(active.id);
      b.innerHTML = icon('check', 14);
      b.title = 'Copied';
      setTimeout(() => (b.innerHTML = icon('copy', 14)), 1500);
    } catch {
      const r = document.createRange();
      r.selectNodeContents(b.parentElement);
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
    }
  }
});
let bounds,
  scale = 1,
  tx = 0,
  ty = 0;
function draw() {
  const nodes = [],
    lines = [];
  const chosenSkill = active && !active.stage;
  const stagesOnly = !stage && !chosenSkill;
  world.dataset.stage = chosenSkill ? 'skill' : stage;
  let dashed = false;
  function node(x, left, top, width, subtitle = '', opts = {}) {
    const tall = !!subtitle;
    const h = tall ? 76 : 53;
    const name = opts.name || x.name;
    const fold = opts.fold;
    const counter = x.skills
      ? `<span class="skillcount" title="${x.skills.length} linked skills">${icon('gem', 15)}${x.skills.length}</span>`
      : '';
    const decision = x === a('contract-testing') || x === a('system-e2e-testing');
    const hint = decision
      ? 'Required by risk'
      : x === a('delivery-operations')
        ? 'When applicable'
        : '';
    const info = `<span class="caption"><strong>${esc(name)}</strong>${subtitle ? '<small>' + esc(subtitle) + '</small>' : hint ? '<small class="hint">' + hint + '</small>' : ''}</span>`;
    const right = fold
      ? `<button class="collapse" aria-label="${folded.has(x.id) ? 'Expand' : 'Collapse'} ${esc(name)}" aria-expanded="${!folded.has(x.id)}" data-fold="${x.id}">${icon(folded.has(x.id) ? 'plus' : 'minus', 15)}</button>`
      : '';
    const dest = opts.to || href(x);
    nodes.push(`<div class="node ${opts.hue || hue(x)} ${tall ? 'tall' : ''} ${x === active && !opts.to ? 'selected' : ''} ${fold ? 'branch' : ''}" style="left:${left}px;top:${top}px;width:${width}px;height:${h}px">
      <a href="${dest}" aria-label="${esc(name)}${subtitle ? ', ' + esc(subtitle) : ''}" ${x === active && !opts.to ? 'aria-current="true"' : ''}>
      ${badge(opts.icon ? { ...x, icon: opts.icon } : x)}${info}${opts.to ? icon('next') : fold ? '' : counter}</a>${right}</div>`);
    return {
      left,
      top,
      cx: left + width / 2,
      cy: top + h / 2,
      right: left + width,
      bottom: top + h,
      color: hue(x),
    };
  }
  function edge(d, color, endX, endY, type = '') {
    lines.push(
      `<g class="${color} ${type}"><path d="${d}"/><circle cx="${endX}" cy="${endY}" r="4"/></g>`,
    );
  }
  function fork(from, to, type = '') {
    const y = (from.bottom + to.top) / 2,
      sign = Math.sign(to.cx - from.cx),
      r = sign * 15;
    edge(
      sign
        ? `M${from.cx} ${from.bottom} V${y - 15} q0 15 ${r} 15 H${to.cx - r} q${r} 0 ${r} 15 V${to.top}`
        : `M${from.cx} ${from.bottom}V${to.top}`,
      to.color,
      to.cx,
      to.top,
      type,
    );
  }
  function tree(top, list, options = {}) {
    const gap = options.gap || 66,
      pad = options.pad || 34;
    let last = top;
    list.forEach((item, i) => {
      last = node(
        item,
        top.left + pad,
        top.bottom + 25 + i * gap,
        top.right - top.left - pad,
        options.sub?.(item) || '',
      );
      const rail = top.left + 12;
      edge(
        `M${rail} ${top.bottom} V${last.cy - 12} q0 12 12 12 H${last.left}`,
        top.color,
        last.left,
        last.cy,
        options.type,
      );
    });
    return last;
  }
  function twoBranches(root, first, second, type = '') {
    const width = 342;
    const left = node(first, 0, 145, width, children(first).length + ' specialists', { fold: true });
    const right = node(second, 414, 145, width, children(second).length + ' specialists', {
      fold: true,
    });
    fork(root, left, type);
    fork(root, right, type);
    const bottom = [left, right].map((b, i) => {
      const x = i ? second : first;
      return tree(b, folded.has(x.id) ? [] : children(x)).bottom;
    });
    bounds = [756, Math.max(...bottom)];
  }
  function splitList(root, list, type) {
    const left = list.slice(0, Math.ceil(list.length / 2)),
      right = list.slice(left.length);
    const column = (items, x) => {
      let y = 144;
      items.forEach((item) => {
        const dest = node(item, x, y, 310);
        const side = x ? 1 : -1;
        const rail = root.cx + side * 32;
        edge(
          `M${root.cx} ${root.bottom}V96q0 12 ${side * 12} 12H${rail - 12 * side}q${12 * side} 0 ${12 * side} 12V${dest.cy - 12}q0 12 ${12 * side} 12H${side > 0 ? dest.left : dest.right}`,
          root.color,
          side > 0 ? dest.left : dest.right,
          dest.cy,
          type,
        );
        y += 69;
      });
    };
    column(left, 0);
    column(right, 450);
    bounds = [760, 128 + left.length * 69];
  }
  if (chosenSkill) {
    const list = users(active);
    const root = node(
      active,
      200,
      0,
      360,
      'Skill · Used by ' + list.length + ' agent' + (list.length === 1 ? '' : 's'),
    );
    if (list.length > 4) splitList(root, list, 'uses');
    else {
      bounds = [760, tree(root, list, { type: 'uses' }).bottom];
    }
  } else if (stagesOnly) {
    dashed = true;
    let from;
    for (let i = 1; i <= 6; i++) {
      const [, name, glyph, sub] = stages[i];
      const dest = node(roots[i], 0, (i - 1) * 109, 370, sub, {
        name,
        icon: glyph,
        to: '#' + stages[i][0],
      });
      if (from) fork(from, dest, 'dashed');
      from = dest;
    }
    bounds = [370, from.bottom];
  } else if (stage === 3) {
    twoBranches(node(roots[3], 232, 0, 292, 'Coordinator'), ...children(roots[3]));
  } else if (stage === 6) {
    dashed = true;
    splitList(node(roots[6], 234, 0, 292, 'Case planning & coverage'), group(6).slice(1), 'dashed');
  } else if (stage === 1) {
    dashed = true;
    const first = node(roots[1], 0, 0, 340, 'Business requirements');
    const next = node(a('product'), 420, 0, 340, 'PRD → SRS → FRS');
    edge('M340 38H420', 'blue', 420, 38, 'dashed');
    const ends = [first, next].map(
      (n, i) =>
        tree(
          n,
          group(1)[i].skills.map((s) => byId[s]),
          { type: 'uses' },
        ).bottom,
    );
    bounds = [760, Math.max(...ends)];
  } else if (stage === 2 || stage === 4) {
    const top = node(roots[stage], 0, 0, 384, stage === 2 ? 'Logical design' : 'Change owner');
    const bottom = tree(
      top,
      stage === 2 ? roots[2].skills.map((s) => byId[s]) : children(roots[4]),
      stage === 2 ? { type: 'uses' } : { sub: () => 'Optional specialist' },
    );
    bounds = [384, bottom.bottom];
  } else {
    const top = node(roots[5], 0, 0, 392, 'Coding coordinator');
    const end = tree(top, children(roots[5]), {
      gap: 98,
      sub: (x) => (x === a('tdd') ? 'Test first · Owns the full cycle' : 'Authorized non-TDD work'),
    });
    bounds = [392, end.bottom];
  }
  world.style.width = bounds[0] + 'px';
  world.style.height = bounds[1] + 'px';
  world.innerHTML =
    `<svg class="wires" width="${bounds[0]}" height="${bounds[1]}" aria-hidden="true">${lines.join('')}</svg>` +
    nodes.join('');
  $('legend').innerHTML =
    `<span><i class="line ${dashed ? 'dashed' : chosenSkill || stage === 2 ? 'uses' : ''}"></i>${dashed ? 'Handoff' : chosenSkill ? 'Used by' : stage === 2 ? 'Uses skill' : 'Delegation'}</span>${stage === 1 && !chosenSkill ? '<span><i class="line uses"></i>Uses skill</span>' : ''}${stagesOnly ? '' : '<span>' + icon('gem', 15) + ' Skill count</span>'}`;
  fit();
}
function transform() {
  world.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
  $('scale').textContent = Math.round(scale * 100) + '%';
  canvas.style.backgroundPosition = `${tx}px ${ty}px`;
}
function fit() {
  if (canvas.hidden || !bounds) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  scale = Math.max(0.36, Math.min(1.12, (w - 55) / bounds[0], (h - 94) / bounds[1]));
  if (scale >= 0.97 && scale <= 1.07) scale = 1;
  if (w < 600) scale = Math.max(0.47, scale);
  tx = (w - bounds[0] * scale) / 2;
  ty = Math.max(25, (h - 43 - bounds[1] * scale) / 2);
  transform();
}
function zoom(next, x = canvas.clientWidth / 2, y = canvas.clientHeight / 2) {
  next = Math.max(0.32, Math.min(next, 2.3));
  tx = x - ((x - tx) * next) / scale;
  ty = y - ((y - ty) * next) / scale;
  scale = next;
  transform();
}
$('plus').onclick = () => zoom(scale * 1.17);
$('minus').onclick = () => zoom(scale / 1.17);
$('scale').onclick = () => zoom(1);
$('fit').onclick = fit;
canvas.addEventListener(
  'wheel',
  (e) => {
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    zoom(scale * Math.exp(-e.deltaY * 0.001), e.clientX - rect.left, e.clientY - rect.top);
  },
  { passive: false },
);
let drag;
canvas.onpointerdown = (e) => {
  if (e.target.closest('a,button') || e.button !== 0) return;
  drag = [e.clientX - tx, e.clientY - ty];
  canvas.setPointerCapture(e.pointerId);
  canvas.classList.add('drag');
};
canvas.onpointermove = (e) => {
  if (drag) {
    tx = e.clientX - drag[0];
    ty = e.clientY - drag[1];
    transform();
  }
};
canvas.onlostpointercapture = () => {
  drag = null;
  canvas.classList.remove('drag');
};
world.onclick = (e) => {
  const b = e.target.closest('[data-fold]');
  if (!b) return;
  const id = b.dataset.fold;
  if (folded.has(id)) folded.delete(id);
  else folded.add(id);
  draw();
  world.querySelector('[data-fold="' + id + '"]').focus({ preventScroll: true });
};
new ResizeObserver(fit).observe(canvas);

function match(x, q) {
  const text = [
    x.name,
    x.id,
    x.runtime,
    x.description,
    purpose(x),
    x.inputs,
    x.outputs,
    x.extra,
    x.steps.flat().join(' '),
  ]
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}
// On phones the same relationships become a vertically scrollable tree.
function outline() {
  const el = $('outline');
  const block = (x, links, title, sub = role(x)) => {
    const list = links
      .map((y) => {
        const optional = [
          'delivery-operations-agent',
          'openspec-planning-agent',
          'contract-testing-agent',
          'system-e2e-testing-agent',
        ].includes(y.id);
        const label = y.stage
          ? optional
            ? 'Conditional'
            : children(y).length + ' specialists'
          : x.skills.indexOf(y.id) < x.core
            ? 'Core skill'
            : 'As needed';
        if (!x.stage)
          return row(
            y,
            stages[y.stage][1] + ' · ' + (y.skills.indexOf(x.id) < y.core ? 'Core' : 'As needed'),
          );
        return children(y).length
          ? block(y, children(y), 'Delegates to', label)
          : row(
              y,
              y.stage && !optional
                ? y.skills.length + ' skill' + (y.skills.length === 1 ? '' : 's')
                : label,
            );
      })
      .join('');
    return `<div class="group ${hue(x)}">${row(x, sub)}<div class="limb"><h3>${title}</h3>${list}</div></div>`;
  };
  if (active && !active.stage) el.innerHTML = block(active, users(active), 'Used by', 'Skill');
  else if (!stage) {
    el.innerHTML =
      `<h2>Delivery workflow</h2><p>Each stage hands its work to the next. Open a stage to explore it.</p>` +
      stages
        .slice(1)
        .map(
          ([key, name, glyph, sub], i) =>
            `<a class="item" href="#${key}">${badge({ ...roots[i + 1], icon: glyph })}<span><strong>${name}</strong><small>${sub}</small></span>${icon('next')}</a>`,
        )
        .join('') +
      overviewNotes();
  } else if (stage <= 2) {
    el.innerHTML = group(stage)
      .map((x) =>
        block(
          x,
          x.skills.map((id) => byId[id]),
          'Uses skills',
        ),
      )
      .join('<h3>Hands off to</h3>');
  } else if (stage === 6)
    el.innerHTML = block(roots[6], group(6).slice(1), 'Independent testing handoffs');
  else el.innerHTML = block(roots[stage], children(roots[stage]), 'Delegates to');
  const current = active && el.querySelector('a[href="#' + active.id + '"]');
  if (current) current.setAttribute('aria-current', 'true');
  if (!showPanel) el.scrollTop = 0;
}
function directory() {
  const isAgent = view === 'agents',
    list = isAgent ? agents : skills;
  $('directory').innerHTML = `<div class="dirheading">
   <h1>${isAgent ? 'Agents' : 'Skills'} ${chip(list.length, view)}</h1>
   <p>${isAgent ? 'Find who owns a task and how they work.' : 'Explore the standards and guidance each agent uses.'}</p>
   <div class="filters"><label>${icon('search')}<input type="search" id="filter" placeholder="Filter ${view}…" aria-label="Filter ${view}"></label>
   <select id="category" aria-label="Workflow stage"><option value="">All stages</option>${stages
     .slice(1)
     .map((s, i) => `<option value="${i + 1}">${s[1]}</option>`)
     .join('')}</select></div></div><div id="matches"></div>`;
  const update = () => {
    const stage = +$('category').value;
    const result = list.filter(
      (x) =>
        match(x, $('filter').value) &&
        (!stage || (isAgent ? x.stage === stage : users(x).some((y) => y.stage === stage))),
    );
    $('matches').innerHTML =
      result
        .map(
          (
            x,
          ) => `<a href="${href(x)}" class="entry">${badge(x)}<div><strong>${esc(x.name)}</strong><small>${esc(x.description)}</small></div>
     <span class="tag">${isAgent ? stages[x.stage][1] : users(x).length + ' agent' + (users(x).length === 1 ? '' : 's')}</span>${icon('next', 16)}</a>`,
        )
        .join('') || '<p>No matches. Change the stage or search term.</p>';
  };
  $('filter').oninput = update;
  $('category').onchange = update;
  update();
}
function openSearch() {
  $('q').value = '';
  results();
  $('search').showModal();
  $('q').focus();
}
function results() {
  const q = $('q').value.trim().toLowerCase();
  function score(x) {
    const fields = [x.id, x.name.toLowerCase(), x.runtime || ''];
    if (!q) return 0;
    if (fields.includes(q)) return 4;
    if (fields.some((f) => f.startsWith(q))) return 3;
    if (fields.some((f) => f.includes(q))) return 2;
    return Number(x.description.toLowerCase().includes(q));
  }
  const hits = catalog.filter((x) => match(x, q)).sort((a, b) => score(b) - score(a));
  $('results').innerHTML =
    hits.map((x) => row(x, (x.stage ? 'Agent · ' : 'Skill · ') + x.id)).join('') ||
    '<p>No matches. Try a name, identifier or topic.</p>';
  $('results').scrollTop = 0;
}
$('find').onclick = openSearch;
$('help').onclick = () => $('guide').showModal();
$('q').oninput = results;
$('search').onkeydown = (e) => {
  const list = [...$('results').querySelectorAll('a')],
    i = list.indexOf(document.activeElement);
  if (e.key === 'Enter' && document.activeElement === $('q')) list[0]?.click();
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    (list[i + (e.key === 'ArrowDown' ? 1 : -1)] || $('q')).focus();
  }
};
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.target.matches('input,select')) return;
  if (e.key === '/') {
    e.preventDefault();
    openSearch();
  }
  if (e.key === 'Escape' && showPanel) panel.querySelector('[data-close]')?.click();
});
document.addEventListener('click', (e) => {
  const d = e.target.closest('dialog');
  if (d && (e.target === d || e.target.closest('[data-dismiss],a'))) d.close();
  const link = e.target.closest('a[href^="#"]');
  if (link?.hash === location.hash) {
    e.preventDefault();
    route();
  }
});
function route() {
  const key = location.hash.slice(1) || 'design';
  const found = Object.hasOwn(byId, key) ? byId[key] : null;
  view = ['agents', 'skills'].includes(key) ? key : 'map';
  if (view === 'map') {
    const idx = stages.findIndex((s) => s[0] === key);
    stage = found ? found.stage || users(found)[0].stage : idx < 0 ? 3 : idx;
    active = found || roots[stage];
    const owner = active && parent(active);
    if (owner) folded.delete(owner.id);
  } else active = null;
  tab = 0;
  showPanel = view === 'map' && (!small.matches || !!found);
  topNav();
  details();
  canvas.hidden = view !== 'map' || narrow.matches;
  $('outline').hidden = view !== 'map' || !narrow.matches;
  $('directory').hidden = view === 'map';
  if (view === 'map') {
    if (narrow.matches) outline();
    else {
      const same =
        world.dataset.stage === String(stage) &&
        found?.stage &&
        world.querySelector('a[href="#' + found.id + '"]');
      if (same) {
        world.querySelectorAll('.node').forEach((el) => {
          const link = el.querySelector('a');
          el.classList.toggle('selected', link === same);
          if (link === same) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      } else draw();
    }
    if (small.matches && showPanel) panel.querySelector('[data-close]').focus({ preventScroll: true });
  } else {
    if ($('directory').dataset.kind !== view) {
      directory();
      $('directory').dataset.kind = view;
    }
  }
  document.title =
    (view === 'map' ? active?.name || 'Overview' : view === 'agents' ? 'Agents' : 'Skills') +
    ' · Agent Atlas';
}
window.addEventListener('hashchange', route);
small.onchange = route;
narrow.onchange = route;
route();
