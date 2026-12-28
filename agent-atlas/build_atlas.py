"""Rebuild the static atlas from this checkout. Requires Python 3.10+, no packages."""
import argparse
import json
from pathlib import Path
import re

WEB = Path(__file__).resolve().parent
ROOT = WEB.parent

# Direct roles only. A branch coordinator's routing table also mentions its
# children's standards, so scanning for every link would overstate permissions.
CLIENT = 'frontend-architecture frontend-component-design frontend-state-data frontend-experience frontend-performance frontend-security frontend-observability frontend-build-delivery'
TESTS = 'bdd unit integration contract ui system-e2e performance security regression'.split()
# stage, agent, display name, icon, direct guidance, conditional guidance
ROLES = [
    (1, 'business', 'Business', 'case', 'brd', 'plantuml-syntax'),
    (1, 'product', 'Product', 'box', 'prd srs frs', 'ui-ux-pro-max'),
    (2, 'system-analysis', 'System Analysis', 'scan', 'system-analysis', 'plantuml-syntax software-security'),
    (3, 'system-design', 'System Design', 'layers', 'api-design', ''),
    (3, 'backend-design', 'Backend Design', 'server', 'system-design', ''),
    (3, 'architecture', 'Architecture', 'blocks', 'languages-engine backend-layered-architecture db', ''),
    (3, 'identity-access', 'Identity & Access', 'shield', 'authentication authorization', ''),
    (3, 'middleware-engineering', 'Middleware Engineering', 'shuffle', 'cache message backend-resilience', ''),
    (3, 'diagnostics', 'Diagnostics', 'pulse', 'log-trace exception-error', ''),
    (3, 'delivery-operations', 'Delivery & Operations', 'rocket', 'deployment-release', 'software-security plantuml-syntax'),
    (3, 'quality-attributes', 'Quality Attributes', 'badge', '', 'software-security backend-resilience plantuml-syntax'),
    (3, 'frontend-design', 'Frontend Design', 'monitor', 'system-design', 'api-design'),
    (3, 'frontend-architecture', 'Frontend Architecture', 'layout', 'frontend-architecture', 'languages-engine plantuml-syntax'),
    (3, 'frontend-component-state', 'Components & State', 'component', 'frontend-component-design frontend-state-data', 'clean-code plantuml-syntax'),
    (3, 'frontend-experience', 'Frontend Experience', 'pen', 'frontend-experience', 'ui-ux-pro-max plantuml-syntax'),
    (3, 'frontend-quality-delivery', 'Quality & Delivery', 'check', '', 'frontend-performance frontend-security frontend-observability frontend-build-delivery plantuml-syntax'),
    (4, 'spec-driven-development', 'OpenSpec', 'files', 'sdd', ''),
    (4, 'openspec-planning', 'OpenSpec Planning', 'list', 'sdd', ''),
    (5, 'implementation', 'Implementation', 'code', 'clean-code', ''),
    (5, 'tdd', 'Test-Driven Development', 'cycle', 'tdd clean-code', 'unit-testing integration-testing '+CLIENT),
    (5, 'backend-implementation', 'Backend Implementation', 'server', 'clean-code', 'backend-layered-architecture api-design db authentication authorization cache message backend-resilience log-trace exception-error software-security deployment-release'),
    (5, 'frontend-implementation', 'Frontend Implementation', 'monitor', 'clean-code', CLIENT),
    (6, 'test-analysis', 'Test Analysis', 'clipboard', 'test-analysis', 'testing-strategy '+' '.join(x+'-testing' for x in TESTS)),
]
for test, icon in zip(TESTS, 'message box link files monitor route pulse shield cycle'.split(), strict=True):
    name = {'bdd':'BDD', 'ui':'UI', 'system-e2e':'System E2E'}.get(test, test.title())
    ROLES.append((6, test+'-testing', name+' Testing', icon, test+'-testing', ''))

