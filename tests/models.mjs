import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),M=require('../models.js'),D=require('../lab-definitions.js'),R=require('../lab-render.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' ≠ '+b);
const v=r=>Object.values(r.values);
let runs=0;
for(const list of Object.values(D))for(const lab of list){
 const inputs=Object.fromEntries(lab.controls.map(c=>[c.name,c.value]));
 const states=[inputs,...lab.controls.flatMap(c=>(c.options?c.options.map(o=>o[0]):[c.min,c.max]).map(x=>({...inputs,[c.name]:x})))];
 for(const input of states){
   const result=M[lab.key](input);runs++;
   assert.ok(Object.values(result.values).every(x=>typeof x!=='number'||Number.isFinite(x)),lab.key+' invalid readout');
   assert.ok(result.points.flat().every(Number.isFinite),lab.key+' invalid graph');
   assert.ok(!/NaN|Infinity|undefined/.test(R.output(result,'test-'+lab.key)),lab.key+' invalid rendered result');
 }
}
const st=v(M.friction({m:2,F:9.8,mus:.5,muk:.2}));close(st[3],0);close(st[2],9.8);
const sl=v(M.friction({m:2,F:10,mus:.5,muk:.2}));close(sl[3],(10-3.92)/2);
close(v(M.circular({m:2,v:10,r:5}))[0]/v(M.circular({m:2,v:5,r:5}))[0],4);
assert.equal(M.work({m:2,u:2,F:-4,d:2}).values['Final speed if reachable (m/s)'],'Not reachable');
assert.equal(M.work({m:2,u:0,F:0,d:2}).values['Final speed if reachable (m/s)'],'Not reachable');
close(v(M.work({m:2,u:2,F:-4,d:1}))[2],0);
for(const loss of [0,.2,.5,1]){const a=v(M.energy({m:3,h:4,loss}));close(a[1]+a[2],a[0]);}
const pulse=v(M.impulse({F:10,t:2,m:2,u:-3}));close(pulse[0],10);close(pulse[2],2);
for(const type of [0,1])for(let m1=1;m1<=5;m1++)for(let m2=1;m2<=5;m2++)for(const u1 of [-5,0,4])for(const u2 of [-2,0,5]){
 const a=v(M.collision({m1,m2,u1,u2,type}));close(a[2],a[3]);
 if(type===1)close(a[4],a[5]);else{close(a[0],a[1]);assert.ok(a[5]<=a[4]+1e-9);}
}
close(v(M.torque({r:2,F:3,theta:0,I:2}))[0],0);close(v(M.torque({r:2,F:3,theta:90,I:2}))[0],6);
close(v(M.inertia({m:2,r:1,tau:4}))[0]/v(M.inertia({m:2,r:.5,tau:4}))[0],4);
for(const beta of [.4,.5,1]){const a=v(M.rolling({h:2,beta,m:3,r:.2}));close(a[2]+a[3],a[4]);close(a[0],a[1]*.2);}
const angular=v(M.angular({Ii:4,wi:3,If:2}));close(angular[1],6);close(angular[3],2*angular[2]);
close(M.angular({Ii:4,wi:3,If:5}).points.at(-1)[0],5);
assert.ok(M.period({m:1,k:20,L:1,gfield:9.8}).points.every(([length])=>length>0));
for(let phase=0;phase<=360;phase+=15){const a=v(M.shm({m:1,k:20,A:.2,phase}));close(a[3]+a[4],.4);close(a[2],-20*a[0]);}
const p1=v(M.period({m:1,k:20,L:1,gfield:10})),p2=v(M.period({m:1,k:20,L:4,gfield:10}));close(p2[1],2*p1[1]);
const b1=v(M.buoyancy({rho:1000,V:.004,m:3,depth:1})),b2=v(M.buoyancy({rho:1000,V:.004,m:3,depth:2}));close(b1[1],b2[1]);close(b2[0],2*b1[0]);close(b1[4],.75);
const flow=v(M.bernoulli({A1:50,A2:25,v1:2,dy:1}));close(flow[0],4);close(flow[1],.01);close(flow[2],-15800);
close(v(M.bernoulli({A1:50,A2:50,v1:2,dy:0}))[2],0);
console.log('Physics-model checks passed: '+runs+' control/boundary render cases, 450 collision conservation cases, energy/impulse/scaling/equilibrium invariants.');
