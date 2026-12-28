// Run from repository root with node tests/path.cjs. No dependencies.
const fs = require("node:fs");
const vm = require("node:vm");
const elements = {};
const context = vm.createContext({
  assert: require("node:assert/strict"), console, localStorage: {},
  window: { addEventListener() {}, scrollTo() {} },
  document: {
    addEventListener() {}, querySelector() { return null; },
    getElementById(id) { return elements[id] ??= {}; },
  },
});
for (const [, file] of fs.readFileSync("index.html","utf8").matchAll(/<script src="([^"]+)"/g))
  vm.runInContext(fs.readFileSync(file,"utf8"), context, { filename: file });
vm.runInContext(`
  const ids = sections.flatMap(s => s.units.flatMap(u => u.lessons.flat()));
  assert.equal(new Set(ids).size, ids.length, "Duplicate lesson entry");
  assert.equal(wordAt.size, data.length, "Duplicate Japanese word");
  for (const {i,a} of data) assert(ids.includes("w"+i), "Missing: "+a[0]);
  for (const word of planned) assert(wordAt.has(word), "Unknown: "+word);
  talkPath();
  assert.equal(sections[P.sec].units.flatMap(u=>u.ids).length,talks.length*4);
  assert.equal(new Set(talks.map(t=>t.title)).size,talks.length);
  talkMenu("all");
  for (const t of talks) assert($("app").innerHTML.includes(t.title));
  G.sound = false;
  talks.forEach((t,i) => {
    const unit = sections[P.sec].units[Math.floor(i/3)];
    assert.deepEqual(unit.lessons[i%3], t.lines.map(l => wordAt.get(l[0])));
    assert.equal(t.lines.length,4);
    L = {kind:"lesson", key:unit.key, step:i%3, ids:unit.lessons[i%3],
      miss:new Set(), best:4, asked:12, right:12, start:Date.now()};
    finish();
    assert(screens.at(-1).includes("talkScene("+i+")"));
    t.lines.forEach(([word,reading,meaning,line,kana,fr],j) => {
      assert(line.includes(word) && reading && meaning && kana && fr);
      assert(kana.includes(reading) && !/[一-龯ァ-ヶ]/.test(kana),line);
      assert.equal(item(wordAt.get(word)).ex,line);
      talkScene(i,j);
      assert($("app").innerHTML.includes(line));
    });
    rateTalk(i,i ? "ok" : "retry");
  });
  talkMenu("retry");
  assert($("app").innerHTML.includes(talks[0].title));
  assert(!$("app").innerHTML.includes(talks[1].title));
  talkMenu("new");
  assert(!$("app").innerHTML.includes("talkScene("));
  assert.equal(talkCount(),talks.length-1);
  assert.equal(JSON.parse(localStorage.kotoba).talks[talks[0].title],"retry");
  console.log(data.length+" unique words covered, "+talks.length+" conversations checked.");
`,context);