# Compact guides for workflows governed by AGENTS.md or a reference instead
# of an inline numbered list. Keep workflow summaries separate from routing.
GUIDES = {
    'business-agent': ['Confirm the business problem, sponsor and scope.', 'Document measurable outcomes, rules, risks and acceptance in the BRD.', 'Check coverage and unresolved decisions before handing the BRD to Product.'],
    'product-agent': ['Resolve the BRD or record an explicit waiver.', 'Define product goals and journeys in the PRD. Explore UX only for unresolved product choices.', 'Translate the governing PRD into an SRS.', 'Use the SRS to specify feature flows, rules and acceptance in the FRS.', 'Check each requested stage before advancing and save the documents separately.'],
    'system-analysis-agent': ['Confirm approved requirements and current evidence.', 'Diagram the current process, problem and target behavior by feature.', 'Trace logical data, states, permissions, dependencies and exceptions.', 'Resolve gaps and apply the analysis gate before technical design.'],
    'delivery-operations-agent': ['Check whether configuration, rollout, deployment or support changes.', 'Reconcile runtime topology with architecture, identity, middleware and diagnostics.', 'Plan promotion, recovery, health checks and support ownership.', 'Return design evidence and open risks without deploying.'],
    'quality-attributes-agent': ['Read approved quality targets and prior design evidence.', 'Assess security, capacity, resilience and recovery across boundaries.', 'Return gaps to decision owners and recheck revisions.', 'Report backend readiness evidence to the branch coordinator.'],
    'openspec-planning-agent': ['Check the project, change, schema and required instructions.', 'Explore decisions, prepare proposal artifacts or review the existing change as requested.', 'Validate coverage and return evidence to the OpenSpec owner.'],
    'spec-driven-development-agent': ['Explore or propose changes from approved requirements and design.', 'Review coverage and validate the artifacts.', 'Hand off approved tasks for independent implementation.', 'Compare supplied coding and testing evidence with the change.', 'Sync or archive only when authorized.'],
    'plantuml-syntax': ['Identify the view, version and required relationships.', 'Select the relevant diagram syntax and preserve exception paths.', 'Return the source and state which rendering checks actually ran.'],
    'ui-ux-pro-max': ['Identify the product, journeys, constraints and confirmed stack.', 'Reuse accepted decisions. Search for a design system or a single unresolved concern.', 'Verify match quality before applying guidance. Label fallback advice.', 'Check layout, interaction, responsive behavior and accessibility against the intended experience.'],
}
LABELS = {'brd':'Business Requirements (BRD)', 'prd':'Product Requirements (PRD)', 'srs':'Software Requirements (SRS)', 'frs':'Functional Requirements (FRS)', 'sdd':'Spec-Driven Development', 'db':'Database Design', 'languages-engine':'Languages & Engines', 'tdd':'Test-Driven Development', 'system-e2e-testing':'System E2E Testing', 'ui-testing':'UI Testing', 'bdd-testing':'BDD Testing', 'api-design':'API Design', 'ui-ux-pro-max':'UI/UX Pro Max', 'plantuml-syntax':'PlantUML Syntax', 'log-trace':'Logging & Tracing', 'exception-error':'Exceptions & Errors'}

def clean(text):
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)
    return ' '.join(text.replace('**', '').replace(chr(96), '').split())

def steps(key, text):
    if key in GUIDES:
        return [[line, ''] for line in GUIDES[key]]
    section = re.search(r'(?ims)^## (?:mandatory )?workflow *\n(.*?)(?=^## |\Z)', text)[1]
    rows = re.findall(r'(?ms)^(?:### )?(\d+)\. (.*?)(?=^(?:### )?\d+\. |\Z)', section)
    assert rows and [int(i) for i, _ in rows] == list(range(1, len(rows)+1)), key
    result = []
    for _, block in rows:
        line = block.strip().split('\n\n')[0]
        if key == 'system-design-agent':
            head, rest = block.strip().split('\n', 1)
        elif line.startswith('**') and '**' in line[2:]:
            head, rest = line[2:].split('**', 1)
        elif '\n' in line:
            head, rest = line.split('\n', 1)
        else:
            head, _, rest = line.partition('. ')
            if len(head) > 135:
                head, rest = line, ''
        result.append([clean(head).rstrip('.:'), '\n'.join(clean(l) for l in rest.strip().splitlines())])
    return result

