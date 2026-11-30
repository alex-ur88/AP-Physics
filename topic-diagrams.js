/* Functional scientific diagrams, generated locally; no decorative image assets. */
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,s,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+E(s)+'</text>';
const line=(x1,y1,x2,y2,cls='guide')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+cls+'"/>';
const arrow=(id,x1,y1,x2,y2,cls='force')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+cls+'" marker-end="url(#'+id+'-arrow)"/>';
const point=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="7" class="body-point"/>';
function figure(id,title,description,inside,height=370){
 return '<figure class="science-diagram"><svg viewBox="0 0 620 '+height+'" role="img" aria-labelledby="'+id+'-title '+id+'-desc"><title id="'+id+'-title">'+E(title)+'</title><desc id="'+id+'-desc">'+E(description)+'</desc><defs><marker id="'+id+'-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#0d6b61"/></marker></defs>'+inside+'</svg><figcaption><strong>'+E(title)+'.</strong> '+E(description)+'</figcaption></figure>';
}
const diagrams={};
{
 const id='fbd-incline';
 diagrams['2.2']=figure(id,'Actual forces on a sliding block','The block slides down the incline toward the lower left. Gravity points down, normal force is perpendicular to the plane, and kinetic friction points up the plane. The dashed slope is a geometric reference, not a force. Arrow lengths are schematic.',line(110,294,480,80)+arrow(id,300,180,300,315)+arrow(id,300,180,245,85)+arrow(id,300,180,400,122)+point(300,180)+text(310,326,'mg')+text(205,76,'N')+text(410,117,'fₖ')+text(75,338,'Down-slope motion ↙'));
}
{
 const id='energy-account';
 const bar=(x,y,h,label,color)=>'<rect x="'+x+'" y="'+y+'" width="74" height="'+h+'" fill="'+color+'"/>'+text(x+37,y-10,label,'middle');
 diagrams['3.4']=figure(id,'One consistent energy account','Illustrative object–Earth–track system: 40 J of initial potential energy becomes 30 J of kinetic energy plus 10 J of thermal energy. Final potential energy is zero at the chosen reference. No external work is counted for the internal friction interaction.',text(150,40,'Before','middle')+text(425,40,'After','middle')+line(55,280,570,280)+bar(110,80,200,'U = 40 J','#155d83')+bar(315,130,150,'K = 30 J','#0d6b61')+bar(440,230,50,'Thermal = 10 J','#bd493d')+text(145,315,'40 J total','middle')+text(425,315,'40 J total','middle'));
}
{
 const id='momentum-account';
 diagrams['4.3']=figure(id,'Add signed momentum, not speed','Before sticking: cart A has +6 kg·m/s and cart B has −2 kg·m/s. With negligible external impulse, the combined 3 kg system retains +4 kg·m/s and moves at +4/3 m/s. The arrows represent momentum, not force.',text(60,35,'Before')+point(90,100)+arrow(id,90,100,240,100)+text(70,65,'A: 2 kg at +3 m/s')+text(125,135,'pA = +6')+point(485,100)+arrow(id,485,100,435,100)+text(350,65,'B: 1 kg at −2 m/s')+text(425,135,'pB = −2')+line(50,175,570,175)+text(60,210,'After sticking')+point(240,265)+arrow(id,240,265,340,265)+text(165,310,'3 kg at +4/3 m/s')+text(370,270,'ptotal = +4'));
}
{
 const id='torque-arm';
 diagrams['5.3']=figure(id,'Distance to the line of action','The lever arm is the perpendicular distance from the pivot to the force’s line of action, not necessarily the rod length. Here τ = rF sinθ = Fd. The angle θ is between the outward radius direction and F. This force produces a counterclockwise torque about the pivot.',line(300,324,433,94)+line(120,220,360,220,'rod')+line(360,220,420,220)+arrow(id,360,220,420,116)+'<path d="M396 220 A36 36 0 0 0 378 189" class="outline"/>'+line(120,220,300,324,'lever')+point(120,220)+text(66,206,'Pivot')+text(226,208,'r')+text(170,302,'d = r sinθ')+text(438,114,'F')+text(402,205,'θ')+text(375,323,'Line of action'));
}
{
 const id='rolling-speeds';
 diagrams['6.5']=figure(id,'Rolling velocities in the ground frame','For rolling right without slipping on stationary ground, vcm = R|ω|. The top point moves at 2vcm and the contact point is instantaneously at rest. That contact point need not have zero acceleration. Clockwise rotation is combined with rightward translation.',line(65,270,560,270,'rod')+'<circle cx="250" cy="185" r="85" class="outline"/>'+point(250,185)+arrow(id,250,185,345,185)+arrow(id,250,100,440,100)+point(250,270)+text(365,180,'vcm')+text(452,105,'2vcm')+text(285,305,'vcontact = 0')+text(78,65,'Clockwise rotation'));
}
{
 const id='shm-phase',width=480;
 let inside='';
 const curves=[['x/A',a=>Math.cos(a)],['v/(Aω)',a=>-Math.sin(a)],['a/(Aω²)',a=>-Math.cos(a)]];
 curves.forEach(([label,fn],i)=>{
  const y=90+i*120;
  const pts=Array.from({length:49},(_,j)=>[90+width*j/48,y-35*fn(2*Math.PI*j/48)]);
  inside+=text(25,y-46,label)+line(90,y,570,y)+'<polyline class="phase-curve" points="'+pts.map(p=>p.join(',')).join(' ')+'"/>'+text(70,y-30,'+1','end')+text(70,y+40,'−1','end');
 });
 inside+=text(90,397,'0','middle')+text(210,397,'T/4','middle')+text(330,397,'T/2','middle')+text(450,397,'3T/4','middle')+text(570,397,'T','middle');
 diagrams['7.3']=figure(id,'Three phase-related representations','An ideal oscillator starts at x = +A and is released from rest. The vertical axes are normalized and dimensionless, so compare phase, not physical units. Acceleration is opposite displacement; velocity is zero at the displacement extrema and largest in magnitude at equilibrium.',inside,430);
}
{
 const id='fluid-forces';
 const inside=line(55,75,320,75)+text(65,58,'Liquid surface')+'<rect x="130" y="175" width="100" height="100" class="outline"/>'+arrow(id,160,142,160,175)+arrow(id,200,142,200,175)+arrow(id,160,337,160,275)+arrow(id,200,337,200,275)+arrow(id,110,210,130,210)+arrow(id,90,245,130,245)+arrow(id,250,210,230,210)+arrow(id,270,245,230,245)+text(325,55,'Forces on the object')+point(450,215)+arrow(id,450,215,450,110)+arrow(id,450,215,450,285)+text(465,107,'FB')+text(465,306,'mg');
 diagrams['8.3']=figure(id,'Pressure forces produce buoyancy','Pressure is greater on the lower face than the upper face; opposite lateral pressure forces cancel in a uniform liquid. Their vertical resultant is buoyancy. The right-hand free-body diagram shows buoyancy and weight; the schematic example has buoyancy larger than weight, so an unconstrained object accelerates upward.',inside);
}
module.exports=diagrams;
