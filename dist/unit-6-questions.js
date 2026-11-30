window.VECTORLAB_CONFIG = {"unit":6,"diagnosticIds":["u6q2","u6q5","u6q7","u6q9","u6q12","u6q14","u6q17","u6q18","u6q22","u6q24"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u6q1",
    "topic": "6.1",
    "prompt": "A fixed-axis rotor has I = 0.60 kg·m² and angular velocity −4.0 rad/s. What is its rotational kinetic energy?",
    "options": [
      {
        "id": "a",
        "text": "9.6 J",
        "feedback": "This omits the factor ½."
      },
      {
        "id": "b",
        "text": "4.8 J",
        "feedback": "Correct: ½(0.60)(4.0²) = 4.8 J, independent of the negative rotational sense."
      },
      {
        "id": "c",
        "text": "−4.8 J",
        "feedback": "Kinetic energy is nonnegative; squaring ω removes the sign."
      },
      {
        "id": "d",
        "text": "1.2 J",
        "feedback": "This uses angular speed to the first power instead of squaring it."
      }
    ],
    "correct": "b",
    "explanation": "Krot = ½Iω² = ½(0.60)(−4.0)² = 4.8 J. The negative angular velocity indicates rotational sense, not negative energy."
  },
  {
    "id": "u6q2",
    "topic": "6.1",
    "prompt": "A point mass m moves in a circle of radius r at speed v. A student calculates ½mv² + ½(mr²)(v/r)² as its total kinetic energy. What is wrong?",
    "options": [
      {
        "id": "a",
        "text": "The expression should use m/r² as inertia.",
        "feedback": "A point mass at perpendicular distance r has I = mr²."
      },
      {
        "id": "b",
        "text": "Kinetic energy cannot describe circular motion.",
        "feedback": "Kinetic energy applies to any motion; the issue is duplicate accounting."
      },
      {
        "id": "c",
        "text": "Angular speed is rv rather than v/r.",
        "feedback": "The correct relationship is v = rω, so ω = v/r."
      },
      {
        "id": "d",
        "text": "The same kinetic energy is counted twice.",
        "feedback": "Correct: each term equals ½mv² for this one point mass’s circular motion."
      }
    ],
    "correct": "d",
    "explanation": "For this point mass, ½Iω² = ½(mr²)(v/r)² = ½mv². These are equivalent descriptions, not independent energy contributions."
  },
  {
    "id": "u6q3",
    "topic": "6.1",
    "prompt": "A graph of rotational kinetic energy K vertically versus ω² horizontally is a straight line through the origin with slope 0.15 kg·m². What is the rotor’s inertia?",
    "options": [
      {
        "id": "a",
        "text": "0.30 kg·m²",
        "feedback": "Correct: K = (I/2)ω² gives I = 2(0.15)."
      },
      {
        "id": "b",
        "text": "Cannot be inferred without the radius",
        "feedback": "The energy-versus-ω² slope already determines inertia without a shape model."
      },
      {
        "id": "c",
        "text": "0.15 kg·m²",
        "feedback": "This identifies the slope as I but omits the factor ½ in the energy equation."
      },
      {
        "id": "d",
        "text": "0.075 kg·m²",
        "feedback": "The graph slope is I/2, so multiply the slope by two rather than divide it."
      }
    ],
    "correct": "a",
    "explanation": "The linear model has slope I/2. Therefore I = 0.30 kg·m²."
  },
  {
    "id": "u6q4",
    "topic": "6.2",
    "prompt": "A rotor turns through +5 rad while a motor exerts +3 N·m and a brake exerts −1 N·m. What is the change in rotational kinetic energy?",
    "options": [
      {
        "id": "a",
        "text": "+20 J",
        "feedback": "The brake removes energy, so its work must not be added as a positive magnitude."
      },
      {
        "id": "b",
        "text": "+15 J",
        "feedback": "That is the motor’s work alone; include the brake’s negative work."
      },
      {
        "id": "c",
        "text": "−10 J",
        "feedback": "The positive motor torque exceeds the opposing brake torque, so net work is positive."
      },
      {
        "id": "d",
        "text": "+10 J",
        "feedback": "Correct: net work is (3 − 1)(5) = 10 J."
      }
    ],
    "correct": "d",
    "explanation": "ΔKrot = Wnet = τnetΔθ = (3 − 1)(5) = +10 J for a fixed-axis rotor."
  },
  {
    "id": "u6q5",
    "topic": "6.2",
    "prompt": "A torque–angle graph rises linearly from zero torque at θ = 0 to 4 N·m at θ = 3 rad. How much work does this torque do as the rotor moves through that positive angular interval?",
    "options": [
      {
        "id": "a",
        "text": "6 J",
        "feedback": "Correct: the triangular area is ½(3)(4)."
      },
      {
        "id": "b",
        "text": "12 J",
        "feedback": "That rectangular area would require 4 N·m throughout the whole interval."
      },
      {
        "id": "c",
        "text": "6 N·m·s",
        "feedback": "The numerical area is six, but the horizontal axis is angle, not time; work is in joules."
      },
      {
        "id": "d",
        "text": "4/3 J",
        "feedback": "Dividing torque by angle gives a slope, not work."
      }
    ],
    "correct": "a",
    "explanation": "Work is the area under τ versus θ. The triangle has area ½ × 3 rad × 4 N·m = 6 J."
  },
  {
    "id": "u6q6",
    "topic": "6.2",
    "prompt": "A motor applies constant positive torque while its rotor’s positive angular speed doubles. What happens to the motor’s instantaneous mechanical power?",
    "options": [
      {
        "id": "a",
        "text": "It doubles.",
        "feedback": "Correct: P = τω at the instant."
      },
      {
        "id": "b",
        "text": "It quadruples.",
        "feedback": "Kinetic energy depends on ω², but power at fixed torque depends on ω."
      },
      {
        "id": "c",
        "text": "It stays constant.",
        "feedback": "Constant torque does not mean constant power; rotation speed matters."
      },
      {
        "id": "d",
        "text": "It halves.",
        "feedback": "For the same torque, faster rotation transfers more work per second."
      }
    ],
    "correct": "a",
    "explanation": "In a short interval the motor does work τΔθ, so power is τ(Δθ/Δt) = τω. Doubling ω doubles P at fixed τ."
  },
  {
    "id": "u6q7",
    "topic": "6.3",
    "prompt": "A 0.20 kg puck travels at 6.0 m/s along a straight path whose perpendicular distance from point O is 0.50 m. What is its angular-momentum magnitude about O?",
    "options": [
      {
        "id": "a",
        "text": "0 kg·m²/s",
        "feedback": "Straight-line motion can have angular momentum about a point off the path."
      },
      {
        "id": "b",
        "text": "0.60 kg·m²/s",
        "feedback": "Correct: L = mvb = 0.20(6.0)(0.50)."
      },
      {
        "id": "c",
        "text": "2.4 kg·m²/s",
        "feedback": "The offset multiplies linear momentum; it does not divide it."
      },
      {
        "id": "d",
        "text": "1.2 kg·m²/s",
        "feedback": "1.2 kg·m/s is the linear momentum; multiply by the perpendicular offset."
      }
    ],
    "correct": "b",
    "explanation": "For a particle, |L| = mvb where b is the perpendicular distance from the reference point to the velocity line. Here |L| = 0.60 kg·m²/s."
  },
  {
    "id": "u6q8",
    "topic": "6.3",
    "prompt": "A 0.50 kg point particle is 2.0 m from O, moving at 4.0 m/s at 30° to the outward radial direction. What is |L| about O?",
    "options": [
      {
        "id": "a",
        "text": "0.50 kg·m²/s",
        "feedback": "This does not include the stated speed and radius correctly."
      },
      {
        "id": "b",
        "text": "2.0 kg·m²/s",
        "feedback": "Correct: mvr sin 30° = 0.50(4.0)(2.0)(0.50)."
      },
      {
        "id": "c",
        "text": "3.46 kg·m²/s",
        "feedback": "The angular-momentum magnitude uses the perpendicular component v sin 30°, not v cos 30°."
      },
      {
        "id": "d",
        "text": "4.0 kg·m²/s",
        "feedback": "This assumes velocity is perpendicular to radius; include sin 30°."
      }
    ],
    "correct": "b",
    "explanation": "The perpendicular velocity component is 2.0 m/s. Thus |L| = mr vperp = 0.50(2.0)(2.0) = 2.0 kg·m²/s."
  },
  {
    "id": "u6q9",
    "topic": "6.3",
    "prompt": "The net-torque–time graph for a rotor is a triangle with base 4 s and positive height 3 N·m. What is the rotor’s change in angular momentum?",
    "options": [
      {
        "id": "a",
        "text": "+6 kg·m²/s",
        "feedback": "Correct: angular impulse is the signed triangular area."
      },
      {
        "id": "b",
        "text": "+6 J",
        "feedback": "The horizontal axis is time, so its area is angular impulse, not work."
      },
      {
        "id": "c",
        "text": "+12 kg·m²/s",
        "feedback": "This treats the pulse as a rectangle at its peak torque."
      },
      {
        "id": "d",
        "text": "Cannot be found without inertia",
        "feedback": "Inertia is needed to convert ΔL to Δω, but the net angular impulse already gives ΔL."
      }
    ],
    "correct": "a",
    "explanation": "ΔL = area under τnet–t = ½(4 s)(3 N·m) = +6 N·m·s = +6 kg·m²/s."
  },
  {
    "id": "u6q10",
    "topic": "6.3",
    "prompt": "A rotor’s L–t graph is a straight line from +5 kg·m²/s at t = 1 s to +1 kg·m²/s at t = 3 s. What is the net torque during that interval?",
    "options": [
      {
        "id": "a",
        "text": "0 N·m",
        "feedback": "Positive L does not mean constant L; the nonzero slope requires nonzero net torque."
      },
      {
        "id": "b",
        "text": "+2 N·m",
        "feedback": "L decreases with time, so the torque is negative in the stated convention."
      },
      {
        "id": "c",
        "text": "−4 N·m",
        "feedback": "−4 is the change in angular momentum, which must be divided by the 2 s interval."
      },
      {
        "id": "d",
        "text": "−2 N·m",
        "feedback": "Correct: the slope is (1 − 5)/(3 − 1)."
      }
    ],
    "correct": "d",
    "explanation": "τnet = ΔL/Δt = (1 − 5)/(3 − 1) = −2 N·m. The rotor’s angular momentum remains positive while decreasing."
  },
  {
    "id": "u6q11",
    "topic": "6.4",
    "prompt": "A rotating student pulls weights inward so total inertia decreases from 6 to 2 kg·m². External torque is negligible. If initial angular speed is 1.5 rad/s, what is the final angular speed?",
    "options": [
      {
        "id": "a",
        "text": "1.5 rad/s",
        "feedback": "Angular momentum remains constant; angular speed need not when I changes."
      },
      {
        "id": "b",
        "text": "0.50 rad/s",
        "feedback": "Decreasing inertia increases angular speed at fixed angular momentum."
      },
      {
        "id": "c",
        "text": "4.5 rad/s",
        "feedback": "Correct: 6(1.5) = 2ωf."
      },
      {
        "id": "d",
        "text": "13.5 rad/s",
        "feedback": "The inertia ratio is three; ω changes by that ratio, not its square."
      }
    ],
    "correct": "c",
    "explanation": "Iiωi = Ifωf gives ωf = (6/2)(1.5) = 4.5 rad/s."
  },
  {
    "id": "u6q12",
    "topic": "6.4",
    "prompt": "A system’s inertia halves while total angular momentum stays constant. What happens to its rotational kinetic energy?",
    "options": [
      {
        "id": "a",
        "text": "It quadruples.",
        "feedback": "Angular speed doubles, but inertia also halves; both changes must be included in ½Iω²."
      },
      {
        "id": "b",
        "text": "It stays constant because angular momentum is conserved.",
        "feedback": "Conservation of angular momentum does not require kinetic-energy conservation."
      },
      {
        "id": "c",
        "text": "It doubles.",
        "feedback": "Correct: fixed L gives K inversely proportional to I."
      },
      {
        "id": "d",
        "text": "It halves.",
        "feedback": "At fixed L, K = L²/(2I), so energy varies inversely with inertia."
      }
    ],
    "correct": "c",
    "explanation": "K = L²/(2I). Halving I doubles K. Internal work, such as muscular work while pulling masses inward, can supply the extra kinetic energy."
  },
  {
    "id": "u6q13",
    "topic": "6.4",
    "prompt": "A disk with inertia I rotates at +6 rad/s. A second stationary coaxial disk with inertia 2I is dropped onto it, and they eventually rotate together. External axle torque is negligible. What is their final angular velocity?",
    "options": [
      {
        "id": "a",
        "text": "+6 rad/s",
        "feedback": "Adding a stationary disk increases total inertia; shared ω decreases at fixed L."
      },
      {
        "id": "b",
        "text": "+12 rad/s",
        "feedback": "The stationary disk does not add positive initial angular momentum."
      },
      {
        "id": "c",
        "text": "+3 rad/s",
        "feedback": "This treats the disks as having equal inertia, contrary to the given 2I."
      },
      {
        "id": "d",
        "text": "+2 rad/s",
        "feedback": "Correct: initial L = 6I and final inertia is 3I."
      }
    ],
    "correct": "d",
    "explanation": "Conservation for both disks gives I(6) + 2I(0) = (I + 2I)ωf. Therefore ωf = +2 rad/s."
  },
  {
    "id": "u6q14",
    "topic": "6.4",
    "prompt": "A particle sticks to a disk rim during a brief collision. The disk’s axle can exert a large force at its center, but axle friction is negligible. Which conservation statement is justified for particle plus disk during the collision?",
    "options": [
      {
        "id": "a",
        "text": "Only the disk’s individual angular momentum is constant.",
        "feedback": "The incoming particle transfers angular momentum to the disk; conservation applies to their combined system."
      },
      {
        "id": "b",
        "text": "Angular momentum is not conserved because any external force prevents it.",
        "feedback": "External torque, not external force alone, governs angular-momentum change."
      },
      {
        "id": "c",
        "text": "Both linear momentum and kinetic energy must be constant.",
        "feedback": "The axle can provide external linear impulse, and sticking can dissipate kinetic energy."
      },
      {
        "id": "d",
        "text": "Angular momentum about the axle is constant even though linear momentum and kinetic energy may change.",
        "feedback": "Correct: the axle force has zero lever arm about that axis, while the collision is inelastic."
      }
    ],
    "correct": "d",
    "explanation": "For the combined system, the axle force gives zero torque about its own axis. Negligible external angular impulse therefore preserves total angular momentum, but not necessarily linear momentum or kinetic energy."
  },
  {
    "id": "u6q15",
    "topic": "6.5",
    "prompt": "A uniform solid disk rolls without slipping with CM speed v. Its supplied inertia is Icm = ½MR². What is its total kinetic energy?",
    "options": [
      {
        "id": "a",
        "text": "Mv²",
        "feedback": "That result applies to a thin hoop with Icm = MR², not the supplied disk inertia."
      },
      {
        "id": "b",
        "text": "¾Mv²",
        "feedback": "Correct: ½Mv² + ¼Mv² = ¾Mv²."
      },
      {
        "id": "c",
        "text": "½Mv²",
        "feedback": "This includes only CM translation and omits rotation."
      },
      {
        "id": "d",
        "text": "¼Mv²",
        "feedback": "This is only the rotational contribution after substituting ω = v/R."
      }
    ],
    "correct": "b",
    "explanation": "K = ½Mv² + ½(½MR²)(v/R)² = ½Mv² + ¼Mv² = ¾Mv²."
  },
  {
    "id": "u6q16",
    "topic": "6.5",
    "prompt": "A thin hoop rolls from rest without slipping through a vertical drop h on a stationary ramp. Its supplied central inertia is MR², and dissipative losses are negligible. What is its CM speed at the bottom?",
    "options": [
      {
        "id": "a",
        "text": "√(2gh)",
        "feedback": "This would result if all gravitational energy became translation; the hoop also rotates."
      },
      {
        "id": "b",
        "text": "2√(gh)",
        "feedback": "This would exceed the energy available from the height drop."
      },
      {
        "id": "c",
        "text": "√(gh)",
        "feedback": "Correct: Mgh = ½Mv² + ½Mv² = Mv²."
      },
      {
        "id": "d",
        "text": "√(gh/2)",
        "feedback": "The two energy terms sum to Mv², not 2Mv²."
      }
    ],
    "correct": "c",
    "explanation": "Using ω = v/R gives total kinetic energy Mv² for a hoop. Equating it with Mgh yields v = √(gh)."
  },
  {
    "id": "u6q17",
    "topic": "6.5",
    "prompt": "A passive uniform disk accelerates down a stationary incline while rolling without slipping. Which statement about static friction is correct in the ideal rigid-surface model?",
    "options": [
      {
        "id": "a",
        "text": "It points downhill and supplies all the disk’s energy.",
        "feedback": "For this passive downhill disk, static friction points uphill; gravity supplies the total energy increase."
      },
      {
        "id": "b",
        "text": "It must equal μsN at every instant.",
        "feedback": "Static friction adjusts up to its maximum; it equals μsN only at the threshold of slipping."
      },
      {
        "id": "c",
        "text": "It points uphill, supplies a torque about the CM, and does no net work on the disk.",
        "feedback": "Correct: the contact point is instantaneously stationary, while the friction torque increases spin."
      },
      {
        "id": "d",
        "text": "It must be zero because no mechanical energy is dissipated.",
        "feedback": "A nonzero static-friction force can act without dissipating energy in ideal rolling."
      }
    ],
    "correct": "c",
    "explanation": "Gravity acts through the CM, so uphill static friction creates the torque needed to increase spin. The stationary contact point gives zero power from ideal static friction on the rigid disk."
  },
  {
    "id": "u6q18",
    "topic": "6.5",
    "prompt": "A nonspinning cylinder initially slides right on a rough horizontal stationary floor. While it still slips, which qualitative trend occurs?",
    "options": [
      {
        "id": "a",
        "text": "Its CM speed increases while its angular speed stays zero.",
        "feedback": "Friction opposes the contact’s rightward sliding and also has a nonzero torque about the CM."
      },
      {
        "id": "b",
        "text": "Its CM speed and clockwise angular speed both decrease.",
        "feedback": "Friction starts clockwise rotation from zero, so clockwise angular speed initially increases."
      },
      {
        "id": "c",
        "text": "vcm = Rω holds immediately even during slipping.",
        "feedback": "That relation characterizes no-slip rolling and cannot be imposed during the slipping interval."
      },
      {
        "id": "d",
        "text": "Its CM speed decreases while its clockwise angular speed increases.",
        "feedback": "Correct: leftward kinetic friction slows translation and supplies clockwise torque."
      }
    ],
    "correct": "d",
    "explanation": "The contact point initially slides right relative to the floor, so kinetic friction acts left. Its translational effect reduces CM speed and its torque creates clockwise spin."
  },
  {
    "id": "u6q19",
    "topic": "6.5",
    "prompt": "Students plot v² against vertical drop h for a body released from rest and rolling without slipping. The best-fit slope is 12.5 m/s². Assume negligible losses and Icm = kMR². Using g = 10 m/s², what is k?",
    "options": [
      {
        "id": "a",
        "text": "0.6",
        "feedback": "Correct: k = 2g/S − 1 = 20/12.5 − 1."
      },
      {
        "id": "b",
        "text": "1.6",
        "feedback": "2g/S = 1 + k, so subtract one after calculating 1.6."
      },
      {
        "id": "c",
        "text": "12.5",
        "feedback": "The slope has acceleration units and is not the dimensionless inertia factor."
      },
      {
        "id": "d",
        "text": "0.4",
        "feedback": "Use k = 20/12.5 − 1, not a reversed or subtracted slope ratio."
      }
    ],
    "correct": "a",
    "explanation": "Energy conservation gives v² = [2g/(1 + k)]h. Therefore k = 2g/S − 1 = 1.6 − 1 = 0.6."
  },
  {
    "id": "u6q20",
    "topic": "6.6",
    "prompt": "Two equal-mass satellites have circular orbit radii r and 9r about the same planet. What is the larger-orbit satellite’s speed divided by the smaller-orbit satellite’s speed?",
    "options": [
      {
        "id": "a",
        "text": "1/3",
        "feedback": "Correct: vcirc = √(GM/r), so the radius factor nine gives speed factor one-third."
      },
      {
        "id": "b",
        "text": "3",
        "feedback": "This reverses the speed ratio; the farther satellite moves more slowly."
      },
      {
        "id": "c",
        "text": "9",
        "feedback": "Circular speed decreases as radius increases."
      },
      {
        "id": "d",
        "text": "1/9",
        "feedback": "The dependence is inverse square root of radius, not inverse radius for separate circular orbits."
      }
    ],
    "correct": "a",
    "explanation": "vlarge/vsmall = √[r/(9r)] = 1/3. This comparison concerns two separate circular orbits."
  },
  {
    "id": "u6q21",
    "topic": "6.6",
    "prompt": "A satellite coasts in an elliptical orbit under only its planet’s gravity. Which quantities remain constant along the orbit?",
    "options": [
      {
        "id": "a",
        "text": "Total mechanical energy and angular momentum about the planet’s center",
        "feedback": "Correct: gravity is conservative and radial in this model."
      },
      {
        "id": "b",
        "text": "Linear momentum and speed",
        "feedback": "Gravity supplies a nonzero force, changing the satellite’s linear momentum and generally its speed."
      },
      {
        "id": "c",
        "text": "Speed and gravitational potential energy",
        "feedback": "Both change as separation changes along an ellipse."
      },
      {
        "id": "d",
        "text": "Kinetic energy and gravitational potential energy separately",
        "feedback": "Energy transfers between these two stores while their sum remains constant."
      }
    ],
    "correct": "a",
    "explanation": "With only central gravity, there is no torque about the planet center and no nonconservative work. L and E remain constant while K, Ug, and speed vary."
  },
  {
    "id": "u6q22",
    "topic": "6.6",
    "prompt": "At the nearest and farthest points of an elliptical orbit, radii are 2r and 5r. If the nearest-point speed is 10 km/s, what is the farthest-point speed?",
    "options": [
      {
        "id": "a",
        "text": "6.32 km/s",
        "feedback": "This applies a circular-orbit square-root ratio to two points of one ellipse."
      },
      {
        "id": "b",
        "text": "4.0 km/s",
        "feedback": "Correct: perpendicular endpoint velocities give 2r(10) = 5r vfar."
      },
      {
        "id": "c",
        "text": "10 km/s",
        "feedback": "Elliptical-orbit speed is not constant."
      },
      {
        "id": "d",
        "text": "25 km/s",
        "feedback": "The satellite moves more slowly at the farthest point, not faster."
      }
    ],
    "correct": "b",
    "explanation": "Angular momentum is conserved about the central body. At each endpoint r and v are perpendicular, so rnearvnear = rfarvfar and vfar = (2/5)(10) = 4.0 km/s."
  },
  {
    "id": "u6q23",
    "topic": "6.6",
    "prompt": "A planet has GM = 8.0 × 10¹³ m³/s². What is escape speed at radius r = 4.0 × 10⁶ m from its center, neglecting all other effects?",
    "options": [
      {
        "id": "a",
        "text": "4.47 × 10³ m/s",
        "feedback": "This is the circular-orbit speed √(GM/r), smaller by √2 than escape speed."
      },
      {
        "id": "b",
        "text": "6.32 × 10³ m/s",
        "feedback": "Correct: √(2GM/r) = √(4.0 × 10⁷)."
      },
      {
        "id": "c",
        "text": "2.0 × 10⁷ m/s",
        "feedback": "That is GM/r numerically and has units of speed squared, not speed."
      },
      {
        "id": "d",
        "text": "8.94 × 10³ m/s",
        "feedback": "This includes an extra factor of two inside the square root beyond the escape condition."
      }
    ],
    "correct": "b",
    "explanation": "Threshold escape requires ½mvesc² − GMm/r = 0, so vesc = √[2(8.0 × 10¹³)/(4.0 × 10⁶)] = √(4.0 × 10⁷) = 6.32 × 10³ m/s."
  },
  {
    "id": "u6q24",
    "topic": "6.6",
    "prompt": "Gravitational potential energy is zero at infinity. A satellite of mass m is in a circular orbit of radius r around mass M. Which expression is its total mechanical energy?",
    "options": [
      {
        "id": "a",
        "text": "0",
        "feedback": "Zero total energy is the escape threshold, not a bound circular orbit."
      },
      {
        "id": "b",
        "text": "+GMm/(2r)",
        "feedback": "That is the circular kinetic energy; total bound-orbit energy includes negative potential energy."
      },
      {
        "id": "c",
        "text": "−GMm/(2r)",
        "feedback": "Correct: K = GMm/(2r) and Ug = −GMm/r."
      },
      {
        "id": "d",
        "text": "−GMm/r",
        "feedback": "That is potential energy alone and omits the satellite’s kinetic energy."
      }
    ],
    "correct": "c",
    "explanation": "Circular force balance gives v² = GM/r and K = ½mv² = GMm/(2r). Adding Ug yields E = −GMm/(2r)."
  },
  {
    "id": "u6q25",
    "topic": "6.4",
    "prompt": "Two disks exchange angular momentum through friction while their common axle exerts negligible torque. Which statement best describes the role of system choice?",
    "options": [
      {
        "id": "a",
        "text": "Each disk’s angular momentum must stay constant because friction is internal to every system.",
        "feedback": "Friction from the other disk is external when only one disk is selected as the system."
      },
      {
        "id": "b",
        "text": "The combined angular momentum decreases whenever kinetic energy decreases.",
        "feedback": "Internal friction can dissipate kinetic energy without changing the combined angular momentum."
      },
      {
        "id": "c",
        "text": "Each disk’s angular momentum may change, while the combined system’s total stays constant.",
        "feedback": "Correct: contact torque is external to either disk alone but internal to the combined system."
      },
      {
        "id": "d",
        "text": "Conservation is impossible whenever any friction force is present.",
        "feedback": "Only net external angular impulse changes the selected system’s angular momentum; internal friction can exchange it."
      }
    ],
    "correct": "c",
    "explanation": "For either disk individually, the other disk supplies an external torque and changes its angular momentum. For both disks together, the opposite internal torques cancel in the total, and negligible axle torque preserves total L."
  }
];
