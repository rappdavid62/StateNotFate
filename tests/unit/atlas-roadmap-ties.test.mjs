import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function loadRoadmapApi() {
  const context = vm.createContext({ globalThis: {} });
  context.globalThis = context;
  vm.runInContext(readFileSync(new URL('../../recovery-roadmap-data.js', import.meta.url), 'utf8'), context);
  return context.SNF_ROADMAP_DETAILS;
}

test('all 10 roadmap layers map to valid Depression Atlas domains and link bidirectionally', () => {
  const api = loadRoadmapApi();
  assert.equal(api.layers.length, 10);
  for (const layer of api.layers) {
    const domains = api.parseAtlasDomains(layer.atlas);
    assert.ok(domains.length > 0, `Layer ${layer.num} should map to at least one Atlas domain`);
    for (const d of domains) {
      assert.ok(d.href.startsWith('/depression-atlas?layer='), `Unexpected Atlas href: ${d.href}`);
    }
  }
  for (const code of ['UP', 'SL', 'IM', 'BH', 'LF', 'FB', 'DIF', 'INT']) {
    const backLinks = api.getRoadmapLayersForAtlasCode(code);
    assert.ok(backLinks.length > 0, `Atlas code ${code} should link back to at least one Roadmap layer`);
    for (const bl of backLinks) {
      assert.equal(bl.href, `/recovery-roadmap#layer-${bl.num}`);
    }
  }
});

test('getActiveLayerForFloorWins maps canonical Floor Win thresholds and invalid/empty inputs', () => {
  const api = loadRoadmapApi();
  assert.equal(api.getActiveLayerForFloorWins(0), 0);
  assert.equal(api.getActiveLayerForFloorWins(null), 0);
  assert.equal(api.getActiveLayerForFloorWins(-3), 0);
  assert.equal(api.getActiveLayerForFloorWins(1), 1);
  assert.equal(api.getActiveLayerForFloorWins(2), 1);
  assert.equal(api.getActiveLayerForFloorWins(3), 2);
  assert.equal(api.getActiveLayerForFloorWins(5), 3);
  assert.equal(api.getActiveLayerForFloorWins(8), 4);
  assert.equal(api.getActiveLayerForFloorWins(12), 5);
  assert.equal(api.getActiveLayerForFloorWins(17), 6);
  assert.equal(api.getActiveLayerForFloorWins(23), 7);
  assert.equal(api.getActiveLayerForFloorWins(29), 8);
  assert.equal(api.getActiveLayerForFloorWins(36), 9);
  assert.equal(api.getActiveLayerForFloorWins(100), 9);
});

test('getPhq9BandRecommendation returns null for empty/invalid scores and educational bands for 0-27', () => {
  const api = loadRoadmapApi();
  assert.equal(api.getPhq9BandRecommendation(null), null);
  assert.equal(api.getPhq9BandRecommendation(undefined), null);
  assert.equal(api.getPhq9BandRecommendation(''), null);
  assert.equal(api.getPhq9BandRecommendation(NaN), null);
  assert.equal(api.getPhq9BandRecommendation(28), null);

  assert.equal(api.getPhq9BandRecommendation(2).band, 'Minimal (0-4)');
  assert.equal(api.getPhq9BandRecommendation(7).band, 'Mild (5-9)');
  assert.equal(api.getPhq9BandRecommendation(12).band, 'Moderate (10-14)');
  assert.equal(api.getPhq9BandRecommendation(17).band, 'Moderately severe (15-19)');
  const severe = api.getPhq9BandRecommendation(24);
  assert.equal(severe.band, 'Severe (20-27)');
  assert.equal(severe.recommendedLayer, 1);
  assert.match(severe.note, /never diagnosis and never suicide risk/i);
});
