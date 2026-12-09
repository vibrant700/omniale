// Run with Node to rebuild the same stratified sample from the published first review.
const {createHash} = require('node:crypto');
const {writeFileSync} = require('node:fs');
const path = require('node:path');
const site = path.resolve(__dirname, '../../docs/annotation-review');
global.window = {};
require(path.join(site, 'data.js'));
require(path.join(site, 'review-results.js'));
const data = window.REVIEW_DATA;
const review = window.PUBLISHED_REVIEW;
if (data.version !== review.version) throw new Error('Source versions do not match');
const records = new Map(review.units.map(row => [row.id,row]));
const samplePercent = 50;
const rank = u => createHash('sha256').update('OmniALE-20261209-v1/' + u.id).digest('hex');
const finished = u => u.fields.every(f => {
  const r = records.get(u.id)?.fields.find(r => r.id === f.id);
  return r && ['pass','revise','unsure'].includes(r.status) && JSON.stringify(r.original) === JSON.stringify(f.value);
});
const strata = [];
const eligibleTasks = data.tasks.map(t => {
  const eligible = t.units.filter(finished);
  const groups = new Map();
  for (const u of eligible) {
    const key = u.group || t.slug;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(u);
  }
  for (const group of groups.values()) {
    const quota = group.length * samplePercent / 100;
    strata.push({group, count:Math.floor(quota), remainder:quota % 1});
  }
  return {slug:t.slug, name:t.name, clock:t.clock, total:eligible.length, units:eligible};
});
const total = eligibleTasks.reduce((sum,t) => sum + t.total, 0);
const target = Math.round(total * samplePercent / 100);
const remaining = target - strata.reduce((sum,s) => sum + s.count, 0);
// Allocate rounding remainders in task order when tied. Keep the existing ID ranking.
for (const stratum of [...strata].sort((a,b) => b.remainder - a.remainder).slice(0,remaining)) {
  stratum.count++;
}
const ids = new Set(strata.flatMap(({group,count}) =>
  group.sort((a,b) => rank(a).localeCompare(rank(b))).slice(0,count).map(u => u.id)));
const tasks = eligibleTasks.map(t => ({...t, units:t.units.filter(u => ids.has(u.id))}));
const snapshot = {version:data.version, samplePercent, tasks, reviewed:review.units.filter(r => ids.has(r.id))};
// The final export already incorporated these corrected action ranges in "original".
// Before values come from vibrant700/omniale-annotation-review@54512de:data.js.
// The Q10 marks transcribe the two distinct instants in the reviewer's free-text correction.
const reviewContext = {
  'coach-review-yinuo': {action:{before:[819,828]}},
  'coach-review-zhongyi': {action:{before:[355,367]}},
  'coach-review-dashuai': {action:{before:[808,816]}},
  'mid-duel-changsheng-freeze': {action:{before:[504,517]}},
  'assembly-manual-Q10-source-gap': {'M08-05-review':{marks:[
    {label:'第一只托盘',time:749.420}, {label:'第二只托盘',time:755.690}
  ]}}
};
snapshot.reviewContext = Object.fromEntries(Object.entries(reviewContext).filter(([id]) => ids.has(id)));
writeFileSync(path.join(site,'double-check-sample.js'), 'window.CROSSCHECK_SAMPLE = ' + JSON.stringify(snapshot,null,2) + ';\n');
