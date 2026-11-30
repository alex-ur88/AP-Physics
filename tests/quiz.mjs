// State/interaction unit tests using a small DOM adapter, not a browser QA claim.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.dataset={};this.style={};this.attributes={};this.hidden=false;this.disabled=false;this.textContent='';this.className='';this.classList={toggle:()=>{}};}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);}
 setAttribute(k,v){this.attributes[k]=v;}
 getAttribute(k){return this.attributes[k];}
 removeAttribute(k){delete this.attributes[k];}
 focus(){this.focused=true;}
 scrollIntoView(){}
 showModal(){this.open=true;}
 close(){this.open=false;}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);}
 matches(selector){return selector.split(',').some(s=>{
   s=s.trim();
   if(s.startsWith('.'))return this.className.split(' ').includes(s.slice(1));
   const m=s.match(/^\[data-([a-z-]+)\]$/);
   if(m)return Object.hasOwn(this.dataset,m[1].replace(/-([a-z])/g,(_,c)=>c.toUpperCase()));
   return this.tagName===s;
 });}
 closest(s){return this.matches(s)?this:this.parent?.closest(s)||null;}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
 querySelectorAll(s){return this.children.flatMap(n=>[...(n.matches(s)?[n]:[]),...n.querySelectorAll(s)]);}
}
function setup(n,stored=null,storageDisabled=false){
 const html=fs.readFileSync(path.join(root,'dist/unit-'+n+'.html'),'utf8');
 const ids=[...html.matchAll(/data-complete-topic="([^"]+)"/g)].map(m=>m[1]);
 const doc=new Element('document'),events={};
 const add=(key,tag='div')=>{const node=new Element(tag);node.dataset[key]='';doc.append(node);return node;};
 for(const name of ['progressCount','quizMode','questionNumber','questionTotal','exitQuiz','quizQuestion','previousQuestion','nextQuestion','summaryScore','summaryTotal','summaryMessage','topicBreakdown','retryMissed','newPractice','resetProgress','cancelReset','confirmReset'])add(name);
 for(const name of ['progressBar','quizProgress'])add(name).append(new Element('span'));
 add('bestScore').append(new Element('strong'));
 const launcher=add('practiceLauncher');
 for(const mode of ['full','diagnostic']){const button=new Element('button');button.dataset.startQuiz=mode;launcher.append(button);}
 add('quizShell').hidden=true;add('quizSummary').hidden=true;add('resetDialog','dialog');
 ids.forEach(id=>{const b=add('completeTopic','button');b.dataset.completeTopic=id;const card=add('topicCard','a');card.dataset.topicCard=id;const label=new Element('span');label.className='topic-status';card.append(label);});
 doc.createElement=tag=>new Element(tag);doc.createElementNS=(_,tag)=>new Element(tag);doc.addEventListener=(name,fn)=>events[name]=fn;
 // Existing app uses a descendant selector for the score; support that shape explicitly.
 const query=doc.querySelector.bind(doc);
 doc.querySelector=s=>s==='[data-best-score] strong'?query('[data-best-score]').querySelector('strong'):query(s);
 const data=new Map(stored===null?[]:[['vectorlab-unit'+n+'-v1',stored]]);
 const storage={getItem:k=>{if(storageDisabled)throw Error('blocked');return data.get(k)||null;},setItem:(k,v)=>{if(storageDisabled)throw Error('quota');data.set(k,v);},removeItem:k=>{if(storageDisabled)throw Error('blocked');data.delete(k);}};
 const window={matchMedia:()=>({matches:true})};
 const context=vm.createContext({window,document:doc,localStorage:storage,console});
 vm.runInContext(fs.readFileSync(path.join(root,'dist',n===1?'questions.js':'unit-'+n+'-questions.js'),'utf8'),context);
 vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),context);
 const run=code=>vm.runInContext(code,context);
 const click=s=>events.click({target:doc.querySelector(s)});
 return {run,doc,data,ids,events,click,bank:window.VECTORLAB_QUESTIONS};
}
for(let n=1;n<=8;n++){
 const h=setup(n);
 assert.equal(h.run('UNIT'),n);
 h.click('[data-complete-topic]');
 assert.equal(h.doc.querySelector('[data-progress-count]').textContent,'1');
 assert.ok(h.data.has('vectorlab-unit'+n+'-v1'));
 h.run('startQuiz("diagnostic")');assert.equal(h.run('quizSession.ids.length'),10);
 h.run('quizSession.index=3; renderQuestion(); exitQuiz(); startQuiz("diagnostic");');assert.equal(h.run('quizSession.index'),3);
 h.run('startQuiz("full")');assert.equal(h.run('quizSession.ids.length'),25);
 assert.equal(h.doc.querySelector('[data-next-question]').disabled,true);
 // Exercise radio selection and grading through actual registered event handlers.
 const first=h.bank[0],radio=h.doc.querySelectorAll('[data-quiz-choice]').find(e=>e.value===first.correct);
 h.events.change({target:radio});h.click('[data-check-answer]');
 assert.equal(h.run('state.quizAnswers[quizSession.ids[0]].correct'),true);
 assert.equal(h.doc.querySelector('[data-next-question]').disabled,false);
 // Finish the collection with one missed response and inspect feedback/retry selection.
 h.run('quizSession.ids.forEach((id,i)=>{const q=questionById(id);state.quizAnswers[id]={selected:i===0?q.options.find(o=>o.id!==q.correct).id:q.correct,checked:true,correct:i!==0,attempts:1};});showQuizSummary();');
 assert.equal(h.doc.querySelector('[data-summary-score]').textContent,'24');
 assert.equal(h.run('state.bestFullScore'),24);
 assert.equal(h.doc.querySelector('[data-retry-missed]').dataset.missedIds,first.id);
 h.click('[data-retry-missed]');assert.equal(h.run('quizSession.ids.length'),1);
 h.click('[data-reset-progress]');assert.equal(h.doc.querySelector('[data-reset-dialog]').open,true);
 h.click('[data-cancel-reset]');assert.equal(h.run('state.bestFullScore'),24);
 h.data.set('vectorlab-unit99-v1','unchanged');
 h.click('[data-confirm-reset]');assert.equal(h.run('state.bestFullScore'),null);assert.equal(h.data.get('vectorlab-unit99-v1'),'unchanged');
 assert.equal(h.doc.querySelector('[data-progress-count]').textContent,'0');
}
const bad=setup(2,'{"completedTopics":["2.1","2.1","7.9"],"bestFullScore":999,"activeQuiz":{}}');
assert.equal(bad.run('state.completedTopics.length'),1);assert.equal(bad.run('state.bestFullScore'),null);
const broken=setup(3,'{');assert.equal(broken.run('state.completedTopics.length'),0);
const blocked=setup(8,null,true);blocked.click('[data-complete-topic]');assert.equal(blocked.doc.querySelector('[data-progress-count]').textContent,'1');blocked.run('startQuiz("full")');
const clamp=setup(6);clamp.run('startQuiz("full");state.activeQuiz.index=Infinity;exitQuiz();startQuiz("full");');assert.equal(clamp.run('quizSession.index'),24);
console.log('Quiz/state checks passed for all 8 units: grading, diagnostic/full/retry, resume, reset isolation, corrupt/unavailable storage and progress.');
