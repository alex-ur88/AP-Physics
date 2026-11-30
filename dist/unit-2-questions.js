window.VECTORLAB_CONFIG = {"unit":2,"diagnosticIds":["u2q1","u2q3","u2q5","u2q7","u2q10","u2q11","u2q14","u2q16","u2q20","u2q24"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u2q1",
    "topic": "2.1",
    "prompt": "A 1 kg mass is at x=0 and a 3 kg mass at x=4 m. Where is their center of mass?",
    "options": [
      {
        "id": "a",
        "text": "1 m",
        "feedback": "This places the center closer to the smaller mass."
      },
      {
        "id": "b",
        "text": "3 m",
        "feedback": "Correct: the larger mass weights the average toward x=4 m."
      },
      {
        "id": "c",
        "text": "4 m",
        "feedback": "The smaller mass still contributes and prevents the center from being at the larger mass."
      },
      {
        "id": "d",
        "text": "2 m",
        "feedback": "That is the unweighted midpoint; the masses are unequal."
      }
    ],
    "correct": "b",
    "explanation": "xcm=(1×0+3×4)/(1+3)=3 m."
  },
  {
    "id": "u2q2",
    "topic": "2.1",
    "prompt": "Two carts push apart using a compressed spring between them on a frictionless horizontal track. For the carts-plus-spring system, the push forces are:",
    "options": [
      {
        "id": "a",
        "text": "internal, and must accelerate the system’s center of mass",
        "feedback": "Internal paired forces sum to zero."
      },
      {
        "id": "b",
        "text": "absent, because the net force is zero",
        "feedback": "Zero net force does not mean no interactions exist."
      },
      {
        "id": "c",
        "text": "internal, and cannot change the system’s horizontal center-of-mass velocity",
        "feedback": "Correct: both sides of each interaction are inside the boundary."
      },
      {
        "id": "d",
        "text": "external, because each cart changes velocity",
        "feedback": "A part may change velocity because of an internal interaction."
      }
    ],
    "correct": "c",
    "explanation": "Each cart changes motion, but internal forces cancel in the system sum. With zero external horizontal force, the center-of-mass velocity is constant."
  },
  {
    "id": "u2q3",
    "topic": "2.2",
    "prompt": "A ball is moving upward after leaving a hand. Air resistance is negligible. Which force diagram is appropriate?",
    "options": [
      {
        "id": "a",
        "text": "Gravity down and a velocity force up",
        "feedback": "Velocity is not an interaction."
      },
      {
        "id": "b",
        "text": "One downward gravitational force",
        "feedback": "Correct: hand contact ended at release."
      },
      {
        "id": "c",
        "text": "Gravity down and a hand force up",
        "feedback": "The hand is no longer touching the ball."
      },
      {
        "id": "d",
        "text": "No forces until the ball reaches its peak",
        "feedback": "Gravity acts throughout the flight."
      }
    ],
    "correct": "b",
    "explanation": "After release the only modeled interaction is Earth’s gravitational pull, so acceleration is downward even while velocity is upward."
  },
  {
    "id": "u2q4",
    "topic": "2.2",
    "prompt": "A box on a horizontal floor is pulled upward and right by a rope. It has no vertical acceleration. If the upward rope component is 8 N and the weight is 30 N, the normal force is:",
    "options": [
      {
        "id": "a",
        "text": "8 N",
        "feedback": "This is only the rope’s upward component."
      },
      {
        "id": "b",
        "text": "38 N",
        "feedback": "An upward rope force reduces, rather than increases, the required support."
      },
      {
        "id": "c",
        "text": "30 N",
        "feedback": "The floor does not support the part already supported by the rope."
      },
      {
        "id": "d",
        "text": "22 N",
        "feedback": "Correct: floor plus rope together balance weight."
      }
    ],
    "correct": "d",
    "explanation": "N+8−30=0 gives N=22 N."
  },
  {
    "id": "u2q5",
    "topic": "2.3",
    "prompt": "During contact, a 1000 kg vehicle exerts a 2000 N force on a 500 kg cart. What is the cart’s force on the vehicle?",
    "options": [
      {
        "id": "a",
        "text": "2000 N in the opposite direction",
        "feedback": "Correct: the same interaction has equal and opposite forces."
      },
      {
        "id": "b",
        "text": "1000 N in the opposite direction",
        "feedback": "Mass ratio changes acceleration, not paired force magnitude."
      },
      {
        "id": "c",
        "text": "4000 N in the opposite direction",
        "feedback": "The lighter cart does not exert a larger paired force."
      },
      {
        "id": "d",
        "text": "2000 N in the same direction",
        "feedback": "The forces have opposite directions."
      }
    ],
    "correct": "a",
    "explanation": "Newton’s third law fixes the paired force at 2000 N opposite the force on the cart, independently of their masses."
  },
  {
    "id": "u2q6",
    "topic": "2.3",
    "prompt": "Two carts, 2 kg and 4 kg, are linked by an ideal string on a frictionless track. A 12 N pull acts on the 4 kg cart. What is the tension?",
    "options": [
      {
        "id": "a",
        "text": "4 N",
        "feedback": "Correct: tension accelerates the 2 kg cart at 2 m/s²."
      },
      {
        "id": "b",
        "text": "6 N",
        "feedback": "The masses do not receive equal shares of the external force."
      },
      {
        "id": "c",
        "text": "8 N",
        "feedback": "That equals the net force on the 4 kg cart, not the tension on the 2 kg cart."
      },
      {
        "id": "d",
        "text": "12 N",
        "feedback": "The external pull accelerates both carts; not all of it is transmitted as tension."
      }
    ],
    "correct": "a",
    "explanation": "The combined acceleration is 12/(2+4)=2 m/s². The 2 kg cart has T=ma=4 N."
  },
  {
    "id": "u2q7",
    "topic": "2.4",
    "prompt": "A velocity–time graph is horizontal at −4 m/s. For a constant-mass object, the net force is:",
    "options": [
      {
        "id": "a",
        "text": "positive because the object moves toward the origin",
        "feedback": "The origin’s location does not determine net force."
      },
      {
        "id": "b",
        "text": "unknown because mass is unspecified",
        "feedback": "Zero acceleration implies zero net force for any finite mass."
      },
      {
        "id": "c",
        "text": "zero",
        "feedback": "Correct: the graph’s slope, hence acceleration, is zero."
      },
      {
        "id": "d",
        "text": "negative because velocity is negative",
        "feedback": "Force follows acceleration, not velocity."
      }
    ],
    "correct": "c",
    "explanation": "The velocity is constant, so a=0. Newton’s second law gives ΣF=ma=0."
  },
  {
    "id": "u2q8",
    "topic": "2.4",
    "prompt": "A train brakes while a loose puck slides on a nearly frictionless floor. Which frame is approximately inertial during the braking?",
    "options": [
      {
        "id": "a",
        "text": "The braking train frame",
        "feedback": "A force-free puck appears to accelerate in this frame."
      },
      {
        "id": "b",
        "text": "Both frames because both observers see the puck",
        "feedback": "The ability to observe does not make a frame inertial."
      },
      {
        "id": "c",
        "text": "Neither, because the puck moves",
        "feedback": "Motion of an observed object does not disqualify a frame."
      },
      {
        "id": "d",
        "text": "The ground frame",
        "feedback": "Correct: the train accelerates relative to the ground."
      }
    ],
    "correct": "d",
    "explanation": "Relative to the ground, the puck’s horizontal velocity is nearly constant. Relative to the braking train it changes without a new horizontal interaction."
  },
  {
    "id": "u2q9",
    "topic": "2.5",
    "prompt": "A 3 kg object experiences 14 N right and 5 N left. Its acceleration is:",
    "options": [
      {
        "id": "a",
        "text": "3 m/s² left",
        "feedback": "The larger force points right."
      },
      {
        "id": "b",
        "text": "14/3 m/s² right",
        "feedback": "This ignores the leftward force."
      },
      {
        "id": "c",
        "text": "19/3 m/s² right",
        "feedback": "The opposing forces must be subtracted."
      },
      {
        "id": "d",
        "text": "3 m/s² right",
        "feedback": "Correct: use the 9 N vector sum."
      }
    ],
    "correct": "d",
    "explanation": "Take right positive: ΣFx=14−5=9 N and ax=9/3=3 m/s²."
  },
  {
    "id": "u2q10",
    "topic": "2.5",
    "prompt": "A 2 kg cart initially moves right at 6 m/s. A constant 4 N net force acts left for 2 s. Its final velocity is:",
    "options": [
      {
        "id": "a",
        "text": "10 m/s right",
        "feedback": "The acceleration opposes the initial motion."
      },
      {
        "id": "b",
        "text": "2 m/s right",
        "feedback": "Correct: leftward acceleration reduces the initial rightward speed."
      },
      {
        "id": "c",
        "text": "2 m/s left",
        "feedback": "The velocity has not yet crossed zero."
      },
      {
        "id": "d",
        "text": "4 m/s left",
        "feedback": "This treats the change in velocity as the final velocity."
      }
    ],
    "correct": "b",
    "explanation": "With right positive, a=−4/2=−2 m/s² and v=6+(−2)(2)=+2 m/s."
  },
  {
    "id": "u2q11",
    "topic": "2.5",
    "prompt": "A graph of net force on the vertical axis versus acceleration on the horizontal axis is a straight line through the origin with slope 1.5 N/(m/s²). What does its slope represent?",
    "options": [
      {
        "id": "a",
        "text": "A velocity of 1.5 m/s",
        "feedback": "The slope units simplify to kg, not m/s."
      },
      {
        "id": "b",
        "text": "A mass of 1.5 kg",
        "feedback": "Correct: F=ma, so this slope is m."
      },
      {
        "id": "c",
        "text": "A force of 1.5 N",
        "feedback": "The slope is a ratio, not the force-axis intercept."
      },
      {
        "id": "d",
        "text": "An inverse mass of 1.5 kg⁻¹",
        "feedback": "That interpretation would apply to acceleration versus force."
      }
    ],
    "correct": "b",
    "explanation": "N/(m/s²)=(kg·m/s²)/(m/s²)=kg, and the proportionality constant in F=ma is mass."
  },
  {
    "id": "u2q12",
    "topic": "2.5",
    "prompt": "A block slides down a frictionless 30° incline near Earth. Use g≈10 m/s². What is its acceleration down the incline?",
    "options": [
      {
        "id": "a",
        "text": "5 m/s²",
        "feedback": "Correct: only the downhill component of gravity accelerates it."
      },
      {
        "id": "b",
        "text": "8.66 m/s²",
        "feedback": "This uses the perpendicular cosine component."
      },
      {
        "id": "c",
        "text": "10 m/s²",
        "feedback": "The normal force cancels the perpendicular part of gravity."
      },
      {
        "id": "d",
        "text": "0 m/s²",
        "feedback": "Normal force does not cancel the downhill component."
      }
    ],
    "correct": "a",
    "explanation": "a=mg sin30°/m=g sin30°=5 m/s²."
  },
  {
    "id": "u2q13",
    "topic": "2.6",
    "prompt": "At distance 3R from a spherical planet’s center, compared with at its surface of radius R, gravitational field strength is:",
    "options": [
      {
        "id": "a",
        "text": "1/9 as large",
        "feedback": "Correct: field follows inverse distance squared."
      },
      {
        "id": "b",
        "text": "1/3 as large",
        "feedback": "Gravity has an inverse-square, not inverse-linear, dependence."
      },
      {
        "id": "c",
        "text": "9 times as large",
        "feedback": "Increasing distance weakens the field."
      },
      {
        "id": "d",
        "text": "1/4 as large",
        "feedback": "3R is the stated center distance; do not reinterpret it as altitude 2R in the formula incorrectly."
      }
    ],
    "correct": "a",
    "explanation": "g(3R)/g(R)=R²/(3R)²=1/9."
  },
  {
    "id": "u2q14",
    "topic": "2.6",
    "prompt": "A 50 kg person accelerates upward at 2 m/s² in an elevator. With g≈10 m/s², the scale reads:",
    "options": [
      {
        "id": "a",
        "text": "500 N",
        "feedback": "This would give zero vertical acceleration."
      },
      {
        "id": "b",
        "text": "400 N",
        "feedback": "This would produce downward acceleration."
      },
      {
        "id": "c",
        "text": "600 N",
        "feedback": "Correct: support must exceed gravity to accelerate upward."
      },
      {
        "id": "d",
        "text": "100 N",
        "feedback": "That is net force, not the support force."
      }
    ],
    "correct": "c",
    "explanation": "N−mg=ma gives N=50(10+2)=600 N."
  },
  {
    "id": "u2q15",
    "topic": "2.6",
    "prompt": "A satellite occupant is apparently weightless in circular orbit. Which statement explains this?",
    "options": [
      {
        "id": "a",
        "text": "A real outward force cancels gravity in an inertial frame",
        "feedback": "There is a nonzero inward net force in the inertial frame."
      },
      {
        "id": "b",
        "text": "The occupant’s mass vanishes",
        "feedback": "Mass remains and gravity still acts."
      },
      {
        "id": "c",
        "text": "The gravitational field is exactly zero",
        "feedback": "Gravity supplies orbital acceleration."
      },
      {
        "id": "d",
        "text": "The occupant and spacecraft are both freely falling with negligible support force",
        "feedback": "Correct: apparent weight is associated with support."
      }
    ],
    "correct": "d",
    "explanation": "The occupant and craft share gravitational acceleration. With little contact support, a scale reads nearly zero although gravitational force is not zero."
  },
  {
    "id": "u2q16",
    "topic": "2.7",
    "prompt": "A 4 kg block remains at rest under an 8 N horizontal push. If μs=0.50 and g≈10 m/s², static friction is:",
    "options": [
      {
        "id": "a",
        "text": "8 N",
        "feedback": "Correct: this is the force required for balance, below the 20 N maximum."
      },
      {
        "id": "b",
        "text": "20 N",
        "feedback": "μsN is the maximum, not the actual value in every case."
      },
      {
        "id": "c",
        "text": "0 N",
        "feedback": "A nonzero push requires a balancing force for rest."
      },
      {
        "id": "d",
        "text": "12 N",
        "feedback": "Subtracting the push from the maximum does not give friction."
      }
    ],
    "correct": "a",
    "explanation": "N=40 N and fs,max=20 N. Since 8 N is sufficient to balance the push, actual static friction is 8 N opposite it."
  },
  {
    "id": "u2q17",
    "topic": "2.7",
    "prompt": "A 2 kg block slides right on a level surface with μk=0.20 and no other horizontal force. Use g≈10 m/s². Its acceleration is:",
    "options": [
      {
        "id": "a",
        "text": "2 m/s² right",
        "feedback": "Friction opposes relative sliding."
      },
      {
        "id": "b",
        "text": "2 m/s² left",
        "feedback": "Correct: fk=4 N and a=fk/m=2 m/s² opposite sliding."
      },
      {
        "id": "c",
        "text": "0.2 m/s² left",
        "feedback": "The coefficient is dimensionless and must multiply g here."
      },
      {
        "id": "d",
        "text": "4 m/s² left",
        "feedback": "4 N is friction force; divide by mass to get acceleration."
      }
    ],
    "correct": "b",
    "explanation": "N=mg=20 N; fk=0.20×20=4 N left; a=4/2=2 m/s² left."
  },
  {
    "id": "u2q18",
    "topic": "2.7",
    "prompt": "A block initially at rest on the ground is placed on a belt moving right. While the block slips on the belt, friction on the block points:",
    "options": [
      {
        "id": "a",
        "text": "nowhere, because the block was initially at rest",
        "feedback": "The surfaces have relative motion as soon as they touch."
      },
      {
        "id": "b",
        "text": "left, because friction always opposes motion relative to Earth",
        "feedback": "Relative motion at the contact is what matters."
      },
      {
        "id": "c",
        "text": "right, and the block speeds up",
        "feedback": "Correct: friction opposes the block’s leftward slipping relative to the belt."
      },
      {
        "id": "d",
        "text": "up, because the belt supports the block",
        "feedback": "The normal force supports the block; friction is tangential."
      }
    ],
    "correct": "c",
    "explanation": "The block is slower than the belt, so relative to the belt it slides left. Kinetic friction therefore points right on the block."
  },
  {
    "id": "u2q19",
    "topic": "2.8",
    "prompt": "An ideal spring has k=80 N/m. Its attached block is displaced x=−0.05 m from the relaxed position. The spring force is:",
    "options": [
      {
        "id": "a",
        "text": "+4 N",
        "feedback": "Correct: −kx is positive for negative x."
      },
      {
        "id": "b",
        "text": "−0.000625 N",
        "feedback": "Hooke’s law multiplies k and x, not x/k."
      },
      {
        "id": "c",
        "text": "+16 N",
        "feedback": "Multiply k by deformation; do not divide k by an unrelated factor."
      },
      {
        "id": "d",
        "text": "−4 N",
        "feedback": "Compression to the negative side gives a positive restoring force."
      }
    ],
    "correct": "a",
    "explanation": "Fx=−(80)(−0.05)=+4 N."
  },
  {
    "id": "u2q20",
    "topic": "2.8",
    "prompt": "In a slow stretching experiment, the applied force increases from 2 N at 0.01 m extension to 6 N at 0.03 m extension. The spring constant is:",
    "options": [
      {
        "id": "a",
        "text": "300 N/m",
        "feedback": "Use corresponding changes or a consistent force-to-extension ratio."
      },
      {
        "id": "b",
        "text": "0.005 N/m",
        "feedback": "This is the numerical inverse slope and has the wrong interpretation."
      },
      {
        "id": "c",
        "text": "200 N/m",
        "feedback": "Correct: ΔF/Δx=4/0.02."
      },
      {
        "id": "d",
        "text": "4 N/m",
        "feedback": "The force difference must be divided by the extension difference."
      }
    ],
    "correct": "c",
    "explanation": "For a linear ideal spring, k=(6−2)/(0.03−0.01)=200 N/m."
  },
  {
    "id": "u2q21",
    "topic": "2.9",
    "prompt": "A car rounds a level curve at constant speed. Which statement is correct in the ground frame?",
    "options": [
      {
        "id": "a",
        "text": "An outward force must exceed the inward force",
        "feedback": "The net force is inward for circular motion."
      },
      {
        "id": "b",
        "text": "Its acceleration points toward the center",
        "feedback": "Correct: velocity direction changes continuously."
      },
      {
        "id": "c",
        "text": "Its net force points along its velocity",
        "feedback": "That would change speed rather than produce a purely radial acceleration."
      },
      {
        "id": "d",
        "text": "Its acceleration is zero because speed is constant",
        "feedback": "Acceleration responds to direction as well as speed."
      }
    ],
    "correct": "b",
    "explanation": "Uniform circular motion has a=v²/r inward. On a level road, static friction can provide this inward force."
  },
  {
    "id": "u2q22",
    "topic": "2.9",
    "prompt": "For a 0.4 kg object moving at 5 m/s in a circle of radius 2 m, the required net inward force is:",
    "options": [
      {
        "id": "a",
        "text": "12.5 N",
        "feedback": "That is the numerical acceleration in m/s², before multiplying by mass."
      },
      {
        "id": "b",
        "text": "1 N",
        "feedback": "The speed must be squared."
      },
      {
        "id": "c",
        "text": "5 N",
        "feedback": "Correct: mv²/r=(0.4)(25)/2."
      },
      {
        "id": "d",
        "text": "10 N",
        "feedback": "The radius divides the numerator."
      }
    ],
    "correct": "c",
    "explanation": "ΣFr=mv²/r=(0.4)(5²)/2=5 N."
  },
  {
    "id": "u2q23",
    "topic": "2.9",
    "prompt": "A frictionless banked curve has radius 40 m and bank angle θ with tanθ=0.25. With g≈10 m/s², the speed requiring no friction is:",
    "options": [
      {
        "id": "a",
        "text": "20 m/s",
        "feedback": "This omits the factor tanθ."
      },
      {
        "id": "b",
        "text": "100 m/s",
        "feedback": "100 is v², not v."
      },
      {
        "id": "c",
        "text": "5 m/s",
        "feedback": "Take the square root of the full product 40×10×0.25."
      },
      {
        "id": "d",
        "text": "10 m/s",
        "feedback": "Correct: v=√(rg tanθ)=√100."
      }
    ],
    "correct": "d",
    "explanation": "Divide N sinθ=mv²/r by N cosθ=mg to obtain v²=rg tanθ=100 m²/s²."
  },
  {
    "id": "u2q24",
    "topic": "2.9",
    "prompt": "Two low-mass satellites orbit the same spherical planet in circles. Satellite B has twice A’s orbital radius. TB/TA equals:",
    "options": [
      {
        "id": "a",
        "text": "2√2",
        "feedback": "Correct: period scales as r^(3/2)."
      },
      {
        "id": "b",
        "text": "4",
        "feedback": "That is the inverse-square force scaling denominator, not period scaling."
      },
      {
        "id": "c",
        "text": "2",
        "feedback": "Period is not proportional simply to radius."
      },
      {
        "id": "d",
        "text": "√2",
        "feedback": "This omits one power of radius in the period relation."
      }
    ],
    "correct": "a",
    "explanation": "T²∝r³ implies TB/TA=√(2³)=2√2."
  },
  {
    "id": "u2q25",
    "topic": "2.7",
    "prompt": "Students pull blocks horizontally across a level surface at constant speed; friction is the only other horizontal force. Plotting pulling force vertically against measured normal force horizontally gives a line through the origin. What is the slope?",
    "options": [
      {
        "id": "a",
        "text": "The coefficient of static friction",
        "feedback": "The blocks are already sliding, so this is not the slip threshold."
      },
      {
        "id": "b",
        "text": "The acceleration",
        "feedback": "The acceleration is zero, but the graph can have nonzero slope."
      },
      {
        "id": "c",
        "text": "The block mass",
        "feedback": "The graph is force versus force, so its slope is dimensionless."
      },
      {
        "id": "d",
        "text": "The coefficient of kinetic friction",
        "feedback": "Correct: constant speed gives Fpull=fk=μkN."
      }
    ],
    "correct": "d",
    "explanation": "At constant velocity the horizontal forces balance. The equation of the graph is Fpull=μkN, making μk the dimensionless slope."
  }
];
