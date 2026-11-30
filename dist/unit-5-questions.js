window.VECTORLAB_CONFIG = {"unit":5,"diagnosticIds":["u5q2","u5q3","u5q5","u5q7","u5q10","u5q14","u5q17","u5q18","u5q22","u5q25"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u5q1",
    "topic": "5.1",
    "prompt": "A wheel turns through 2.5 revolutions counterclockwise without reversing. Taking counterclockwise positive, what is its angular displacement?",
    "options": [
      {
        "id": "a",
        "text": "+2.5π rad",
        "feedback": "This uses π rad per revolution; one revolution is 2π rad."
      },
      {
        "id": "b",
        "text": "+π rad",
        "feedback": "This describes the final orientation relative to the start but omits two full turns."
      },
      {
        "id": "c",
        "text": "+5π rad",
        "feedback": "Correct: each revolution contributes 2π rad."
      },
      {
        "id": "d",
        "text": "−5π rad",
        "feedback": "The magnitude is right, but counterclockwise was defined positive."
      }
    ],
    "correct": "c",
    "explanation": "Δθ = 2.5(2π) = +5π rad. Displacement tracks all completed turns, not only the final orientation."
  },
  {
    "id": "u5q2",
    "topic": "5.1",
    "prompt": "A rotor has ωi = −8 rad/s and constant α = +2 rad/s². Its motion during the first 3 s is described by which choice?",
    "options": [
      {
        "id": "a",
        "text": "It reverses within 3 s",
        "feedback": "It would reach ω = 0 after 4 s, after the stated interval."
      },
      {
        "id": "b",
        "text": "Clockwise and slowing down",
        "feedback": "Correct: ω rises from −8 to −2 rad/s, so its magnitude decreases."
      },
      {
        "id": "c",
        "text": "Clockwise and speeding up",
        "feedback": "Positive α opposes the initially negative angular velocity, decreasing its magnitude here."
      },
      {
        "id": "d",
        "text": "Counterclockwise and speeding up",
        "feedback": "Negative ω indicates clockwise rotation under the usual positive-counterclockwise convention."
      }
    ],
    "correct": "b",
    "explanation": "ωf = −8 + 2(3) = −2 rad/s. The sign remains clockwise and the angular speed falls from 8 to 2 rad/s."
  },
  {
    "id": "u5q3",
    "topic": "5.1",
    "prompt": "An ω–t graph rises linearly from 2 rad/s at t = 0 to 8 rad/s at t = 3 s. What is the angular displacement during that interval?",
    "options": [
      {
        "id": "a",
        "text": "15 rad",
        "feedback": "Correct: the trapezoid area is average angular velocity times time."
      },
      {
        "id": "b",
        "text": "6 rad",
        "feedback": "This is the change in angular velocity numerically, not a graph area."
      },
      {
        "id": "c",
        "text": "9 rad",
        "feedback": "This triangular area omits the initial 2 rad/s contribution."
      },
      {
        "id": "d",
        "text": "24 rad",
        "feedback": "This treats the final angular velocity as constant over the entire interval."
      }
    ],
    "correct": "a",
    "explanation": "Δθ = [(2 + 8)/2](3) = 15 rad. Equivalently, the rectangle contributes 6 rad and the triangle 9 rad."
  },
  {
    "id": "u5q4",
    "topic": "5.1",
    "prompt": "At one instant a θ–t graph is increasing but concave downward. Which pair of signs is correct?",
    "options": [
      {
        "id": "a",
        "text": "ω > 0 and α < 0",
        "feedback": "Correct: positive slope gives positive ω; decreasing slope gives negative α."
      },
      {
        "id": "b",
        "text": "ω = 0 and α < 0",
        "feedback": "The graph is increasing at this instant, so its slope is not zero."
      },
      {
        "id": "c",
        "text": "ω < 0 and α < 0",
        "feedback": "An increasing θ graph has positive slope, so ω is positive."
      },
      {
        "id": "d",
        "text": "ω > 0 and α > 0",
        "feedback": "Concave downward means the slope is decreasing, giving negative α."
      }
    ],
    "correct": "a",
    "explanation": "Angular velocity is the slope of θ–t and angular acceleration describes how that slope changes. The rotor is moving positively while slowing."
  },
  {
    "id": "u5q5",
    "topic": "5.2",
    "prompt": "Two dots are fixed to the same rigid disk at radii r and 3r. The disk rotates with nonzero angular speed. Which statement is true?",
    "options": [
      {
        "id": "a",
        "text": "The outer dot has nine times the linear speed.",
        "feedback": "Tangential speed is proportional to radius, not its square."
      },
      {
        "id": "b",
        "text": "The outer dot takes three times as long for one revolution.",
        "feedback": "Both dots complete each revolution together because they are fixed on the same disk."
      },
      {
        "id": "c",
        "text": "The dots share angular speed, and the outer dot has three times the linear speed.",
        "feedback": "Correct: common ω and v = r|ω| give the stated ratio."
      },
      {
        "id": "d",
        "text": "The dots share linear speed, and the outer dot has three times the angular speed.",
        "feedback": "Rigid rotation shares angular speed, not tangential speed."
      }
    ],
    "correct": "c",
    "explanation": "Every point on a rigid disk has the same angular motion. With v = r|ω|, the speed ratio is 3r/r = 3."
  },
  {
    "id": "u5q6",
    "topic": "5.2",
    "prompt": "A rim point on a 0.25 m radius wheel has tangential acceleration 1.5 m/s². What is the wheel’s angular acceleration magnitude?",
    "options": [
      {
        "id": "a",
        "text": "6.0 rad/s²",
        "feedback": "Correct: 1.5/0.25 = 6.0."
      },
      {
        "id": "b",
        "text": "0.375 rad/s²",
        "feedback": "This multiplies at by radius; α = at/r."
      },
      {
        "id": "c",
        "text": "24 rad/s²",
        "feedback": "Dividing by r² would not implement at = rα."
      },
      {
        "id": "d",
        "text": "Cannot be known without ω",
        "feedback": "Tangential acceleration depends on α and r; ω is needed for the inward component only."
      }
    ],
    "correct": "a",
    "explanation": "at = r|α| gives |α| = 1.5/0.25 = 6.0 rad/s²."
  },
  {
    "id": "u5q7",
    "topic": "5.2",
    "prompt": "A wheel rotates at a constant nonzero angular velocity. Which statement about a rim point is correct?",
    "options": [
      {
        "id": "a",
        "text": "Its total acceleration is zero.",
        "feedback": "Its velocity direction continually changes, requiring inward acceleration."
      },
      {
        "id": "b",
        "text": "Its angular acceleration equals its centripetal acceleration.",
        "feedback": "These quantities have different dimensions and describe different changes."
      },
      {
        "id": "c",
        "text": "It has only tangential acceleration.",
        "feedback": "Constant speed gives zero tangential acceleration."
      },
      {
        "id": "d",
        "text": "It has inward acceleration but zero tangential acceleration.",
        "feedback": "Correct: α = 0 while ac = rω² is nonzero."
      }
    ],
    "correct": "d",
    "explanation": "Constant ω implies at = rα = 0. The point still moves in a circle, so ac = rω² is directed inward."
  },
  {
    "id": "u5q8",
    "topic": "5.2",
    "prompt": "A belt without slip links pulleys of radii 0.12 m and 0.36 m. The small pulley rotates at 9 rad/s. What is the large pulley’s angular speed?",
    "options": [
      {
        "id": "a",
        "text": "9 rad/s",
        "feedback": "No slip makes rim speeds equal; angular speeds differ when radii differ."
      },
      {
        "id": "b",
        "text": "27 rad/s",
        "feedback": "The larger radius requires less angular speed for the same rim speed."
      },
      {
        "id": "c",
        "text": "1 rad/s",
        "feedback": "The radius ratio is three, not nine."
      },
      {
        "id": "d",
        "text": "3 rad/s",
        "feedback": "Correct: 0.12(9) = 0.36ωlarge."
      }
    ],
    "correct": "d",
    "explanation": "The shared belt speed is 1.08 m/s, so ωlarge = 1.08/0.36 = 3 rad/s."
  },
  {
    "id": "u5q9",
    "topic": "5.3",
    "prompt": "A 15 N force acts 0.40 m from a pivot at 30° to the outward radial direction. What is the torque magnitude?",
    "options": [
      {
        "id": "a",
        "text": "6.0 N·m",
        "feedback": "This would apply to a tangential force at 90°, not the stated 30°."
      },
      {
        "id": "b",
        "text": "3.0 N·m",
        "feedback": "Correct: 0.40(15)sin 30° = 3.0."
      },
      {
        "id": "c",
        "text": "5.2 N·m",
        "feedback": "Using cosine here selects the radial component; the given angle is from the radial direction."
      },
      {
        "id": "d",
        "text": "37.5 N·m",
        "feedback": "Torque multiplies force by perpendicular lever arm, rather than dividing by radius."
      }
    ],
    "correct": "b",
    "explanation": "The perpendicular force component is 15 sin 30° = 7.5 N. Multiplying by 0.40 m gives 3.0 N·m."
  },
  {
    "id": "u5q10",
    "topic": "5.3",
    "prompt": "A horizontal bar is pivoted at its center. An upward force F is applied at the left end a distance r from the pivot, and an equal downward force F at the right end. Taking counterclockwise positive, what is the net torque?",
    "options": [
      {
        "id": "a",
        "text": "−2Fr",
        "feedback": "Correct: both forces tend to turn the bar clockwise."
      },
      {
        "id": "b",
        "text": "+2Fr",
        "feedback": "The two torque magnitudes add, but the stated force positions produce clockwise tendency."
      },
      {
        "id": "c",
        "text": "−Fr",
        "feedback": "This counts only one of the two equal torque contributions."
      },
      {
        "id": "d",
        "text": "0",
        "feedback": "The forces cancel in translation, but their rotational tendencies reinforce."
      }
    ],
    "correct": "a",
    "explanation": "Left-up and right-down each create clockwise torque −Fr about the center, so τnet = −Fr − Fr = −2Fr."
  },
  {
    "id": "u5q11",
    "topic": "5.3",
    "prompt": "Which force necessarily produces zero torque about a chosen pivot?",
    "options": [
      {
        "id": "a",
        "text": "A force opposite the object’s velocity",
        "feedback": "A braking force can produce substantial torque."
      },
      {
        "id": "b",
        "text": "A horizontal force",
        "feedback": "A horizontal force can have a nonzero vertical lever arm."
      },
      {
        "id": "c",
        "text": "A force exerted far from the pivot",
        "feedback": "Distance alone does not determine torque; the line of action matters."
      },
      {
        "id": "d",
        "text": "A force whose line of action passes through the pivot",
        "feedback": "Correct: its perpendicular lever arm is zero."
      }
    ],
    "correct": "d",
    "explanation": "|τ| = Fℓ. Only a zero perpendicular lever arm makes the torque necessarily zero for a nonzero force."
  },
  {
    "id": "u5q12",
    "topic": "5.3",
    "prompt": "A student pulls on a door with a force sensor. To test torque’s dependence on lever arm while keeping force fixed, which measurement should be used as the independent variable?",
    "options": [
      {
        "id": "a",
        "text": "Distance from the handle to the free edge",
        "feedback": "The rotation axis is the hinge, not the free edge."
      },
      {
        "id": "b",
        "text": "Perpendicular distance from the hinge axis to the pull’s line of action",
        "feedback": "Correct: this is the lever arm in τ = Fℓ."
      },
      {
        "id": "c",
        "text": "Distance the sensor moves during the pull",
        "feedback": "That displacement is relevant to work, not the static lever arm."
      },
      {
        "id": "d",
        "text": "The length of the entire door",
        "feedback": "The whole door length need not equal the force’s lever arm."
      }
    ],
    "correct": "b",
    "explanation": "Holding F fixed makes torque proportional to the perpendicular lever arm. Measuring merely hinge-to-handle distance works only when the pull remains perpendicular to that radius."
  },
  {
    "id": "u5q13",
    "topic": "5.4",
    "prompt": "A massless rod carries two point masses, 2.0 kg at 0.30 m and 1.0 kg at 0.40 m from a fixed axis perpendicular to the rod. What is the rotational inertia?",
    "options": [
      {
        "id": "a",
        "text": "0.02 kg·m²",
        "feedback": "Inertia contributions are nonnegative and add even if masses lie on opposite sides."
      },
      {
        "id": "b",
        "text": "0.25 kg·m²",
        "feedback": "This sums the squared radii without including the 2.0 kg mass correctly."
      },
      {
        "id": "c",
        "text": "1.0 kg·m²",
        "feedback": "This sums mr rather than mr² and gives the wrong dimensions."
      },
      {
        "id": "d",
        "text": "0.34 kg·m²",
        "feedback": "Correct: 2.0(0.30²) + 1.0(0.40²) = 0.34."
      }
    ],
    "correct": "d",
    "explanation": "I = Σmr² = 0.18 + 0.16 = 0.34 kg·m². Which side of the axis a mass occupies does not change its squared-distance contribution."
  },
  {
    "id": "u5q14",
    "topic": "5.4",
    "prompt": "A body of mass 4.0 kg has Icm = 0.50 kg·m². Find its inertia about a parallel axis 0.25 m from the center-of-mass axis.",
    "options": [
      {
        "id": "a",
        "text": "1.50 kg·m²",
        "feedback": "The shift term is Md², not Md."
      },
      {
        "id": "b",
        "text": "0.75 kg·m²",
        "feedback": "Correct: 0.50 + 4.0(0.25²) = 0.75."
      },
      {
        "id": "c",
        "text": "0.25 kg·m²",
        "feedback": "A parallel shift away from the CM increases inertia; it does not subtract Md²."
      },
      {
        "id": "d",
        "text": "0.50 kg·m²",
        "feedback": "Inertia changes when a parallel axis moves away from the center of mass."
      }
    ],
    "correct": "b",
    "explanation": "I = Icm + Md² = 0.50 + 0.25 = 0.75 kg·m². The axes are explicitly parallel, so the theorem applies."
  },
  {
    "id": "u5q15",
    "topic": "5.4",
    "prompt": "A thin hoop and uniform solid disk have equal M and R. About central axes perpendicular to their faces, their supplied inertias are MR² and ½MR². Equal net torques are applied. Which statement is correct?",
    "options": [
      {
        "id": "a",
        "text": "The disk has four times the hoop’s α.",
        "feedback": "The supplied inertia ratio is two, not four."
      },
      {
        "id": "b",
        "text": "Both have equal α because their masses match.",
        "feedback": "Angular response depends on inertia, including mass distribution."
      },
      {
        "id": "c",
        "text": "The disk has twice the hoop’s α.",
        "feedback": "Correct: halving I doubles α for equal net torque."
      },
      {
        "id": "d",
        "text": "The hoop has twice the disk’s α.",
        "feedback": "The hoop has greater inertia, so its angular acceleration is smaller."
      }
    ],
    "correct": "c",
    "explanation": "αdisk/αhoop = Ihoop/Idisk = MR²/(½MR²) = 2."
  },
  {
    "id": "u5q16",
    "topic": "5.4",
    "prompt": "A rotor consists of a fixed base and two equal point masses m positioned symmetrically at variable radius r. Which graph should be linear if the base inertia is constant?",
    "options": [
      {
        "id": "a",
        "text": "I versus r² with slope 2m",
        "feedback": "Correct: I = Ibase + 2mr²."
      },
      {
        "id": "b",
        "text": "I² versus r",
        "feedback": "Squaring I does not linearize Ibase + 2mr²."
      },
      {
        "id": "c",
        "text": "I versus 1/r",
        "feedback": "Inertia grows with squared radius, not inverse radius."
      },
      {
        "id": "d",
        "text": "I versus r with zero intercept",
        "feedback": "The movable masses contribute 2mr²; dependence on r is quadratic and the base adds an intercept."
      }
    ],
    "correct": "a",
    "explanation": "Plotting I against r² converts the model into a straight line. The slope is 2m and the intercept is Ibase."
  },
  {
    "id": "u5q17",
    "topic": "5.5",
    "prompt": "A rigid wheel spins about a fixed frictionless axle with constant nonzero angular velocity. What must be true?",
    "options": [
      {
        "id": "a",
        "text": "The wheel has zero rotational inertia.",
        "feedback": "Inertia can be nonzero even when angular acceleration is zero."
      },
      {
        "id": "b",
        "text": "A positive torque is needed to maintain its speed.",
        "feedback": "An ideal frictionless wheel needs no net torque to maintain constant angular velocity."
      },
      {
        "id": "c",
        "text": "The net torque about the axle is zero.",
        "feedback": "Correct: constant ω gives α = 0 and Iα = 0."
      },
      {
        "id": "d",
        "text": "No forces act on the wheel.",
        "feedback": "Forces can act and have zero net torque, including axle support and weight."
      }
    ],
    "correct": "c",
    "explanation": "For a rigid wheel of constant I, τnet = Iα = 0. Forces need not vanish individually."
  },
  {
    "id": "u5q18",
    "topic": "5.5",
    "prompt": "A uniform horizontal 2.0 m board weighs 40 N and is supported at both ends. A 60 N object rests 0.50 m from the left support. What is the right support force?",
    "options": [
      {
        "id": "a",
        "text": "35 N",
        "feedback": "Correct: torque balance gives 2FR = 40(1) + 60(0.5)."
      },
      {
        "id": "b",
        "text": "50 N",
        "feedback": "Equal sharing occurs only when the combined weight acts at the midpoint."
      },
      {
        "id": "c",
        "text": "70 N",
        "feedback": "The total clockwise torque is 70 N·m; divide by the 2.0 m lever arm."
      },
      {
        "id": "d",
        "text": "65 N",
        "feedback": "This is the left support force, obtained after subtracting FR from the total weight."
      }
    ],
    "correct": "a",
    "explanation": "About the left support, FR(2.0) = 40(1.0) + 60(0.50) = 70 N·m, so FR = 35 N."
  },
  {
    "id": "u5q19",
    "topic": "5.5",
    "prompt": "A free rigid body experiences a single force through its center of mass. It is initially translating and spinning. What can be concluded?",
    "options": [
      {
        "id": "a",
        "text": "It stops spinning immediately.",
        "feedback": "Zero torque does not erase existing angular velocity."
      },
      {
        "id": "b",
        "text": "The angular velocity must increase.",
        "feedback": "A force through the CM has zero torque about the CM."
      },
      {
        "id": "c",
        "text": "Both linear and angular velocities must remain constant.",
        "feedback": "The nonzero net force accelerates the center of mass."
      },
      {
        "id": "d",
        "text": "The center of mass accelerates, while angular velocity stays constant.",
        "feedback": "Correct for the rigid-body, fixed-inertia planar model."
      }
    ],
    "correct": "d",
    "explanation": "The nonzero force gives acm = F/M, but its line of action passes through the CM, so the torque about the CM is zero and α = 0."
  },
  {
    "id": "u5q20",
    "topic": "5.5",
    "prompt": "A horizontal sign is at rest on a hinge and cable. A student writes a torque equation about the hinge, making the hinge force’s torque zero. Which statement explains this step?",
    "options": [
      {
        "id": "a",
        "text": "The hinge force can be omitted from vertical force balance.",
        "feedback": "Force balance must still include every external force."
      },
      {
        "id": "b",
        "text": "The hinge force has zero lever arm about the selected axis.",
        "feedback": "Correct: choosing this axis removes its torque term, not the force itself."
      },
      {
        "id": "c",
        "text": "The hinge force is physically zero.",
        "feedback": "The force can be large even though its torque about its own location is zero."
      },
      {
        "id": "d",
        "text": "The torque of gravity is also automatically zero.",
        "feedback": "Gravity acts at the sign’s CM, whose line of action may miss the hinge."
      }
    ],
    "correct": "b",
    "explanation": "Torque is F times perpendicular lever arm. The hinge force acts at the axis, so its lever arm is zero; it remains in ΣF = 0."
  },
  {
    "id": "u5q21",
    "topic": "5.6",
    "prompt": "A rotor of inertia 0.40 kg·m² experiences torques +3.0 N·m and −1.0 N·m. What is its angular acceleration?",
    "options": [
      {
        "id": "a",
        "text": "+10 rad/s²",
        "feedback": "This adds torque magnitudes even though their signs oppose."
      },
      {
        "id": "b",
        "text": "+5.0 rad/s²",
        "feedback": "Correct: α = (3.0 − 1.0)/0.40."
      },
      {
        "id": "c",
        "text": "+0.80 rad/s²",
        "feedback": "α is net torque divided by I, not multiplied by I."
      },
      {
        "id": "d",
        "text": "−5.0 rad/s²",
        "feedback": "The net torque is positive, so α has the positive sense."
      }
    ],
    "correct": "b",
    "explanation": "τnet = +2.0 N·m. Then α = τnet/I = +2.0/0.40 = +5.0 rad/s²."
  },
  {
    "id": "u5q22",
    "topic": "5.6",
    "prompt": "A 1.0 kg mass descends while unwinding a light string from a frictionless fixed pulley of radius 0.10 m and inertia 0.020 kg·m². The string does not slip. Use g = 10 m/s². What is the mass’s acceleration?",
    "options": [
      {
        "id": "a",
        "text": "10/3 m/s²",
        "feedback": "Correct: a = mg/(m + I/R²) = 10/(1 + 2)."
      },
      {
        "id": "b",
        "text": "10 m/s²",
        "feedback": "The pulley has nonzero inertia, so tension reduces the mass’s acceleration below g."
      },
      {
        "id": "c",
        "text": "5.0 m/s²",
        "feedback": "I/R² is 2.0 kg, not 1.0 kg."
      },
      {
        "id": "d",
        "text": "0 m/s²",
        "feedback": "An unbalanced gravitational drive produces acceleration; tension is not automatically mg."
      }
    ],
    "correct": "a",
    "explanation": "Use mg − T = ma, TR = Iα, and a = Rα. Eliminating T and α gives a = 10/[1 + 0.020/(0.10²)] = 10/3 m/s²."
  },
  {
    "id": "u5q23",
    "topic": "5.6",
    "prompt": "A graph of applied torque vertically versus angular acceleration horizontally has slope 0.080 kg·m² and positive intercept 0.020 N·m. The rotor turns in one sense and bearing friction is approximately constant. What does the intercept represent?",
    "options": [
      {
        "id": "a",
        "text": "The net torque when α = 0",
        "feedback": "Net torque is zero when α = 0; the applied torque balances the opposing torque."
      },
      {
        "id": "b",
        "text": "The angular acceleration at zero applied torque",
        "feedback": "A vertical intercept is a torque value; coasting acceleration is the horizontal intercept."
      },
      {
        "id": "c",
        "text": "The magnitude of the opposing bearing torque",
        "feedback": "Correct: τapplied = Iα + τf."
      },
      {
        "id": "d",
        "text": "The rotor’s inertia",
        "feedback": "The slope, not intercept, has inertia units and represents I."
      }
    ],
    "correct": "c",
    "explanation": "Rearranging τapplied − τf = Iα shows the vertical intercept equals τf. It is not net torque, because net torque vanishes at α = 0."
  },
  {
    "id": "u5q24",
    "topic": "5.6",
    "prompt": "A rigid rotor starts from rest with I = 0.20 kg·m². A constant net torque of 0.60 N·m acts for 2.0 s. What angular displacement occurs?",
    "options": [
      {
        "id": "a",
        "text": "12 rad",
        "feedback": "This omits the factor ½ for acceleration from rest."
      },
      {
        "id": "b",
        "text": "3.0 rad",
        "feedback": "3.0 is α in rad/s², not the displacement after 2 s."
      },
      {
        "id": "c",
        "text": "1.5 rad",
        "feedback": "Use the full Δθ = ½αt²; this value does not follow the stated interval."
      },
      {
        "id": "d",
        "text": "6.0 rad",
        "feedback": "Correct: α = 3.0 rad/s² and Δθ = ½(3.0)(2.0²)."
      }
    ],
    "correct": "d",
    "explanation": "The constant net torque and fixed I give α = 0.60/0.20 = 3.0 rad/s². Starting from rest, Δθ = ½αt² = 6.0 rad."
  },
  {
    "id": "u5q25",
    "topic": "5.4",
    "prompt": "A body has known inertia about an axis that does not pass through its center of mass. A student wants the inertia about a different parallel axis. Which method is valid in general?",
    "options": [
      {
        "id": "a",
        "text": "Multiply the first inertia by the ratio of distances from the CM.",
        "feedback": "The axis shift is additive in squared distance, not a simple distance ratio."
      },
      {
        "id": "b",
        "text": "Use the original inertia because parallel axes have equal inertia.",
        "feedback": "Parallel displacement generally changes inertia."
      },
      {
        "id": "c",
        "text": "First recover Icm using the first axis’s distance from the CM, then add Md² for the target axis.",
        "feedback": "Correct: the parallel-axis theorem must use the center-of-mass reference."
      },
      {
        "id": "d",
        "text": "Always add M times the squared separation of the two arbitrary axes to the first inertia.",
        "feedback": "This incorrectly treats the first arbitrary axis as a CM axis."
      }
    ],
    "correct": "c",
    "explanation": "If I1 = Icm + Md1², then Icm = I1 − Md1² and I2 = Icm + Md2². Thus I2 = I1 + M(d2² − d1²), which is not generally I1 plus M times the squared separation between the arbitrary axes."
  }
];
