window.VECTORLAB_CONFIG = {"unit":3,"diagnosticIds":["u3q2","u3q4","u3q6","u3q8","u3q9","u3q13","u3q17","u3q18","u3q23","u3q25"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u3q1",
    "topic": "3.1",
    "prompt": "A 3 kg cart moves at −4 m/s. Its translational kinetic energy is:",
    "options": [
      {
        "id": "a",
        "text": "24 J",
        "feedback": "Correct: kinetic energy uses speed squared and is nonnegative."
      },
      {
        "id": "b",
        "text": "12 J",
        "feedback": "This is the magnitude of mv, not ½mv²."
      },
      {
        "id": "c",
        "text": "48 J",
        "feedback": "The factor of one half is required."
      },
      {
        "id": "d",
        "text": "−24 J",
        "feedback": "A negative velocity does not make kinetic energy negative."
      }
    ],
    "correct": "a",
    "explanation": "K=½(3)(−4)²=24 J. The energy does not encode the cart’s leftward direction."
  },
  {
    "id": "u3q2",
    "topic": "3.1",
    "prompt": "A cart’s mass doubles and its speed triples. Its kinetic energy changes by what factor?",
    "options": [
      {
        "id": "a",
        "text": "6",
        "feedback": "Speed contributes quadratically, not linearly."
      },
      {
        "id": "b",
        "text": "9",
        "feedback": "This omits the doubled mass."
      },
      {
        "id": "c",
        "text": "12",
        "feedback": "The velocity ratio must be squared, giving 9."
      },
      {
        "id": "d",
        "text": "18",
        "feedback": "Correct: combine a factor of 2 in mass with 3² in speed."
      }
    ],
    "correct": "d",
    "explanation": "Knew/Kold=(2)(3²)=18."
  },
  {
    "id": "u3q3",
    "topic": "3.1",
    "prompt": "Two carts have the same kinetic energy. Cart B has four times cart A’s mass. What is vB/vA?",
    "options": [
      {
        "id": "a",
        "text": "4",
        "feedback": "This reverses and overstates the mass dependence."
      },
      {
        "id": "b",
        "text": "1/4",
        "feedback": "That would follow from equal momentum, not equal kinetic energy."
      },
      {
        "id": "c",
        "text": "2",
        "feedback": "The heavier cart must be slower at equal K."
      },
      {
        "id": "d",
        "text": "1/2",
        "feedback": "Correct: equal K implies speed scales as inverse square root of mass."
      }
    ],
    "correct": "d",
    "explanation": "½mAvA²=½(4mA)vB² gives vA²=4vB² and vB/vA=1/2."
  },
  {
    "id": "u3q4",
    "topic": "3.1",
    "prompt": "A 2 kg bag is at rest inside a train moving at 5 m/s relative to the ground. Its kinetic energies in the train and ground frames are respectively:",
    "options": [
      {
        "id": "a",
        "text": "25 J and 25 J",
        "feedback": "The bag has zero velocity relative to the train."
      },
      {
        "id": "b",
        "text": "25 J and 0 J",
        "feedback": "This swaps the two frames."
      },
      {
        "id": "c",
        "text": "0 J and 25 J",
        "feedback": "Correct: each frame uses its own measured velocity."
      },
      {
        "id": "d",
        "text": "0 J and 10 J",
        "feedback": "10 is the ground-frame momentum magnitude, not kinetic energy."
      }
    ],
    "correct": "c",
    "explanation": "In the train frame v=0. In the ground frame K=½(2)(5²)=25 J."
  },
  {
    "id": "u3q5",
    "topic": "3.1",
    "prompt": "For one object, which graph is a straight line through the origin whose slope is half its mass?",
    "options": [
      {
        "id": "a",
        "text": "K versus v²",
        "feedback": "Correct: K=(m/2)v² is linear in v²."
      },
      {
        "id": "b",
        "text": "v versus K",
        "feedback": "Speed is proportional to √K."
      },
      {
        "id": "c",
        "text": "K versus 1/v",
        "feedback": "This variable does not linearize the equation."
      },
      {
        "id": "d",
        "text": "K versus v",
        "feedback": "K is quadratic in speed."
      }
    ],
    "correct": "a",
    "explanation": "Treat v² as the horizontal variable. Its coefficient in K=½mv² is m/2, with units kg."
  },
  {
    "id": "u3q6",
    "topic": "3.2",
    "prompt": "A 10 N force acts at 60° above a horizontal displacement of 3 m. What work does this force do?",
    "options": [
      {
        "id": "a",
        "text": "15 J",
        "feedback": "Correct: use the component parallel to displacement."
      },
      {
        "id": "b",
        "text": "26 J",
        "feedback": "Using sine selects the perpendicular component for this stated angle."
      },
      {
        "id": "c",
        "text": "0 J",
        "feedback": "The force has a nonzero horizontal component."
      },
      {
        "id": "d",
        "text": "30 J",
        "feedback": "That assumes the force is parallel to displacement."
      }
    ],
    "correct": "a",
    "explanation": "W=FΔx cos60°=(10)(3)(0.5)=15 J."
  },
  {
    "id": "u3q7",
    "topic": "3.2",
    "prompt": "A satellite moves in a circular orbit at constant speed. What work does gravity do over a quarter orbit?",
    "options": [
      {
        "id": "a",
        "text": "0 J",
        "feedback": "Correct: gravity is perpendicular to motion throughout the circular path."
      },
      {
        "id": "b",
        "text": "Negative work because gravity points inward",
        "feedback": "Work sign depends on force relative to displacement, not inward versus outward alone."
      },
      {
        "id": "c",
        "text": "An unknown nonzero amount because mass is missing",
        "feedback": "The perpendicular geometry makes work zero regardless of mass."
      },
      {
        "id": "d",
        "text": "Positive work because gravity causes motion",
        "feedback": "Changing velocity direction need not change kinetic energy."
      }
    ],
    "correct": "a",
    "explanation": "The gravitational force is radial while displacement is tangential at every instant. Thus Wg=0 and K remains constant."
  },
  {
    "id": "u3q8",
    "topic": "3.2",
    "prompt": "A net force is constant at +6 N from x=0 to 2 m and −2 N from x=2 to 5 m. A cart travels through both intervals to the right. The net work is:",
    "options": [
      {
        "id": "a",
        "text": "12 J",
        "feedback": "This ignores the final negative-force interval."
      },
      {
        "id": "b",
        "text": "18 J",
        "feedback": "Areas below the force axis are negative."
      },
      {
        "id": "c",
        "text": "−6 J",
        "feedback": "This counts only the final interval."
      },
      {
        "id": "d",
        "text": "6 J",
        "feedback": "Correct: 12 J of positive work and −6 J of negative work sum to 6 J."
      }
    ],
    "correct": "d",
    "explanation": "Wnet=(6)(2)+(−2)(3)=6 J."
  },
  {
    "id": "u3q9",
    "topic": "3.2",
    "prompt": "A 2 kg cart slows from 5 m/s to 3 m/s. The net work done on it is:",
    "options": [
      {
        "id": "a",
        "text": "−16 J",
        "feedback": "Correct: final kinetic energy is 16 J less than initial."
      },
      {
        "id": "b",
        "text": "−4 J",
        "feedback": "Use the difference of squared speeds, not the speed difference alone."
      },
      {
        "id": "c",
        "text": "−25 J",
        "feedback": "The cart still has 9 J of final kinetic energy."
      },
      {
        "id": "d",
        "text": "16 J",
        "feedback": "Slowing requires negative net work."
      }
    ],
    "correct": "a",
    "explanation": "Wnet=½(2)(3²−5²)=9−25=−16 J."
  },
  {
    "id": "u3q10",
    "topic": "3.2",
    "prompt": "A block slides a distance L on a level rough surface. In a second trial it takes a route of length 2L between the same endpoints, with the same constant friction magnitude. Friction’s work in the second trial is:",
    "options": [
      {
        "id": "a",
        "text": "Twice as negative",
        "feedback": "Correct: friction work is −fk times path length for this sliding model."
      },
      {
        "id": "b",
        "text": "Zero because the endpoints are unchanged",
        "feedback": "That conclusion applies to conservative work on a closed path, not friction."
      },
      {
        "id": "c",
        "text": "Twice as positive",
        "feedback": "Friction opposes sliding in both trials."
      },
      {
        "id": "d",
        "text": "The same",
        "feedback": "Friction is path-dependent, unlike a conservative force."
      }
    ],
    "correct": "a",
    "explanation": "For constant kinetic friction on a stationary surface, Wf=−fkL. Doubling the sliding distance doubles the negative work."
  },
  {
    "id": "u3q11",
    "topic": "3.3",
    "prompt": "A 2 kg object is raised 0.7 m near Earth. Using g≈10 m/s², the object–Earth gravitational potential-energy change is:",
    "options": [
      {
        "id": "a",
        "text": "7 J",
        "feedback": "This omits the factor of mass."
      },
      {
        "id": "b",
        "text": "−14 J",
        "feedback": "Raising the object increases gravitational potential energy."
      },
      {
        "id": "c",
        "text": "1.4 J",
        "feedback": "This omits the gravitational field strength."
      },
      {
        "id": "d",
        "text": "14 J",
        "feedback": "Correct: ΔUg=mgΔy."
      }
    ],
    "correct": "d",
    "explanation": "ΔUg=(2)(10)(0.7)=+14 J."
  },
  {
    "id": "u3q12",
    "topic": "3.3",
    "prompt": "An ideal spring stores 3 J at deformation x. What energy does it store at deformation −2x?",
    "options": [
      {
        "id": "a",
        "text": "−12 J",
        "feedback": "Elastic energy is nonnegative with zero at relaxed length."
      },
      {
        "id": "b",
        "text": "12 J",
        "feedback": "Correct: the sign disappears on squaring and the magnitude doubles."
      },
      {
        "id": "c",
        "text": "6 J",
        "feedback": "Energy scales with deformation squared."
      },
      {
        "id": "d",
        "text": "3 J",
        "feedback": "Only reversing x without changing its magnitude would preserve energy."
      }
    ],
    "correct": "b",
    "explanation": "Us,new/Us,old=(−2x)²/x²=4, so Us,new=12 J."
  },
  {
    "id": "u3q13",
    "topic": "3.3",
    "prompt": "Two spherical masses have potential energy −80 J at separation r with zero at infinity. What is their potential energy at 2r?",
    "options": [
      {
        "id": "a",
        "text": "−40 J",
        "feedback": "Correct: Ug is proportional to −1/r."
      },
      {
        "id": "b",
        "text": "+40 J",
        "feedback": "The energy remains below its zero at infinity."
      },
      {
        "id": "c",
        "text": "−20 J",
        "feedback": "That incorrectly uses the inverse-square force dependence for energy."
      },
      {
        "id": "d",
        "text": "−160 J",
        "feedback": "Increasing separation makes gravitational energy less negative."
      }
    ],
    "correct": "a",
    "explanation": "Ug(2r)=−GmM/(2r)=½Ug(r)=−40 J."
  },
  {
    "id": "u3q14",
    "topic": "3.3",
    "prompt": "A student changes the zero of gravitational potential energy so both initial and final Ug values increase by 100 J. The speed predicted by a consistent conservation equation:",
    "options": [
      {
        "id": "a",
        "text": "decreases because potential energy is larger",
        "feedback": "The differences, not arbitrary absolute values, determine motion."
      },
      {
        "id": "b",
        "text": "is unchanged",
        "feedback": "Correct: the constant cancels from the initial–final difference."
      },
      {
        "id": "c",
        "text": "increases because more energy was added physically",
        "feedback": "Changing a reference value is not an energy transfer."
      },
      {
        "id": "d",
        "text": "cannot be predicted without knowing the zero exactly",
        "feedback": "Any consistent zero yields the same physical prediction."
      }
    ],
    "correct": "b",
    "explanation": "Adding the same 100 J to both sides of the energy equation cancels. ΔUg and the predicted ΔK remain unchanged."
  },
  {
    "id": "u3q15",
    "topic": "3.3",
    "prompt": "Three identical point masses have pair separations r, r, and 2r. Their total gravitational potential energy, with zero at infinite separation, is:",
    "options": [
      {
        "id": "a",
        "text": "−(3/2)Gm²/r",
        "feedback": "Two pairs are separated by r, not only one."
      },
      {
        "id": "b",
        "text": "−Gm²/(4r)",
        "feedback": "Pair energies must be added; distances are not added into one denominator."
      },
      {
        "id": "c",
        "text": "−(5/2)Gm²/r",
        "feedback": "Correct: sum the three distinct pairs once."
      },
      {
        "id": "d",
        "text": "−5Gm²/r",
        "feedback": "This counts each pair twice."
      }
    ],
    "correct": "c",
    "explanation": "Utotal=−Gm²/r−Gm²/r−Gm²/(2r)=−(5/2)Gm²/r."
  },
  {
    "id": "u3q16",
    "topic": "3.4",
    "prompt": "A block is released from rest at height 1.8 m above a smooth track bottom. Use g≈10 m/s² and neglect rotational motion. Its speed at the bottom is:",
    "options": [
      {
        "id": "a",
        "text": "18 m/s",
        "feedback": "18 is the numerical energy per mass in J/kg, not speed."
      },
      {
        "id": "b",
        "text": "3 m/s",
        "feedback": "The factor of 2 from kinetic energy is needed."
      },
      {
        "id": "c",
        "text": "6 m/s",
        "feedback": "Correct: mgh=½mv² gives v=√(2gh)."
      },
      {
        "id": "d",
        "text": "It depends on block mass",
        "feedback": "Mass cancels in this ideal energy conversion."
      }
    ],
    "correct": "c",
    "explanation": "v=√[2(10)(1.8)]=√36=6 m/s."
  },
  {
    "id": "u3q17",
    "topic": "3.4",
    "prompt": "A system begins with 10 J of mechanical energy. An external agent does +4 J of work, and 3 J is converted from mechanical to thermal energy. Its final mechanical energy is:",
    "options": [
      {
        "id": "a",
        "text": "7 J",
        "feedback": "This ignores the positive external work."
      },
      {
        "id": "b",
        "text": "11 J",
        "feedback": "Correct: 10+4−3=11 J."
      },
      {
        "id": "c",
        "text": "14 J",
        "feedback": "This ignores the mechanical energy converted to thermal energy."
      },
      {
        "id": "d",
        "text": "17 J",
        "feedback": "Thermal conversion reduces the mechanical portion."
      }
    ],
    "correct": "b",
    "explanation": "Ei+Wexternal=Ef+Ediss gives Ef=10+4−3=11 J."
  },
  {
    "id": "u3q18",
    "topic": "3.4",
    "prompt": "A moving block compresses an ideal spring on a frictionless horizontal track. At maximum compression, which statement must be true?",
    "options": [
      {
        "id": "a",
        "text": "The spring force is zero",
        "feedback": "A compressed spring exerts a restoring force."
      },
      {
        "id": "b",
        "text": "The block’s speed is zero, but its acceleration need not be zero",
        "feedback": "Correct: spring force remains nonzero at a nonzero compression."
      },
      {
        "id": "c",
        "text": "Both kinetic and spring energies are zero",
        "feedback": "Initial kinetic energy has become spring energy."
      },
      {
        "id": "d",
        "text": "The block is in static equilibrium",
        "feedback": "An instantaneous turning point does not imply force balance."
      }
    ],
    "correct": "b",
    "explanation": "At the turning point v=0 and K=0. The stored Us=½kx² corresponds to a nonzero force Fx=−kx, so the block accelerates away from maximum compression."
  },
  {
    "id": "u3q19",
    "topic": "3.4",
    "prompt": "A 1 kg block reaches a spring with 8 J of kinetic energy. The horizontal section is frictionless and k=400 N/m. Maximum compression is:",
    "options": [
      {
        "id": "a",
        "text": "0.40 m",
        "feedback": "That compression would store 32 J."
      },
      {
        "id": "b",
        "text": "0.20 m",
        "feedback": "Correct: ½kx²=8 J."
      },
      {
        "id": "c",
        "text": "0.10 m",
        "feedback": "That compression would store only 2 J."
      },
      {
        "id": "d",
        "text": "0.04 m",
        "feedback": "0.04 m² is x², not x."
      }
    ],
    "correct": "b",
    "explanation": "x=√(2K/k)=√(16/400)=√0.04=0.20 m."
  },
  {
    "id": "u3q20",
    "topic": "3.4",
    "prompt": "For a falling ball, one student includes Earth in the system and another selects only the ball. Which consistent descriptions predict the same speed?",
    "options": [
      {
        "id": "a",
        "text": "The ball-only system conserves its kinetic energy while falling",
        "feedback": "Gravity does positive work and increases the ball’s K."
      },
      {
        "id": "b",
        "text": "Neither includes gravity because total energy is conserved",
        "feedback": "The energy conversion or transfer must be represented."
      },
      {
        "id": "c",
        "text": "Decrease in gravitational potential energy for the first; positive gravitational work for the second",
        "feedback": "Correct: the interaction is internal in one account and external in the other."
      },
      {
        "id": "d",
        "text": "Both include gravitational work and the same decrease in Ug",
        "feedback": "This double counts the same interaction in the ball-only description."
      }
    ],
    "correct": "c",
    "explanation": "The first uses ΔK=−ΔUg. The second uses ΔK=Wg. For the same fall, Wg=−ΔUg, yielding identical ΔK."
  },
  {
    "id": "u3q21",
    "topic": "3.5",
    "prompt": "A lift transfers 600 J of useful mechanical energy in 3 s. Its average useful power is:",
    "options": [
      {
        "id": "a",
        "text": "1800 W",
        "feedback": "Multiplying by time gives the wrong dimensions."
      },
      {
        "id": "b",
        "text": "200 W",
        "feedback": "Correct: power is energy divided by time."
      },
      {
        "id": "c",
        "text": "600 W",
        "feedback": "This ignores the stated duration."
      },
      {
        "id": "d",
        "text": "0.005 W",
        "feedback": "This inverts energy divided by time."
      }
    ],
    "correct": "b",
    "explanation": "Pavg=600 J/3 s=200 J/s=200 W."
  },
  {
    "id": "u3q22",
    "topic": "3.5",
    "prompt": "A 50 N horizontal force pulls an object moving at 4 m/s in the same direction. The instantaneous power supplied by this force is:",
    "options": [
      {
        "id": "a",
        "text": "0 W",
        "feedback": "Parallel force and velocity produce maximum positive power, not zero."
      },
      {
        "id": "b",
        "text": "50 W",
        "feedback": "Force alone is not an energy rate."
      },
      {
        "id": "c",
        "text": "12.5 W",
        "feedback": "F/v is not power."
      },
      {
        "id": "d",
        "text": "200 W",
        "feedback": "Correct: P=Fv for parallel force and velocity."
      }
    ],
    "correct": "d",
    "explanation": "P=Fv=(50 N)(4 m/s)=200 W."
  },
  {
    "id": "u3q23",
    "topic": "3.5",
    "prompt": "A motor’s useful power is constant at 80 W for 2 s, then increases linearly from 80 W to 120 W during the next 2 s. What useful energy is transferred?",
    "options": [
      {
        "id": "a",
        "text": "400 J",
        "feedback": "Using the final power over the second interval overestimates its area."
      },
      {
        "id": "b",
        "text": "200 J",
        "feedback": "That is the second interval’s energy only."
      },
      {
        "id": "c",
        "text": "320 J",
        "feedback": "This ignores the power increase."
      },
      {
        "id": "d",
        "text": "360 J",
        "feedback": "Correct: add a rectangle and a trapezoid under the power graph."
      }
    ],
    "correct": "d",
    "explanation": "E=(80)(2)+[(80+120)/2](2)=160+200=360 J."
  },
  {
    "id": "u3q24",
    "topic": "3.5",
    "prompt": "An ideal drive delivers constant positive mechanical power P at nonzero speed. If its speed doubles, its force in the direction of motion:",
    "options": [
      {
        "id": "a",
        "text": "stays constant",
        "feedback": "At constant force, doubling speed would double power."
      },
      {
        "id": "b",
        "text": "doubles",
        "feedback": "That would be constant-force power growth, not constant power."
      },
      {
        "id": "c",
        "text": "halves",
        "feedback": "Correct: F=P/v."
      },
      {
        "id": "d",
        "text": "quadruples",
        "feedback": "The kinetic-energy speed square does not determine this force ratio."
      }
    ],
    "correct": "c",
    "explanation": "P=Fv. Holding P fixed while replacing v by 2v requires Fnew=Fold/2."
  },
  {
    "id": "u3q25",
    "topic": "3.4",
    "prompt": "Students release a cart from rest at several heights h on a smooth ramp and measure speed v at the bottom. Neglect wheel rotational inertia and all dissipative losses. Which graph tests the prediction v²=2gh most directly?",
    "options": [
      {
        "id": "a",
        "text": "v versus 1/h, with slope g",
        "feedback": "This does not linearize the energy prediction."
      },
      {
        "id": "b",
        "text": "v² versus h², with slope 2g",
        "feedback": "Energy depends on height, not height squared."
      },
      {
        "id": "c",
        "text": "v² versus h, with slope 2g",
        "feedback": "Correct: this linearization connects the measured quantities directly."
      },
      {
        "id": "d",
        "text": "v versus h, with slope 2g",
        "feedback": "The v-versus-h relation is a square root."
      }
    ],
    "correct": "c",
    "explanation": "From mgh=½mv², v²=2gh. Plotting v² vertically against h horizontally gives a predicted straight line through the origin with slope 2g, in m/s²."
  }
];
