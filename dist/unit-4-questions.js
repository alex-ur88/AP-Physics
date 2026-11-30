window.VECTORLAB_CONFIG = {"unit":4,"diagnosticIds":["u4q2","u4q3","u4q7","u4q8","u4q10","u4q13","u4q15","u4q17","u4q20","u4q24"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u4q1",
    "topic": "4.1",
    "prompt": "A 0.40 kg cart travels left at 3 m/s. With right positive, its momentum is:",
    "options": [
      {
        "id": "a",
        "text": "−1.2 kg·m/s",
        "feedback": "Correct: momentum has the sign of velocity."
      },
      {
        "id": "b",
        "text": "+1.2 kg·m/s",
        "feedback": "This loses the leftward direction."
      },
      {
        "id": "c",
        "text": "−3.6 kg·m/s",
        "feedback": "Momentum is mv, not mv²."
      },
      {
        "id": "d",
        "text": "1.8 J",
        "feedback": "That is kinetic energy, not momentum."
      }
    ],
    "correct": "a",
    "explanation": "p=mv=(0.40)(−3)=−1.2 kg·m/s."
  },
  {
    "id": "u4q2",
    "topic": "4.1",
    "prompt": "A 2 kg cart moves right at 3 m/s and a 1 kg cart moves left at 6 m/s. The total momentum is:",
    "options": [
      {
        "id": "a",
        "text": "0 kg·m/s",
        "feedback": "Correct: +6 and −6 cancel."
      },
      {
        "id": "b",
        "text": "+3 kg·m/s",
        "feedback": "Adding velocities and total mass separately is not the momentum sum."
      },
      {
        "id": "c",
        "text": "−3 kg·m/s",
        "feedback": "The velocities must each be multiplied by their own masses."
      },
      {
        "id": "d",
        "text": "+12 kg·m/s",
        "feedback": "Momentum is a vector; do not add both magnitudes."
      }
    ],
    "correct": "a",
    "explanation": "P=(2)(+3)+(1)(−6)=6−6=0 kg·m/s."
  },
  {
    "id": "u4q3",
    "topic": "4.1",
    "prompt": "Two objects have equal nonzero momentum magnitudes. Object B has twice object A’s mass. Their kinetic energies satisfy:",
    "options": [
      {
        "id": "a",
        "text": "KB=KA/4",
        "feedback": "The inverse-mass dependence of K at fixed p is first power."
      },
      {
        "id": "b",
        "text": "KB=KA",
        "feedback": "Equal momentum is not equal kinetic energy for unequal masses."
      },
      {
        "id": "c",
        "text": "KB=2KA",
        "feedback": "At fixed momentum, the heavier object moves more slowly."
      },
      {
        "id": "d",
        "text": "KB=KA/2",
        "feedback": "Correct: K=p²/(2m) at fixed p."
      }
    ],
    "correct": "d",
    "explanation": "Using K=p²/(2m), doubling m while holding p fixed halves K."
  },
  {
    "id": "u4q4",
    "topic": "4.1",
    "prompt": "A 5 kg two-cart system has total momentum +10 kg·m/s. Its center-of-mass velocity is:",
    "options": [
      {
        "id": "a",
        "text": "+50 m/s",
        "feedback": "Divide momentum by mass, rather than multiplying."
      },
      {
        "id": "b",
        "text": "+2 m/s",
        "feedback": "Correct: vcm=P/M."
      },
      {
        "id": "c",
        "text": "+10 m/s",
        "feedback": "Total momentum is not velocity."
      },
      {
        "id": "d",
        "text": "Cannot be determined without each cart’s speed",
        "feedback": "Total P and total M suffice for vcm."
      }
    ],
    "correct": "b",
    "explanation": "P=Mvcm, so vcm=10/5=+2 m/s."
  },
  {
    "id": "u4q5",
    "topic": "4.1",
    "prompt": "A system’s total momentum is zero. Which conclusion is justified?",
    "options": [
      {
        "id": "a",
        "text": "Its center of mass is at rest in the stated frame",
        "feedback": "Correct: P=Mvcm=0 for positive total mass."
      },
      {
        "id": "b",
        "text": "No forces act between its parts",
        "feedback": "Internal forces may be present and change individual motions."
      },
      {
        "id": "c",
        "text": "Its kinetic energy is zero",
        "feedback": "Moving parts can have positive kinetic energies whose momenta cancel."
      },
      {
        "id": "d",
        "text": "Every object in it is at rest",
        "feedback": "Individual momenta can cancel."
      }
    ],
    "correct": "a",
    "explanation": "Zero total momentum fixes center-of-mass velocity at zero, but does not determine internal motion, energy, or interactions."
  },
  {
    "id": "u4q6",
    "topic": "4.2",
    "prompt": "A constant +8 N net force acts on a cart for 0.25 s. The impulse is:",
    "options": [
      {
        "id": "a",
        "text": "+0.03125 N·s",
        "feedback": "This inverts the product relationship."
      },
      {
        "id": "b",
        "text": "+8 N·s",
        "feedback": "This ignores the duration."
      },
      {
        "id": "c",
        "text": "+32 N·s",
        "feedback": "Dividing force by time does not yield impulse."
      },
      {
        "id": "d",
        "text": "+2 N·s",
        "feedback": "Correct: impulse is force times duration."
      }
    ],
    "correct": "d",
    "explanation": "J=FnetΔt=(8)(0.25)=+2 N·s."
  },
  {
    "id": "u4q7",
    "topic": "4.2",
    "prompt": "A triangular net force–time pulse has base 0.40 s and peak +10 N. Its impulse is:",
    "options": [
      {
        "id": "a",
        "text": "+25 N·s",
        "feedback": "Peak force divided by duration is not impulse."
      },
      {
        "id": "b",
        "text": "+0.4 N·s",
        "feedback": "The force height and triangle factor are both needed."
      },
      {
        "id": "c",
        "text": "+2 N·s",
        "feedback": "Correct: use one half base times height."
      },
      {
        "id": "d",
        "text": "+4 N·s",
        "feedback": "That treats the triangular pulse as a rectangle at peak force."
      }
    ],
    "correct": "c",
    "explanation": "J=½(0.40 s)(10 N)=+2 N·s."
  },
  {
    "id": "u4q8",
    "topic": "4.2",
    "prompt": "A 0.20 kg ball approaches a wall at +5 m/s and rebounds at −3 m/s. Its momentum change is:",
    "options": [
      {
        "id": "a",
        "text": "−0.4 kg·m/s",
        "feedback": "That uses the difference of speed magnitudes and misses reversal."
      },
      {
        "id": "b",
        "text": "−1.6 kg·m/s",
        "feedback": "Correct: subtract the signed initial velocity from the signed final velocity."
      },
      {
        "id": "c",
        "text": "+1.6 kg·m/s",
        "feedback": "The impulse is opposite the original positive motion."
      },
      {
        "id": "d",
        "text": "−1.0 kg·m/s",
        "feedback": "This would stop the ball but would not produce the rebound."
      }
    ],
    "correct": "b",
    "explanation": "Δp=m(vf−vi)=0.20(−3−5)=−1.6 kg·m/s."
  },
  {
    "id": "u4q9",
    "topic": "4.2",
    "prompt": "Two identical carts stop from the same velocity without rebounding. Cart B stops in three times cart A’s stopping time. The magnitude of B’s average net force is:",
    "options": [
      {
        "id": "a",
        "text": "Three times A’s",
        "feedback": "A longer interval reduces average force for fixed impulse."
      },
      {
        "id": "b",
        "text": "One ninth A’s",
        "feedback": "Average force varies inversely with time, not time squared."
      },
      {
        "id": "c",
        "text": "One third A’s",
        "feedback": "Correct: the same impulse is spread over three times the interval."
      },
      {
        "id": "d",
        "text": "The same as A’s",
        "feedback": "The impulse is the same, but the average force differs."
      }
    ],
    "correct": "c",
    "explanation": "Both have the same Δp. Since |Favg|=|Δp|/Δt, tripling the time divides average force by three."
  },
  {
    "id": "u4q10",
    "topic": "4.2",
    "prompt": "A momentum–time graph rises linearly from −2 kg·m/s at t=0 to +4 kg·m/s at t=3 s. The net force is:",
    "options": [
      {
        "id": "a",
        "text": "+6 N",
        "feedback": "6 kg·m/s is momentum change, not force."
      },
      {
        "id": "b",
        "text": "−2 N",
        "feedback": "The positive slope means a positive net force."
      },
      {
        "id": "c",
        "text": "+2/3 N",
        "feedback": "This subtracts momentum signs incorrectly."
      },
      {
        "id": "d",
        "text": "+2 N",
        "feedback": "Correct: the slope is (4−(−2))/3."
      }
    ],
    "correct": "d",
    "explanation": "Fnet=Δp/Δt=(4+2)/3=+2 kg·m/s²=+2 N."
  },
  {
    "id": "u4q11",
    "topic": "4.2",
    "prompt": "A 0.10 kg ball hits the floor. During a 0.020 s contact, the floor supplies +0.60 N·s upward impulse. With g≈10 m/s², the net impulse is:",
    "options": [
      {
        "id": "a",
        "text": "+0.58 N·s",
        "feedback": "Correct: subtract the downward gravitational impulse."
      },
      {
        "id": "b",
        "text": "+0.62 N·s",
        "feedback": "Gravity points down, opposite the positive floor impulse."
      },
      {
        "id": "c",
        "text": "+0.40 N·s",
        "feedback": "mgΔt=(0.10)(10)(0.020)=0.020 N·s, not 0.20."
      },
      {
        "id": "d",
        "text": "+0.60 N·s exactly",
        "feedback": "This ignores the specified gravitational impulse."
      }
    ],
    "correct": "a",
    "explanation": "With up positive, Jnet=Jfloor−mgΔt=0.60−(0.10)(10)(0.020)=+0.58 N·s."
  },
  {
    "id": "u4q12",
    "topic": "4.3",
    "prompt": "A 2 kg cart at +4 m/s sticks to a stationary 2 kg cart on a frictionless track. Their common final velocity is:",
    "options": [
      {
        "id": "a",
        "text": "+4 m/s",
        "feedback": "This would double total momentum."
      },
      {
        "id": "b",
        "text": "+1 m/s",
        "feedback": "The total mass is 4 kg, not 8 kg."
      },
      {
        "id": "c",
        "text": "+2 m/s",
        "feedback": "Correct: total initial momentum 8 kg·m/s is shared by 4 kg."
      },
      {
        "id": "d",
        "text": "0 m/s",
        "feedback": "The initial system momentum is nonzero."
      }
    ],
    "correct": "c",
    "explanation": "Pi=(2)(4)=8 kg·m/s; vf=Pi/(2+2)=2 m/s."
  },
  {
    "id": "u4q13",
    "topic": "4.3",
    "prompt": "Two initially stationary skaters of masses 40 kg and 60 kg push apart with negligible external horizontal impulse. If the 40 kg skater moves at +3 m/s, the 60 kg skater moves at:",
    "options": [
      {
        "id": "a",
        "text": "−2 m/s",
        "feedback": "Correct: equal-and-opposite momenta require 40(3)+60v=0."
      },
      {
        "id": "b",
        "text": "−4.5 m/s",
        "feedback": "The heavier skater should have the smaller speed for equal momentum magnitudes."
      },
      {
        "id": "c",
        "text": "−3 m/s",
        "feedback": "Speeds are equal only for equal masses."
      },
      {
        "id": "d",
        "text": "+2 m/s",
        "feedback": "They must have opposite momentum directions."
      }
    ],
    "correct": "a",
    "explanation": "Initial P=0, so final P=120+60v=0 and v=−2 m/s."
  },
  {
    "id": "u4q14",
    "topic": "4.3",
    "prompt": "During a collision, cart A loses 0.80 kg·m/s of rightward momentum due to its contact with cart B. The contact impulse on B is:",
    "options": [
      {
        "id": "a",
        "text": "Depends on B’s mass",
        "feedback": "Mass affects B’s velocity change, not the paired impulse magnitude."
      },
      {
        "id": "b",
        "text": "+0.40 N·s",
        "feedback": "The impulse is not split in half between the carts."
      },
      {
        "id": "c",
        "text": "−0.80 N·s",
        "feedback": "This assigns both contact impulses the same direction."
      },
      {
        "id": "d",
        "text": "+0.80 N·s",
        "feedback": "Correct: paired contact impulses are equal and opposite."
      }
    ],
    "correct": "d",
    "explanation": "By Newton’s third law, contact forces are equal and opposite at each instant; integrating over the same interval gives opposite impulses."
  },
  {
    "id": "u4q15",
    "topic": "4.3",
    "prompt": "A two-cart system starts with momentum +5 kg·m/s. During the measured interaction it receives net external impulse −1 N·s. Its final momentum is:",
    "options": [
      {
        "id": "a",
        "text": "+5 kg·m/s",
        "feedback": "The stated external impulse is not zero."
      },
      {
        "id": "b",
        "text": "+6 kg·m/s",
        "feedback": "The negative impulse decreases positive momentum."
      },
      {
        "id": "c",
        "text": "+4 kg·m/s",
        "feedback": "Correct: Pf=Pi+Jexternal."
      },
      {
        "id": "d",
        "text": "−1 kg·m/s",
        "feedback": "The impulse is a change, not the whole final momentum."
      }
    ],
    "correct": "c",
    "explanation": "Pf=5+(−1)=+4 kg·m/s."
  },
  {
    "id": "u4q16",
    "topic": "4.3",
    "prompt": "A cart initially moving only in the +x direction hits a stationary cart on an air table. Afterward A has positive y momentum. If external impulse is negligible, B must have:",
    "options": [
      {
        "id": "a",
        "text": "Negative y momentum equal in magnitude to A’s positive y momentum",
        "feedback": "Correct: initial total y momentum is zero."
      },
      {
        "id": "b",
        "text": "Negative y velocity equal in magnitude to A’s, regardless of mass",
        "feedback": "Equal-and-opposite momenta do not imply equal speeds for unequal masses."
      },
      {
        "id": "c",
        "text": "Zero y momentum",
        "feedback": "Then A’s new y momentum would be unbalanced."
      },
      {
        "id": "d",
        "text": "Positive y momentum of the same magnitude",
        "feedback": "That would create nonzero total y momentum."
      }
    ],
    "correct": "a",
    "explanation": "The y component obeys 0=pAy,f+pBy,f, so pBy,f=−pAy,f."
  },
  {
    "id": "u4q17",
    "topic": "4.3",
    "prompt": "A cart A of mass m enters along +x with speed u and strikes a stationary cart B of mass M. Final speeds are vA and vB; A travels at angle θ above +x and B at angle φ below +x. Which y-momentum equation is correct?",
    "options": [
      {
        "id": "a",
        "text": "0=mvA sinθ+MvB sinφ",
        "feedback": "Both sine magnitudes are positive, but B’s y direction is negative."
      },
      {
        "id": "b",
        "text": "0=mvA sinθ−MvB sinφ",
        "feedback": "Correct: the upward and downward components carry opposite signs."
      },
      {
        "id": "c",
        "text": "0=mvA cosθ−MvB cosφ",
        "feedback": "The angles are measured from +x, so sine gives y components."
      },
      {
        "id": "d",
        "text": "mu=mvA sinθ+MvB sinφ",
        "feedback": "Initial momentum is along x, not y, and the y signs differ."
      }
    ],
    "correct": "b",
    "explanation": "There is no initial y momentum. A contributes +mvA sinθ and B contributes −MvB sinφ, which must sum to zero."
  },
  {
    "id": "u4q18",
    "topic": "4.4",
    "prompt": "Two carts have total kinetic energy 9 J before a collision and 6 J afterward, while total momentum is unchanged. The collision is:",
    "options": [
      {
        "id": "a",
        "text": "Elastic because momentum is conserved",
        "feedback": "Momentum conservation does not define elasticity."
      },
      {
        "id": "b",
        "text": "Inelastic",
        "feedback": "Correct: system kinetic energy decreases by 3 J."
      },
      {
        "id": "c",
        "text": "Impossible because energy disappeared",
        "feedback": "The 3 J can become internal energy or sound."
      },
      {
        "id": "d",
        "text": "Necessarily perfectly inelastic",
        "feedback": "Energy loss alone does not prove the carts stick."
      }
    ],
    "correct": "b",
    "explanation": "An inelastic collision has less final total kinetic energy. Perfectly inelastic additionally requires a common final velocity from sticking."
  },
  {
    "id": "u4q19",
    "topic": "4.4",
    "prompt": "Two identical carts undergo an elastic, head-on collision. Initially A moves at +3 m/s and B is at rest. Which final state is consistent with both momentum and kinetic energy conservation?",
    "options": [
      {
        "id": "a",
        "text": "Both move at +1.5 m/s",
        "feedback": "This conserves momentum but loses half the kinetic energy."
      },
      {
        "id": "b",
        "text": "Both move at +3 m/s",
        "feedback": "This doubles both total momentum and kinetic energy."
      },
      {
        "id": "c",
        "text": "A moves at −3 m/s and B rests",
        "feedback": "This reverses system momentum."
      },
      {
        "id": "d",
        "text": "A rests and B moves at +3 m/s",
        "feedback": "Correct: both the momentum and kinetic energy are transferred between equal masses."
      }
    ],
    "correct": "d",
    "explanation": "Initial P=3m and K=½m(3²). A at rest and B at +3 m/s reproduce both totals."
  },
  {
    "id": "u4q20",
    "topic": "4.4",
    "prompt": "A 1 kg cart at +4 m/s sticks to a stationary 3 kg cart. What fraction of its initial kinetic energy remains as translational kinetic energy?",
    "options": [
      {
        "id": "a",
        "text": "1/4",
        "feedback": "Correct: vf=1 m/s, so Kf=2 J while Ki=8 J."
      },
      {
        "id": "b",
        "text": "1/2",
        "feedback": "That fraction applies to equal masses with a stationary target."
      },
      {
        "id": "c",
        "text": "3/4",
        "feedback": "This is the converted fraction, not the retained fraction."
      },
      {
        "id": "d",
        "text": "1",
        "feedback": "Sticking here is not elastic."
      }
    ],
    "correct": "a",
    "explanation": "Pi=4 kg·m/s gives vf=4/4=1 m/s. Kf=½(4)(1²)=2 J and Ki=½(1)(4²)=8 J, so Kf/Ki=1/4."
  },
  {
    "id": "u4q21",
    "topic": "4.4",
    "prompt": "A light projectile sticks in a suspended block. Which method correctly predicts the subsequent rise when external horizontal impulse during impact is negligible?",
    "options": [
      {
        "id": "a",
        "text": "Mechanical energy from the projectile’s initial motion through the entire process",
        "feedback": "This incorrectly ignores energy dissipated during sticking."
      },
      {
        "id": "b",
        "text": "Momentum during impact, then mechanical energy during the subsequent ideal swing",
        "feedback": "Correct: sticking dissipates kinetic energy during impact, but the later swing can be conservative."
      },
      {
        "id": "c",
        "text": "Kinetic energy conservation during impact, then momentum conservation during the rise",
        "feedback": "Both principles are assigned to unsuitable intervals."
      },
      {
        "id": "d",
        "text": "Momentum conservation throughout the whole swing",
        "feedback": "External forces change the momentum during the swing."
      }
    ],
    "correct": "b",
    "explanation": "First determine shared post-impact velocity from momentum. Then convert that remaining kinetic energy into gravitational potential energy during the frictionless swing."
  },
  {
    "id": "u4q22",
    "topic": "4.4",
    "prompt": "Two carts separate after a collision and both are moving. This observation alone proves that the collision is:",
    "options": [
      {
        "id": "a",
        "text": "Elastic",
        "feedback": "Inelastic collisions can also rebound or separate."
      },
      {
        "id": "b",
        "text": "Perfectly inelastic",
        "feedback": "Perfectly inelastic collisions involve sticking."
      },
      {
        "id": "c",
        "text": "Momentum violating",
        "feedback": "Moving apart is compatible with conserved system momentum."
      },
      {
        "id": "d",
        "text": "Not enough information to classify as elastic or inelastic",
        "feedback": "Correct: compare total kinetic energy before and after."
      }
    ],
    "correct": "d",
    "explanation": "Whether objects separate does not determine the total kinetic-energy change. Speeds and masses before and after are needed."
  },
  {
    "id": "u4q23",
    "topic": "4.2",
    "prompt": "A net force–time graph has a +3 N rectangle lasting 2 s followed by a −2 N rectangle lasting 1 s. The total momentum change is:",
    "options": [
      {
        "id": "a",
        "text": "−2 kg·m/s",
        "feedback": "This counts only the last interval."
      },
      {
        "id": "b",
        "text": "+8 kg·m/s",
        "feedback": "The negative-force interval must subtract."
      },
      {
        "id": "c",
        "text": "+4 kg·m/s",
        "feedback": "Correct: signed area is +6−2=+4 N·s."
      },
      {
        "id": "d",
        "text": "+1 kg·m/s",
        "feedback": "Adding force magnitudes without duration does not give impulse."
      }
    ],
    "correct": "c",
    "explanation": "Δp=Jnet=(3)(2)+(−2)(1)=+4 N·s=+4 kg·m/s."
  },
  {
    "id": "u4q24",
    "topic": "4.4",
    "prompt": "A collision experiment finds Pi=(1.00±0.03) kg·m/s and Pf=(0.99±0.03) kg·m/s. It finds Ki=(0.80±0.02) J and Kf=(0.60±0.02) J. Which conclusion is best supported?",
    "options": [
      {
        "id": "a",
        "text": "The collision is elastic because momentum is nearly unchanged",
        "feedback": "Elasticity is determined by total kinetic energy."
      },
      {
        "id": "b",
        "text": "Momentum is consistent with conservation; the collision is inelastic",
        "feedback": "Correct: momentum ranges overlap, while kinetic-energy ranges are clearly separated."
      },
      {
        "id": "c",
        "text": "No energy conversion occurred because all measurements have uncertainty",
        "feedback": "The 0.20 J energy decrease is much larger than the reported uncertainty."
      },
      {
        "id": "d",
        "text": "Momentum is definitely not conserved because 1.00≠0.99",
        "feedback": "Measurement uncertainty is larger than the observed momentum difference."
      }
    ],
    "correct": "b",
    "explanation": "Momentum differs by 0.01 kg·m/s, within the stated uncertainty. The kinetic-energy decrease of 0.20 J substantially exceeds the uncertainty and supports inelasticity."
  },
  {
    "id": "u4q25",
    "topic": "4.3",
    "prompt": "A two-cart collision lasts 0.05 s. The measured total momentum changes by −0.02 kg·m/s. The average net external force over that interval is:",
    "options": [
      {
        "id": "a",
        "text": "−0.001 N",
        "feedback": "Multiplying momentum change by time does not give force."
      },
      {
        "id": "b",
        "text": "0 N exactly because it is a collision",
        "feedback": "A collision label does not erase measured external impulse."
      },
      {
        "id": "c",
        "text": "−0.40 N",
        "feedback": "Correct: average external force is total momentum change divided by collision time."
      },
      {
        "id": "d",
        "text": "−2.5 N",
        "feedback": "Divide 0.02 by 0.05, retaining the sign."
      }
    ],
    "correct": "c",
    "explanation": "Fexternal,avg=ΔP/Δt=−0.02/0.05=−0.40 N. Whether this is negligible depends on the scale and precision of the model."
  }
];
