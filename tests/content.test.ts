import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addressLines, enquiries, headline, introduction, postalAddress, publicEmail, publicPhone, serviceArea, serviceTowns, yardHours, yardMapQuery } from '../content/business.ts';
import { fences, materials, materialStartingPrice, type Fence } from '../content/fences.ts';
import { gates, type Gate } from '../content/gates.ts';
import { projects, type Project } from '../content/projects.ts';
import { uses } from '../content/uses.ts';
import { validateHours } from '../lib/hours.ts';
import { documentHref, isContactRoute, route } from '../lib/paths.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

function required(value: string, field: string) {
  assert.ok(typeof value === 'string' && value.trim(), `${field}: required`);
}

function uniqueIds(items: readonly { id: string }[], collection: string) {
  const seen = new Set<string>();
  for (const { id } of items) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${collection} "${id}": ID must be URL-safe`);
    assert.ok(!seen.has(id), `${collection} "${id}": duplicate ID`);
    seen.add(id);
  }
}

const wholeBetween = (value: number, min: number, max: number) => Number.isInteger(value) && value >= min && value <= max;

function validateFences(items: readonly Fence[]) {
  uniqueIds(items, 'fence');
  for (const fence of items) {
    const id = `fence "${fence.id}"`;
    required(fence.name, `${id}.name`);
    required(fence.summary, `${id}.summary`);
    assert.ok(materials.some(item => item.id === fence.material), `${id}: unknown material ${fence.material}`);
    assert.ok(wholeBetween(fence.priceFromPerMetre, 40, 1000) && wholeBetween(fence.priceToPerMetre, 40, 1000) &&
      fence.priceFromPerMetre < fence.priceToPerMetre, `${id}: guide range must increase within $40–$1,000/m`);
    assert.equal(typeof fence.available, 'boolean', `${id}.available: expected true or false`);
    assert.equal(fence.poolBarrier, fence.material === 'pool', `${id}.poolBarrier: must match material`);
    assert.ok(fence.heightsMm.length && fence.heightsMm.every(height => Number.isInteger(height) && height >= (fence.poolBarrier ? 1200 : 1)),
      `${id}.heightsMm: positive whole heights required (pool minimum 1200 mm)`);
    assert.ok(fence.uses.length, `${id}.uses: add a purpose`);
    for (const use of fence.uses) assert.ok(uses.some(item => item.id === use), `${id}.uses: unknown purpose ${use}`);
    assert.ok(Number.isInteger(fence.lifespanYears) && fence.lifespanYears > 0, `${id}.lifespanYears: positive whole years required`);
    assert.ok(['low', 'medium', 'high'].includes(fence.upkeep), `${id}.upkeep: choose low, medium or high`);
    assert.ok(fence.finishes.length, `${id}.finishes: add a finish`);
    for (const finish of fence.finishes) required(finish, `${id}.finishes`);
  }
  for (const material of materials) assert.ok(items.some(item => item.id === material.displayFence && item.material === material.id),
    `${material.id} illustrated fence "${material.displayFence}": missing or assigned to the wrong material`);
}

function validateGates(items: readonly Gate[], catalogue = fences) {
  uniqueIds(items, 'gate');
  for (const gate of items) {
    const id = `gate "${gate.id}"`;
    required(gate.name, `${id}.name`);
    assert.ok(['pedestrian', 'driveway', 'pool', 'rural'].includes(gate.kind), `${id}.kind: unknown gate kind`);
    const [min, max] = gate.widthMm;
    assert.ok(gate.widthMm.length === 2 && Number.isInteger(min) && Number.isInteger(max) && min > 0 && min <= max,
      `${id}.widthMm: positive minimum and maximum widths required in order`);
    assert.ok(Number.isInteger(gate.priceFrom) && gate.priceFrom > 0, `${id}.priceFrom: positive whole AUD price required`);
    assert.equal(typeof gate.available, 'boolean', `${id}.available: expected true or false`);
    assert.equal(typeof gate.automationReady, 'boolean', `${id}.automationReady: expected true or false`);
    assert.ok(gate.pairsWith.length, `${id}.pairsWith: add a fence ID`);
    for (const fenceId of gate.pairsWith) {
      const fence = catalogue.find(item => item.id === fenceId);
      assert.ok(fence, `${id}.pairsWith: unknown fence ${fenceId}`);
      assert.ok(gate.kind !== 'pool' || fence.poolBarrier, `${id}.pairsWith: pool gate cannot pair with ${fenceId}`);
    }
  }
}

function validateProjects(items: readonly Project[], catalogue = fences, matchingGates = gates) {
  uniqueIds(items, 'project');
  for (const project of items) {
    const id = `project "${project.id}"`;
    required(project.title, `${id}.title`);
    required(project.note, `${id}.note`);
    if (project.town !== undefined) required(project.town, `${id}.town`);
    assert.ok(wholeBetween(project.year, 1900, 9999), `${id}.year: valid four-digit year required`);
    assert.ok(Number.isFinite(project.lengthM) && project.lengthM >= 1 && project.lengthM <= 2000, `${id}.lengthM: expected 1 to 2000 m`);
    assert.equal(typeof project.featured, 'boolean', `${id}.featured: expected true or false`);
    const fence = catalogue.find(item => item.id === project.fenceId);
    assert.ok(fence, `${id}.fenceId: unknown fence ${project.fenceId}`);
    assert.ok(fence.heightsMm.includes(project.heightMm), `${id}.heightMm: ${project.heightMm} mm is unavailable for ${fence.id}`);
    for (const gateId of project.gateIds) {
      const gate = matchingGates.find(item => item.id === gateId);
      assert.ok(gate, `${id}.gateIds: unknown gate ${gateId}`);
      assert.ok(gate.pairsWith.includes(fence.id), `${id}.gateIds: ${gateId} does not pair with ${fence.id}`);
    }
  }
  const featured = items.filter(item => item.featured);
  assert.equal(featured.length, 3, `projects: feature exactly three IDs (currently ${featured.map(item => item.id).join(', ') || 'none'})`);
}

test('business details and catalogue collections satisfy the owner editing contract', () => {
  required(headline, 'headline');
  required(introduction, 'introduction');
  assert.match(publicEmail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'publicEmail: valid public email required');
  if (publicPhone) assert.match(publicPhone, /^\+?[0-9(). -]{5,32}$/, 'publicPhone: valid public phone required');
  if (addressLines) {
    assert.equal(addressLines.split('\n').length, 5, 'addressLines: use five lines');
    assert.ok(postalAddress, 'addressLines: street address required');
    required(postalAddress.addressLocality, 'addressLocality');
    assert.match(postalAddress.addressCountry, /^[A-Z]{2}$/, 'addressCountry: use a two-letter country code');
    required(yardMapQuery, 'yardMapQuery');
  } else {
    assert.equal(yardMapQuery, '');
  }
  assert.equal(new Set(serviceTowns).size, serviceTowns.length, 'serviceTowns: use distinct towns');
  for (const town of serviceTowns) required(town, 'serviceTowns');
  required(enquiries.introduction, 'enquiries.introduction');
  assert.ok(enquiries.usefulToInclude.length, 'enquiries.usefulToInclude: add message guidance');
  for (const tip of enquiries.usefulToInclude) required(tip, 'enquiries.usefulToInclude');
  if (yardHours.length) validateHours(yardHours);
  uniqueIds(uses, 'purpose');
  for (const { id, label, question } of uses) {
    required(label, `purpose "${id}".label`);
    required(question, `purpose "${id}".question`);
  }
  validateFences(fences);
  validateGates(gates);
  validateProjects(projects);
});

const timberFixture: Fence = {
  id: 'sample-timber', material: 'timber', name: 'Sample timber', summary: 'A side boundary fence.',
  heightsMm: [1800], priceFromPerMetre: 165, priceToPerMetre: 210, uses: ['privacy'],
  lifespanYears: 25, upkeep: 'medium', finishes: ['Natural'], available: true, poolBarrier: false,
};
const poolFixture: Fence = {
  ...timberFixture, id: 'sample-pool', material: 'pool',
  heightsMm: [1200], uses: ['pool'], poolBarrier: true,
};
const gateFixture: Gate = {
  id: 'sample-pool-gate', name: 'Sample pool gate', kind: 'pool', widthMm: [900, 1000],
  priceFrom: 780, pairsWith: [poolFixture.id], available: true, automationReady: false,
};
const projectFixture: Project = {
  id: 'sample-boundary', title: 'Sample boundary', year: 2026,
  fenceId: timberFixture.id, gateIds: [], lengthM: 46, heightMm: 1800, featured: true,
  note: 'A capped paling run.',
};

test('fence, gate and project validation reports the affected ID', () => {
  const catalogue = [timberFixture, poolFixture];
  const validateGate = (item: Gate) => validateGates([item], catalogue);
  const validateProject = (item: Project) => validateProjects([item], catalogue, [gateFixture]);
  assert.throws(() => validateFences([timberFixture, timberFixture]), /sample-timber.*duplicate/);
  assert.throws(() => validateGates([gateFixture, gateFixture], catalogue), /sample-pool-gate.*duplicate/);
  assert.throws(() => validateProjects([projectFixture, projectFixture], catalogue), /sample-boundary.*duplicate/);
  assert.throws(() => validateFences([{ ...timberFixture, id: 'Bad ID' }]), /Bad ID.*URL-safe/);
  assert.throws(() => validateGate({ ...gateFixture, id: 'Bad Gate' }), /Bad Gate.*URL-safe/);
  assert.throws(() => validateProject({ ...projectFixture, id: 'Bad Project' }), /Bad Project.*URL-safe/);
  assert.throws(() => validateFences([{ ...timberFixture, priceFromPerMetre: 39 }]), /sample-timber.*guide range/);
  assert.throws(() => validateFences([{ ...timberFixture, priceToPerMetre: 1001 }]), /sample-timber.*guide range/);
  assert.throws(() => validateFences([{ ...timberFixture, priceToPerMetre: timberFixture.priceFromPerMetre }]), /sample-timber.*guide range/);
  assert.throws(() => validateFences([{ ...timberFixture, uses: ['made-up' as never] }]), /sample-timber.*unknown purpose/);
  assert.throws(() => validateFences([{ ...timberFixture, poolBarrier: true }]), /sample-timber.*poolBarrier/);
  assert.throws(() => validateFences([{ ...poolFixture, heightsMm: [1199] }]), /sample-pool.*1200 mm/);
  assert.throws(() => validateGate({ ...gateFixture, pairsWith: ['missing'] }), /sample-pool-gate.*unknown fence/);
  assert.throws(() => validateGate({ ...gateFixture, pairsWith: [timberFixture.id] }), /sample-pool-gate.*cannot pair/);
  assert.throws(() => validateProject({ ...projectFixture, town: ' ' }), /sample-boundary.*town/);
  assert.throws(() => validateProject({ ...projectFixture, heightMm: 1111 }), /sample-boundary.*1111 mm/);
  assert.throws(() => validateProject({ ...projectFixture, fenceId: 'missing' }), /sample-boundary.*unknown fence/);
  assert.throws(() => validateProject({ ...projectFixture, gateIds: ['missing'] }), /sample-boundary.*unknown gate/);
  assert.throws(() => validateProject(projectFixture), /exactly three.*sample-boundary/);
});

test('material starting prices react to price changes and ignore unavailable items', () => {
  const available = { ...timberFixture, priceFromPerMetre: 175 };
  const unavailable = { ...timberFixture, id: 'unavailable', priceFromPerMetre: 85, available: false };
  assert.equal(materialStartingPrice('timber', [timberFixture]), 165);
  assert.equal(materialStartingPrice('timber', [unavailable]), undefined);
  assert.equal(materialStartingPrice('timber', [unavailable, available, poolFixture]), 175);
});

test('schema tracks the catalogue, schedule and towns, and inline JSON-LD escapes closing script content', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'HomeAndConstructionBusiness');
  assert.deepEqual(data.areaServed, serviceArea ? serviceTowns.length ? serviceTowns.map(name => ({ '@type': 'City', name })) : serviceArea : undefined);
  assert.equal(data.openingHoursSpecification?.length ?? 0, yardHours.filter(day => day.opens).length);
  assert.equal(data.telephone, publicPhone || undefined);
  assert.deepEqual(data.address, postalAddress ? { '@type': 'PostalAddress', ...postalAddress } : undefined);
  assert.deepEqual(data.makesOffer.map(offer => offer.priceSpecification.minPrice), fences.map(fence => fence.priceFromPerMetre));

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('query and fragment survive trailing slash normalization', () => {
  assert.equal(route('/fences?use=pool#pool'), '/fences/?use=pool#pool');
  assert.ok(documentHref('/fences?use=stock').endsWith('/fences/?use=stock'));
  assert.equal(isContactRoute('/contact?source=hero#form'), true);
});
