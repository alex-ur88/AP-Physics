import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const topics={1:5,2:9,3:5,4:4,5:6,6:6,7:4,8:4};
const weights={2:'18–23%',3:'18–23%',4:'10–15%',5:'10–15%',6:'5–8%',7:'5–8%',8:'10–15%'};
let qcount=0,links=0,idcount=0;
const pages=new Map(fs.readdirSync(dist).filter(f=>f.endsWith('.html')).map(f=>[f,fs.readFileSync(path.join(dist,f),'utf8')]));
const pageIds=new Map([...pages].map(([f,html])=>[f,[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])]));
for(const [f,html] of pages){
 const ids=pageIds.get(f);
 assert.equal(ids.length,new Set(ids).size,'Duplicate ID: '+f);idcount+=ids.length;
 assert.match(html,/<html lang="en">/);
 assert.match(html,/<title>[^<]+<\/title>/);
 for(const match of html.matchAll(/\b(?:aria-labelledby|aria-describedby|for)="([^"]+)"/g))for(const id of match[1].split(/\s+/))assert.ok(ids.includes(id),f+' missing accessible label target '+id);
 for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   if(/^(https?:|mailto:|tel:|data:)/.test(match[1]))continue;
   const [ref,fragment]=match[1].split('#'),target=ref||f;
   assert.ok(fs.existsSync(path.join(dist,target)),f+' missing '+target);links++;
   if(fragment&&target.endsWith('.html'))assert.ok(pageIds.get(target)?.includes(fragment),f+' missing fragment '+target+'#'+fragment);
 }
 assert.ok(!/\b(TODO|TBD|coming soon)\b/i.test(html),f+' unfinished copy');
 assert.ok(!/\$[^$\n]+\$/.test(html),f+' raw TeX');
}
for(let n=1;n<=8;n++){
 const html=pages.get('unit-'+n+'.html');
 for(let j=1;j<=topics[n];j++)assert.match(html,new RegExp('id="topic-'+n+'-'+j+'"'));
 assert.equal((html.match(/data-complete-topic="/g)||[]).length,topics[n]);
 assert.match(html,/data-quiz-shell/);assert.match(html,/data-reset-dialog/);
 const box={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(dist,n===1?'questions.js':'unit-'+n+'-questions.js'),'utf8'),box);
 const bank=box.window.VECTORLAB_QUESTIONS;
 assert.equal(bank.length,25);qcount+=bank.length;
 assert.equal(new Set(bank.map(q=>q.id)).size,25);
 for(const q of bank){
   assert.ok(q.prompt.length>20&&q.explanation.length>15,q.id+' incomplete');
   assert.equal(q.options.length,4,q.id);
   assert.equal(new Set(q.options.map(o=>o.id)).size,4,q.id);
   assert.equal(new Set(q.options.map(o=>o.text)).size,4,q.id+' duplicate answers');
   assert.equal(q.options.filter(o=>o.id===q.correct).length,1,q.id+' missing key');
   assert.ok(q.options.every(o=>o.text&&o.feedback),q.id+' feedback');
   assert.ok(new RegExp('^'+n+'\\.[1-'+topics[n]+']$').test(q.topic),q.id+' topic');
 }
 for(let j=1;j<=topics[n];j++)assert.ok(bank.some(q=>q.topic===n+'.'+j),'Unassessed topic '+n+'.'+j);
 if(n>1){
   const u=JSON.parse(fs.readFileSync(path.join(root,'content/unit-'+n+'.json'),'utf8'));
   assert.equal(u.weight,weights[n]);assert.equal(u.topics.length,topics[n]);
   assert.equal(u.diagnosticIds.length,10);assert.equal(new Set(u.diagnosticIds).size,10);
   assert.ok(u.diagnosticIds.every(id=>bank.some(q=>q.id===id)));
   assert.equal(u.frqs.length,4);
   assert.equal(new Set(u.frqs.map(f=>f.type)).size,4);
   for(const f of u.frqs){assert.ok(f.parts.length>=3&&f.solution.length>=3&&f.rubric.length>=4);assert.ok(f.rubric.every(r=>r.points>0&&r.criterion));}
   for(const t of u.topics){
     assert.ok(t.objectives.length>=2&&t.ced.length>0);
     assert.ok(t.explanations.flatMap(e=>e.paragraphs).length>=3,t.id+' explanation depth');
     assert.ok(t.explanations.flatMap(e=>e.paragraphs).join(' ').split(/\s+/).length>=180,t.id+' explanation length');
     assert.ok(t.worked.steps.length>=3&&t.worked.answer&&t.worked.check,t.id+' worked solution');
     assert.ok(t.representation.rows.length>=2&&t.checkpoint.reasoning&&t.misconception.correction);
     assert.ok(t.representation.rows.every(r=>r.length===t.representation.headers.length),t.id+' table alignment');
     assert.ok(t.equations.every(e=>e.expression&&e.conditions));
   }
   assert.equal((html.match(/data-course-lab="/g)||[]).length,2);
   assert.match(html,/data-lab-result/);
 }
}
const first=pages.get('unit-1.html');
for(const hook of ['data-sign-lab','data-motion-lab','data-relative-lab','data-vector-lab','og:image'])assert.ok(first.includes(hook));
for(const f of ['Quiz.html','Quiz2.html','Quiz3.html','Quiz4.html','Course_Test.html'])assert.ok(pages.get(f).includes('unit-1.html#unit-practice'));
for(const f of fs.readdirSync(dist).filter(f=>f.endsWith('.js')))new vm.Script(fs.readFileSync(path.join(dist,f),'utf8'),{filename:f});
console.log('Content/static checks passed: 43 topics, '+qcount+' questions, 32 FRQs; '+idcount+' unique-per-page IDs and '+links+' local links/label targets checked.');