def manifest(path):
    text = path.read_text(encoding='utf-8-sig')
    key = path.parent.name
    assert re.search(r'^name: (.+)$', text, re.M)[1] == key
    fields = {label:clean(value) for label, value in re.findall(r'^- \*\*(.+?):\*\* (.+)$', text, re.M)}
    item = dict(id=key, description=re.search(r'^description: (.+)$', text, re.M)[1].strip('"'),
                steps=steps(key, text), guide=key in GUIDES,
                inputs=fields.get('Required inputs', fields.get('Required context')),
                extra=fields.get('Conditional inputs', fields.get('Conditional context')),
                outputs=fields.get('Outputs', fields.get('Expected result and consumer')),
                gate=fields.get('Completion', fields.get('Verification limits')))
    if key == 'ui-ux-pro-max':
        item.update(inputs='Product goals, users, visual constraints and affected journeys.',
                    extra='Confirmed stack, reference screens and an existing design system when relevant.',
                    outputs='Design recommendations, supporting evidence and unresolved choices.',
                    gate='Keep suggestions distinct from approved product decisions.')
    assert all(item[k] for k in ('inputs','outputs','gate')), key
    return item

def build():
    skills = {}
    for p in sorted((ROOT/'skills').glob('*/SKILL.md')):
        item = manifest(p)
        name = item['id'].removesuffix('-standard')
        skills[name] = dict(item, name=LABELS.get(name, name.replace('-', ' ').title()))
    agents = []
    for stage, slug, title, icon, core, optional in ROLES:
        links = [skills[s]['id'] for s in (core+' '+optional).split()]
        assert len(links) == len(set(links)), slug
        agent = manifest(ROOT/'agents'/(slug+'-agent')/'SKILL.md')
        agents.append(dict(agent, name=title, stage=stage, icon=icon, skills=links, core=len(core.split())))
    assert sorted(a['id'] for a in agents) == sorted(f.parent.name for f in (ROOT/'agents').glob('*/SKILL.md'))
    assert {link for a in agents for link in a['skills']} == {s['id'] for s in skills.values()}
    for path in sorted((ROOT/'adapters/codex/agents').glob('*.toml')):
        text = path.read_text(encoding='utf8')
        key = re.search(r'Use \$([\w-]+-agent)\b', text)[1]
        owner = next(x for x in agents if x['id'] == key)
        assert 'runtime' not in owner and f'name = "{path.stem}"' in text, path
        owner['runtime'] = path.stem
    data = json.dumps(agents+list(skills.values()), ensure_ascii=False, indent=2)
    return '// Generated by agent-atlas/build_atlas.py\nconst catalog = '+data.replace('<', r'\u003c')+';\n'


def standalone(source):
    html = (WEB/'index.html').read_text(encoding='utf8')
    css = (WEB/'atlas.css').read_text(encoding='utf8')
    html = html.replace('<link rel="stylesheet" href="atlas.css">', '<style>'+css+'</style>')
    for script, content in [('catalog.js', source), ('atlas.js', (WEB/'atlas.js').read_text(encoding='utf8'))]:
        html = html.replace(f'<script src="{script}"></script>', '<script>'+content+'</script>')
    return html

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    source = build()
    for name, content in [('catalog.js', source), ('agent-atlas.html', standalone(source))]:
        target = WEB/name
        if args.check:
            if not target.is_file() or target.read_text(encoding='utf8') != content:
                raise SystemExit(f'Stale {name}. Run python agent-atlas/build_atlas.py')
        else:
            target.write_text(content, encoding='utf8')
