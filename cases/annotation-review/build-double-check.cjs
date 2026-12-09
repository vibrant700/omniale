// Run with Node to rebuild the cross-check page data from the published first review.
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
const finished = u => u.fields.every(f => {
  const r = records.get(u.id)?.fields.find(r => r.id === f.id);
  return r && ['pass','revise','unsure'].includes(r.status) && JSON.stringify(r.original) === JSON.stringify(f.value);
});
const tasks = data.tasks.map(task => {
  const units = task.units.filter(finished);
  return {slug:task.slug, name:task.name, clock:task.clock, units};
});
const ids = new Set(tasks.flatMap(task => task.units.map(unit => unit.id)));
const snapshot = {version:data.version, tasks, reviewed:review.units.filter(r => ids.has(r.id))};
// The final export already incorporated these corrected action ranges in "original".
// Before values come from vibrant700/omniale-annotation-review@54512de:data.js.
// The Q10 marks transcribe the two distinct instants in the reviewer's free-text correction.
const reviewContext = {
  'coach-review-xuanran': {action:{before:[640,655]}},
  'coach-review-yinuo': {action:{before:[819,828]}},
  'coach-review-zhongyi': {action:{before:[355,367]}},
  'coach-review-dashuai': {action:{before:[808,816]}},
  'mid-duel-changsheng-freeze': {action:{before:[504,517]}},
  'mid-duel-xiangyu-entry': {'speech-end':{before:702.3}, action:{before:[699,710]}},
  'assembly-manual-Q10-source-gap': {'M08-05-review':{marks:[
    {label:'第一只托盘',time:749.420}, {label:'第二只托盘',time:755.690}
  ]}}
};
snapshot.reviewContext = Object.fromEntries(Object.entries(reviewContext).filter(([id]) => ids.has(id)));
writeFileSync(path.join(site,'double-check-sample.js'), 'window.CROSSCHECK_SAMPLE = ' + JSON.stringify(snapshot,null,2) + ';\n');
