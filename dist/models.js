/* Pure algebra-based models shared by the interactive labs and numerical tests. */
(function (root) {
  'use strict';
  const g = 9.8;
  const samples = (end, fn, count = 20) => Array.from({length: count + 1}, (_, i) => [end * i / count, fn(end * i / count)]);
  const result = (values, x, y, points, note) => ({values, x, y, points, note});
  const models = {
    friction({m, F, mus, muk}) {
      const normal = m * g, limit = mus * normal;
      const friction = Math.abs(F) <= limit ? F : Math.sign(F) * muk * normal;
      return result({'Normal force (N)':normal,'Maximum static friction (N)':limit,'Friction magnitude (N)':Math.abs(friction),'Acceleration (m/s²)':(F-friction)/m}, 'Applied force (N)', 'Acceleration (m/s²)', samples(Math.max(60,limit*1.5), f => f <= limit ? 0 : (f-muk*normal)/m), Math.abs(F)<=limit ? 'Released from rest: static friction balances the applied force. At equality the system is at its limiting equilibrium.' : 'Released from rest: the static limit is exceeded. Kinetic friction applies after sliding starts. Dots show separate release trials, not one motion history.');
    },
    circular({m,v,r}) {
      return result({'Inward acceleration (m/s²)':v*v/r,'Net inward force (N)':m*v*v/r,'Period (s)':2*Math.PI*r/v}, 'Speed (m/s)', 'Inward acceleration (m/s²)', samples(20,s=>s*s/r),'Uniform circular motion: acceleration points inward even though speed is constant. The inward net force is supplied by real interactions; it is not an extra force.');
    },
    work({m,u,F,d}) {
      const W=F*d, K=m*u*u/2+W;
      if(u===0 && F===0 && d>0) return result({'Work over requested displacement (J)':0,'Initial kinetic energy (J)':0,'Final speed if reachable (m/s)':'Not reachable','Stopping distance if F < 0 (m)':'Already at rest'},'Position (m)','Net force (N)',[[0,0],[d,0]],'The object remains at rest: with zero initial velocity and zero net force it cannot reach a positive displacement. The graph describes the prescribed force, not a completed trip.');
      return result({'Work over requested displacement (J)':W,'Initial kinetic energy (J)':m*u*u/2,'Final speed if reachable (m/s)':K>=0?Math.sqrt(2*K/m):'Not reachable','Stopping distance if F < 0 (m)':F<0?-m*u*u/(2*F):'No stop'}, 'Position (m)', 'Net force (N)', [[0,F],[d,F]],K>=0 ? 'A constant net force acts along a one-dimensional path. Signed rectangular area under F versus position equals net work.' : 'The object stops before this endpoint. Do not take a square root of negative kinetic energy or treat the requested endpoint as reached.');
    },
    energy({m,h,loss}) {
      const E=m*g*h,K=E*(1-loss);
      return result({'Initial gravitational energy (J)':E,'Final kinetic energy (J)':K,'Thermal-energy increase (J)':E*loss,'Final speed (m/s)':Math.sqrt(2*K/m)},'Drop distance (m)','Kinetic energy (J)',samples(h,d=>m*g*d*(1-loss)),loss===1?'This is a quasistatic limiting energy budget, not a descent dynamically reached from rest. At 100% loss in this uniform-loss model, no kinetic energy is available anywhere along the path.':'System: object + Earth + track. Starts at rest; modeled dissipative work grows uniformly with drop distance. Total energy is conserved; mechanical energy decreases when the thermal fraction is nonzero.');
    },
    impulse({F,t,m,u}) {
      const J=F*t/2;
      return result({'Impulse (N·s)':J,'Momentum change (kg·m/s)':J,'Final velocity (m/s)':u+J/m},'Time (s)','Net force (N)',[[0,0],[t/2,F],[t,0]],'A triangular net-force pulse acts on a fixed mass. Its signed area, not its peak height alone, determines the momentum change.');
    },
    collision({m1,m2,u1,u2,type}) {
      const p=m1*u1+m2*u2, total=m1+m2;
      const v1=type===0?p/total:((m1-m2)*u1+2*m2*u2)/total;
      const v2=type===0?p/total:(2*m1*u1+(m2-m1)*u2)/total;
      const Ki=(m1*u1*u1+m2*u2*u2)/2,Kf=(m1*v1*v1+m2*v2*v2)/2;
      return result({'Final velocity 1 (m/s)':v1,'Final velocity 2 (m/s)':v2,'Total momentum before (kg·m/s)':p,'Total momentum after (kg·m/s)':m1*v1+m2*v2,'Kinetic energy before (J)':Ki,'Kinetic energy after (J)':Kf},'Stage (0 = before; 1 = after)','Total kinetic energy (J)',[[0,Ki],[1,Kf]],'Negligible external impulse; one-dimensional collision. Assume the objects are positioned to meet with the entered initial velocities. '+(type===0?'They stick together; lost kinetic energy becomes internal energy.':'Perfectly elastic: kinetic energy and momentum are both conserved.'));
    },
    torque({r,F,theta,I}) {
      const tau=r*F*Math.sin(theta*Math.PI/180);
      return result({'Torque magnitude (N·m)':tau,'Perpendicular lever arm (m)':r*Math.sin(theta*Math.PI/180),'Angular acceleration magnitude (rad/s²)':tau/I},'Angle between r and F (degrees)','Torque magnitude (N·m)',samples(180,a=>r*F*Math.sin(a*Math.PI/180)),'One applied torque about a fixed axis; theta is the angle between the radius vector and force. All other torques are assumed zero. Direction must be assigned separately as clockwise or counterclockwise.');
    },
    inertia({m,r,tau}) {
      const I=2*m*r*r;
      return result({'Rotational inertia (kg·m²)':I,'Angular acceleration (rad/s²)':tau/I},'Distance of each mass from axis (m)','Rotational inertia (kg·m²)',samples(2,d=>2*m*d*d),'Two identical point masses, each of mass m, lie at distance r from a fixed axis on a massless rod. Doubling each radius quadruples I and divides angular acceleration by four at fixed torque.');
    },
    rolling({h,beta,m,r}) {
      const v=Math.sqrt(2*g*h/(1+beta)),K=m*v*v/2,Kr=beta*K;
      return result({'Center-of-mass speed (m/s)':v,'Angular speed (rad/s)':v/r,'Translational energy (J)':K,'Rotational energy (J)':Kr,'Initial gravitational energy (J)':m*g*h},'Drop height (m)','Center-of-mass speed (m/s)',samples(5,y=>Math.sqrt(2*g*y/(1+beta))),'Released from rest, rolls without slipping on a stationary track; sufficient static friction and no dissipative loss. I = βmr². β is 0.4 for a solid sphere, 0.5 for a solid cylinder, and 1 for a thin hoop.');
    },
    angular({Ii,wi,If}) {
      const L=Ii*wi,wf=L/If;
      return result({'Angular momentum (kg·m²/s)':L,'Final angular velocity (rad/s)':wf,'Initial rotational energy (J)':Ii*wi*wi/2,'Final rotational energy (J)':If*wf*wf/2},'Final rotational inertia (kg·m²)','Final angular velocity (rad/s)',samples(4.5,x=>L/(0.5+x)).map(([x,y])=>[x+0.5,y]),'Negligible net external torque. Internal rearrangement changes rotational inertia. Angular momentum stays constant, but internal work can change rotational kinetic energy.');
    },
    shm({m,k,A,phase}) {
      const omega=Math.sqrt(k/m),angle=phase*Math.PI/180,x=A*Math.cos(angle),v=-A*omega*Math.sin(angle);
      return result({'Displacement from equilibrium (m)':x,'Velocity (m/s)':v,'Acceleration (m/s²)':-omega*omega*x,'Kinetic energy (J)':m*v*v/2,'Spring potential energy (J)':k*x*x/2,'Period (s)':2*Math.PI/omega},'Phase (degrees)','Displacement (m)',samples(360,a=>A*Math.cos(a*Math.PI/180)),'Ideal horizontal mass–spring oscillator released from +A at phase zero. Phase increases with time; x, v, and acceleration are not in phase. The graph is one full cycle.');
    },
    period({m,k,L,gfield}) {
      return result({'Spring period (s)':2*Math.PI*Math.sqrt(m/k),'Small-angle pendulum period (s)':2*Math.PI*Math.sqrt(L/gfield)},'Pendulum length (m)','Pendulum period (s)',samples(2.8,l=>2*Math.PI*Math.sqrt((l+0.2)/gfield)).map(([x,y])=>[x+0.2,y]),'Compare two separate systems. The ideal spring period is independent of g; the small-angle pendulum period depends on length and g, not mass. Length is pivot to bob center.');
    },
    buoyancy({rho,V,m,depth}) {
      const B=rho*g*V,weight=m*g;
      return result({'Gauge pressure at selected depth (Pa)':rho*g*depth,'Buoyancy when fully submerged (N)':B,'Weight (N)':weight,'Net upward force when freely submerged (N)':B-weight,'Floating fraction of volume submerged':m/(rho*V)<=1?m/(rho*V):'Will not float freely'},'Depth below surface (m)','Gauge pressure (Pa)',samples(5,d=>rho*g*d),'Uniform incompressible liquid at rest with a free surface at atmospheric pressure. The pressure reading is at one point; buoyancy is the integrated pressure-force difference on a fully submerged object. Buoyancy does not grow with depth for fixed displaced volume and density. Surface tension is neglected.');
    },
    bernoulli({A1,A2,v1,dy}) {
      const rho=1000,v2=A1*v1/A2,dp=rho*(v1*v1-v2*v2)/2-rho*g*dy;
      return result({'Speed at section 2 (m/s)':v2,'Volume flow rate (m³/s)':A1*0.0001*v1,'Pressure change P2 − P1 (Pa)':dp},'Area at section 2 (cm²)','Speed at section 2 (m/s)',samples(90,a=>A1*v1/(a+10)).map(([x,y])=>[x+10,y]),'Steady incompressible water flow along one streamline; negligible viscosity, no pumps or turbines. Areas are in cm². Δy = y2 − y1. A narrower section increases speed; pressure also depends on elevation. Values describe an ideal model; enough upstream absolute pressure is required to avoid cavitation.');
    }
  };
  root.VECTORLAB_MODELS=models;
  if(typeof module==='object' && module.exports) module.exports=models;
})(typeof window==='object'?window:globalThis);
