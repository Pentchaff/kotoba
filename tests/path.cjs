// Run from repository root with node tests/path.cjs. No dependencies.
const fs = require("node:fs");
const vm = require("node:vm");
const elements = {};
const context = vm.createContext({
  navigator: {}, assert: require("node:assert/strict"), console, localStorage: {kotoba:JSON.stringify({
    path:{done:{"13.0-0":1},sec:13},
    readings:{"人:ひと":{n:3,due:1,turn:0}},
  })},
  window: { addEventListener() {}, scrollTo() {} },
  document: {
    querySelectorAll(){return [];},createElement(){return {dataset:{}};},
    addEventListener() {}, querySelector() { return null; },
    body: {classList:{add(){},remove(){}}},
    getElementById(id) {
      if (id === "say") return null;
      return elements[id] ??= {style:{},scrollIntoView(){},append(){},querySelector(){return {focus(){}};}};
    },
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
  // New sections must not change the keys used in prior saves.
  assert.equal(sections[13].title, "Small talk intelligent");
  assert.equal(sections[3].title, "Keigo approfondi");
  assert.equal(P.done["13.0-0"],1);
  assert(did(sections[13].units[0],0));
  assert.equal(rec(0,0).n,3);
  assert.equal(ids.filter(id => id.startsWith("g")).length, grammar.length);
  grammar.forEach((g,i) => {
    assert(ids.includes("g"+i));
    assert(sentences[g[3]]);
  });
  openKeigo();
  assert.equal(P.sec,14);
  assert.equal(keigoActions.units.length,12);
  G.sound = false;
  for (const u of keigoActions.units) {
    assert.equal(u.lessons.length,3);
    for (const [step, family] of u.lessons.entries()) {
      assert.equal(family.length,5);
      assert.equal(new Set(family.map(id => grammar[+id.slice(1)][0])).size,5);
      lesson(u.key,step);
      for (const id of family) {
        assert(L.q.some(q=>q.id===id && q.t==="intro"));
        assert(L.q.some(q=>q.id===id && q.t==="fj"));
        const options = [item(id), ...decoys(item(id))];
        assert.equal(new Set(options.map(o=>o.jp)).size,4);
        assert.equal(new Set(options.map(o=>o.fr)).size,4);
        assert(options.every(o=>family.includes(o.id)));
      }
    }
    unitTest(u.key);
    assert.equal(L.q.length,15);
  }
  leave();
  const readings = readingUnits.flat();
  assert.equal(new Set(readings.map(([i,j]) => keyR(i,j))).size,readings.length);
  assert.equal(new Set(readings.map(([i]) => i)).size,kanjis.length);
  for (const [i,j] of readings) {
    assert(essential(i,j));
    assert(kanjis[i][6][j][2].length);
  }
  readingHome(0);
  assert($("app").innerHTML.includes("startReadingUnit(0,0)"));
  startReadingUnit(0,0);
  assert.equal(kunits.length,4);
  assert.equal(readingReturn,0);
  kCheck(null);
  assert.equal(rec(0,0).n,0);
  assert(rec(0,0).due > Date.now());
  rec(0,0).due = Date.now()-1;
  assert.deepEqual(pendingReadings(readingPath)[0],[0,0]);
  reviewReadings(0);
  kCheck(kanjis[0][6][0][2][rec(0,0).turn % kanjis[0][6][0][2].length][1]);
  assert.equal(rec(0,0).n,1);
  assert(!dueR(0,0));
  assert(lessonReadings(sections[0].units[0].ids).length);
  console.log(grammar.length+" keigo, "+kanjis.length+" kanjis, "+readings.length+" priority readings.");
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
  // Placement and exams should never mark units complete or award XP.
  const prior = JSON.stringify(P.done), xpBefore = G.xp;
  assert.equal(assessments.length,5);
  for (const [index,[title,brief,rows]] of assessments.entries()) {
    startAssessment(index);
    assert($("app").innerHTML.includes(title));
    for (const [j,[word,,phrase]] of rows.entries()) {
      const id = assessmentId(word);
      assert(id && item(id).jp===word);
      if (!index) assert.equal(domainOf(id),j%4);
      else assert(phrase.includes("___") && examNotes[index][j].every(Boolean));
      $("production").value = "  "+word+"。";
      assessAnswer(index>0 && j===0);
    }
    assert.equal(attempt,null);
    assert.equal(coach.results[index].total,index===0?12:4);
    if (index) assert($("app").innerHTML.includes("Examen validé"));
  }
  assert.deepEqual(coach.results[0].scores,[3,3,3,3]);
  assert.equal(JSON.stringify(P.done),prior);
  assert.equal(G.xp,xpBefore);
  assert.equal(JSON.parse(localStorage.kotoba).coach.results[1].total,4);
  assert(accepts(item(assessmentId("議事録")),"ギジロク"));
  assert(!accepts(item(assessmentId("議事録")),"議事"));
  assert(!accepts(item(assessmentId("議事録")),"。"));
  const target=assessmentId("議事録");
  assert.equal(exerciseFor(target),"write");
  assert.equal(mastery(target),2);
  const first=coach.recall[target].first;
  memo(target).level=3;
  memo(target).next=first+10*86400000;
  recallResult(target,true,first+6*86400000);
  assert.equal(mastery(target,first+6*86400000),2);
  recallResult(target,true,first+7*86400000);
  assert.equal(mastery(target,first+7*86400000),3);
  assert.equal(mastery(target,first+11*86400000),2);
  grade(target,false,false);
  assert.equal(exerciseFor(target),"jf");
  assert.equal(mastery(target),1);
  studyErrors(1);
  assert.deepEqual(L.ids,[assessmentId("市場規模")]);
  assert(L.q.at(-1).assisted);
  leave();
  coachHome();
  assert($("app").innerHTML.includes("12/12"));
  stats();
  assert($("app").innerHTML.includes("Durables"));
  // Simulate the actual write, judge, correction and finish flow.
  speak = () => {};
  function startWrite(id) {
    begin({kind:"review",ids:[id],q:[{t:"write",id}],title:"Test"});
    assert($("app").innerHTML.includes("submitProduction(false)"));
  }
  startWrite(target);
  $("production").value="ぎじろく";
  submitProduction(false);
  assert.equal(L.right,1);
  advance(true);
  assert.equal(mastery(target),1); // early retry after a miss
  leave();
  startWrite(target);
  submitProduction(true);
  advance(false);
  assert.equal(L.q[0].t,"jf");
  assert(!coach.recall[target]);
  leave();
  startAssessment(1);
  for (let i=0;i<5;i++) assessAnswer(true);
  assert($("app").innerHTML.includes("À reprendre"));
  startAssessment(0);
  diagnostic.forEach(([word],i)=>{
    $("production").value=word;
    assessAnswer(i%4===1);
  });
  assert($("app").innerHTML.includes("recommendedSection(1)"));
  recommendedSection(1);
  assert.equal(sections[P.sec].title,"Télécoms");
  console.log("Placement, 4 exams, writing, retry and spaced recall checked.");
`,context);
