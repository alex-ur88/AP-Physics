window.VECTORLAB_CONFIG = {"unit":7,"diagnosticIds":["u7q1","u7q3","u7q6","u7q9","u7q11","u7q13","u7q16","u7q19","u7q22","u7q25"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u7q1",
    "topic": "7.1",
    "prompt": "Which net-force model produces one-dimensional SHM about x = 0? Each constant C is positive.",
    "options": [
      {
        "id": "a",
        "text": "Fnet = −Cx",
        "feedback": "Correct: the net force is both linear and restoring."
      },
      {
        "id": "b",
        "text": "Fnet = +Cx",
        "feedback": "This pushes the object farther from zero, making equilibrium unstable."
      },
      {
        "id": "c",
        "text": "Fnet = −Cx³",
        "feedback": "This is restoring but not proportional to x."
      },
      {
        "id": "d",
        "text": "Fnet = 0",
        "feedback": "With no restoring force, a moving object simply continues uniformly."
      }
    ],
    "correct": "a",
    "explanation": "SHM requires Fnet = −kx with k > 0; the force-versus-x line must have a constant negative slope through equilibrium."
  },
  {
    "id": "u7q2",
    "topic": "7.1",
    "prompt": "A horizontal spring cart is at x > 0 and moving toward x = 0. What are the directions of its velocity and acceleration?",
    "options": [
      {
        "id": "a",
        "text": "Both positive",
        "feedback": "Its position is positive, but motion toward zero means negative velocity."
      },
      {
        "id": "b",
        "text": "Velocity negative, acceleration positive",
        "feedback": "The restoring acceleration must oppose positive displacement."
      },
      {
        "id": "c",
        "text": "Velocity positive, acceleration negative",
        "feedback": "This would describe moving away from equilibrium on the right side."
      },
      {
        "id": "d",
        "text": "Both negative",
        "feedback": "Correct: motion and restoring acceleration both point toward decreasing x."
      }
    ],
    "correct": "d",
    "explanation": "For x > 0, a = −kx/m < 0. Since x is decreasing, v < 0 too; the cart is speeding up."
  },
  {
    "id": "u7q3",
    "topic": "7.1",
    "prompt": "A 0.40 kg mass hangs on a 20 N/m spring. It is 0.25 m below the natural-length position. With downward positive and g = 10 m/s², what is its acceleration?",
    "options": [
      {
        "id": "a",
        "text": "−2.5 m/s²",
        "feedback": "Correct: Fnet = 4.0 − 5.0 = −1.0 N."
      },
      {
        "id": "b",
        "text": "+12.5 m/s²",
        "feedback": "This uses only the spring magnitude and the wrong direction."
      },
      {
        "id": "c",
        "text": "−12.5 m/s²",
        "feedback": "This omits the downward weight."
      },
      {
        "id": "d",
        "text": "+2.5 m/s²",
        "feedback": "The spring pulls more strongly than gravity, so acceleration is upward."
      }
    ],
    "correct": "a",
    "explanation": "Weight = 4.0 N, spring force = 5.0 N upward, so a = (4.0 − 5.0)/0.40 = −2.5 m/s². Equivalently, equilibrium is at 0.20 m and x = 0.050 m."
  },
  {
    "id": "u7q4",
    "topic": "7.1",
    "prompt": "Why can a simple pendulum at small angular amplitude be treated as SHM?",
    "options": [
      {
        "id": "a",
        "text": "Its tension is constant throughout each cycle.",
        "feedback": "Tension generally changes as the speed and angle change."
      },
      {
        "id": "b",
        "text": "Its restoring torque is approximately proportional to the negative angular displacement.",
        "feedback": "Correct: sin θ ≈ θ in radians makes τ ≈ −mgLθ."
      },
      {
        "id": "c",
        "text": "Its tangential acceleration is constant.",
        "feedback": "It changes with angular displacement and vanishes at the bottom."
      },
      {
        "id": "d",
        "text": "Gravity becomes zero at the bottom.",
        "feedback": "Gravity remains mg; its tangential component vanishes there."
      }
    ],
    "correct": "b",
    "explanation": "The exact gravitational torque is −mgL sin θ. At small θ, sin θ ≈ θ, producing the linear restoring relationship required for SHM."
  },
  {
    "id": "u7q5",
    "topic": "7.1",
    "prompt": "A measured Fnet-versus-x line passes through (−0.040 m, +1.2 N) and (+0.040 m, −1.2 N). What spring constant is consistent with the data?",
    "options": [
      {
        "id": "a",
        "text": "30 N/m",
        "feedback": "Correct: the slope is −2.4/0.080 = −30 N/m, and k is its positive magnitude."
      },
      {
        "id": "b",
        "text": "−30 N/m",
        "feedback": "The graph slope is negative, but a restoring spring’s stiffness k is positive."
      },
      {
        "id": "c",
        "text": "0.033 N/m",
        "feedback": "This reverses the slope ratio and has the wrong numerical value."
      },
      {
        "id": "d",
        "text": "15 N/m",
        "feedback": "Use the full force change with the full position change, or either point relative to zero."
      }
    ],
    "correct": "a",
    "explanation": "Fnet = −kx gives slope −k. Thus k = |(−1.2 − 1.2)/(0.040 − (−0.040))| = 30 N/m."
  },
  {
    "id": "u7q6",
    "topic": "7.2",
    "prompt": "A student times 12 complete oscillations in 18 s. What are the period and frequency?",
    "options": [
      {
        "id": "a",
        "text": "T = 0.67 s, f = 1.5 Hz",
        "feedback": "The calculated values have been interchanged."
      },
      {
        "id": "b",
        "text": "T = 18 s, f = 0.056 Hz",
        "feedback": "Eighteen seconds contains twelve cycles, not one."
      },
      {
        "id": "c",
        "text": "T = 1.5 s, f = 0.67 Hz",
        "feedback": "Correct: T = 18/12 and f = 12/18."
      },
      {
        "id": "d",
        "text": "T = 0.75 s, f = 1.33 Hz",
        "feedback": "The prompt already specifies complete oscillations, so do not divide by another factor of two."
      }
    ],
    "correct": "c",
    "explanation": "T = Δt/N = 18/12 = 1.5 s, and f = 1/T = 0.667 Hz."
  },
  {
    "id": "u7q7",
    "topic": "7.2",
    "prompt": "For an ideal spring oscillator, the mass becomes 9m and the spring constant becomes 4k. What is Tnew/Told?",
    "options": [
      {
        "id": "a",
        "text": "3/2",
        "feedback": "Correct: √[(9m/4k)/(m/k)] = 3/2."
      },
      {
        "id": "b",
        "text": "9/4",
        "feedback": "Period depends on the square root of m/k."
      },
      {
        "id": "c",
        "text": "2/3",
        "feedback": "This is the frequency ratio, the reciprocal of the period ratio."
      },
      {
        "id": "d",
        "text": "6",
        "feedback": "The mass and stiffness do not both multiply the period."
      }
    ],
    "correct": "a",
    "explanation": "Using T ∝ √(m/k), Tnew/Told = √(9/4) = 3/2."
  },
  {
    "id": "u7q8",
    "topic": "7.2",
    "prompt": "A small-angle pendulum of length L has period T. What length produces period 3T at the same g?",
    "options": [
      {
        "id": "a",
        "text": "L/9",
        "feedback": "This would reduce the period to T/3."
      },
      {
        "id": "b",
        "text": "9L",
        "feedback": "Correct: squaring the period ratio gives the required length ratio."
      },
      {
        "id": "c",
        "text": "L/3",
        "feedback": "Length and period are not inversely proportional."
      },
      {
        "id": "d",
        "text": "3L",
        "feedback": "This produces √3 T."
      }
    ],
    "correct": "b",
    "explanation": "T² ∝ L. Therefore Lnew/L = (3T/T)² = 9."
  },
  {
    "id": "u7q9",
    "topic": "7.2",
    "prompt": "A graph of T² (vertical, s²) versus m (horizontal, kg) for a light spring has slope 0.80 s²/kg. What is k?",
    "options": [
      {
        "id": "a",
        "text": "Approximately 0.020 N/m",
        "feedback": "This is the reciprocal of k."
      },
      {
        "id": "b",
        "text": "Approximately 32 N/m",
        "feedback": "Multiplying the slope by 4π² does not isolate k."
      },
      {
        "id": "c",
        "text": "Approximately 7.9 N/m",
        "feedback": "This treats T² as if it were T and loses a factor of 2π."
      },
      {
        "id": "d",
        "text": "Approximately 49 N/m",
        "feedback": "Correct: k = 4π²/0.80 ≈ 49 N/m."
      }
    ],
    "correct": "d",
    "explanation": "From T² = (4π²/k)m, the slope is 4π²/k. Thus k = 4π²/(0.80 s²/kg) ≈ 49 kg/s² = 49 N/m."
  },
  {
    "id": "u7q10",
    "topic": "7.2",
    "prompt": "The same small-angle simple pendulum is taken to a location where g is one-fourth as large. Its length and bob mass do not change. What happens to its frequency?",
    "options": [
      {
        "id": "a",
        "text": "It doubles.",
        "feedback": "The weaker restoring effect makes cycles slower, not faster."
      },
      {
        "id": "b",
        "text": "It is quartered.",
        "feedback": "Frequency scales as √g, not g."
      },
      {
        "id": "c",
        "text": "It is halved.",
        "feedback": "Correct: T increases by √4 = 2, so f decreases by 2."
      },
      {
        "id": "d",
        "text": "It remains the same.",
        "feedback": "The period formula depends on g even though it does not depend on bob mass."
      }
    ],
    "correct": "c",
    "explanation": "f = (1/2π)√(g/L), so fnew/fold = √(1/4) = 1/2."
  },
  {
    "id": "u7q11",
    "topic": "7.2",
    "prompt": "Which procedure best reduces the fractional random timing uncertainty in a pendulum period measurement?",
    "options": [
      {
        "id": "a",
        "text": "Use a much larger initial angle.",
        "feedback": "That can invalidate the small-angle model."
      },
      {
        "id": "b",
        "text": "Time one quarter-cycle and multiply by four.",
        "feedback": "A short timed interval has larger fractional reaction-time uncertainty."
      },
      {
        "id": "c",
        "text": "Time 20 full cycles several times and average Δt/20.",
        "feedback": "Correct: longer elapsed times reduce fractional reaction-time effects, and repeats characterize scatter."
      },
      {
        "id": "d",
        "text": "Omit the bob radius when measuring the pendulum length.",
        "feedback": "That creates a systematic length error and does not reduce timing uncertainty."
      }
    ],
    "correct": "c",
    "explanation": "Use a fixed crossing point and the same direction for each cycle. Timing many complete cycles reduces the relative influence of start/stop reaction time."
  },
  {
    "id": "u7q12",
    "topic": "7.3",
    "prompt": "An oscillator starts at x = +A from rest. Which state occurs after 3T/4?",
    "options": [
      {
        "id": "a",
        "text": "x = −A, v = 0, a > 0",
        "feedback": "This occurs at T/2."
      },
      {
        "id": "b",
        "text": "x = 0, v > 0, a = 0",
        "feedback": "Correct: after visiting −A, it crosses equilibrium toward +A."
      },
      {
        "id": "c",
        "text": "x = 0, v < 0, a = 0",
        "feedback": "This is the T/4 crossing."
      },
      {
        "id": "d",
        "text": "x = +A, v = 0, a < 0",
        "feedback": "This is the initial state and the state at T."
      }
    ],
    "correct": "b",
    "explanation": "The sequence is +A → 0 moving negative → −A → 0 moving positive → +A. The restoring acceleration vanishes at x = 0."
  },
  {
    "id": "u7q13",
    "topic": "7.3",
    "prompt": "A position–time curve has a smooth positive maximum at t = 2.0 s. Which statement about that instant is correct for SHM?",
    "options": [
      {
        "id": "a",
        "text": "Velocity and acceleration are both zero.",
        "feedback": "Only velocity vanishes at a turning point."
      },
      {
        "id": "b",
        "text": "Velocity is positive and acceleration is zero.",
        "feedback": "This describes a positive-direction equilibrium crossing, not a maximum."
      },
      {
        "id": "c",
        "text": "Velocity is zero and acceleration is negative.",
        "feedback": "Correct: slope is zero while the restoring acceleration points toward negative x."
      },
      {
        "id": "d",
        "text": "Velocity is zero and acceleration is positive.",
        "feedback": "Acceleration must oppose the positive displacement."
      }
    ],
    "correct": "c",
    "explanation": "At the positive turning point v = 0, x = +A, and a = −ω²A < 0."
  },
  {
    "id": "u7q14",
    "topic": "7.3",
    "prompt": "A cart follows x = (0.060 m) sin(5πt), with t in seconds. What is its period?",
    "options": [
      {
        "id": "a",
        "text": "0.20 s",
        "feedback": "That interval changes the sine argument by π and is only half a cycle."
      },
      {
        "id": "b",
        "text": "0.40 s",
        "feedback": "Correct: 5πT = 2π gives T = 0.40 s."
      },
      {
        "id": "c",
        "text": "2.5 s",
        "feedback": "2.5 is the frequency in hertz, not the period in seconds."
      },
      {
        "id": "d",
        "text": "5π s",
        "feedback": "The coefficient of t is angular frequency, not period."
      }
    ],
    "correct": "b",
    "explanation": "Compare 5πt with 2πt/T: T = 2π/(5π) = 0.40 s."
  },
  {
    "id": "u7q15",
    "topic": "7.3",
    "prompt": "An a-versus-x graph is a straight line with slope −100 s⁻². What is the SHM period?",
    "options": [
      {
        "id": "a",
        "text": "0.63 s",
        "feedback": "Correct: ω² = 100 s⁻², so T = 2π/10 ≈ 0.63 s."
      },
      {
        "id": "b",
        "text": "0.063 s",
        "feedback": "The square root of 100 is 10; the period is 2π/10."
      },
      {
        "id": "c",
        "text": "10 s",
        "feedback": "Ten is the angular frequency in rad/s, not the period."
      },
      {
        "id": "d",
        "text": "100 s",
        "feedback": "The graph slope is neither period nor angular frequency."
      }
    ],
    "correct": "a",
    "explanation": "a = −ω²x means slope = −ω². Thus ω = 10 rad/s and T = 2π/ω ≈ 0.628 s."
  },
  {
    "id": "u7q16",
    "topic": "7.3",
    "prompt": "A cart’s SHM amplitude triples with m and k unchanged. Which combination gives the new maximum speed and maximum acceleration?",
    "options": [
      {
        "id": "a",
        "text": "Three times speed; three times acceleration",
        "feedback": "Correct: vmax = ωA and amax = ω²A with unchanged ω."
      },
      {
        "id": "b",
        "text": "Unchanged speed; unchanged acceleration",
        "feedback": "Their maxima depend on A even though T does not."
      },
      {
        "id": "c",
        "text": "Nine times speed; three times acceleration",
        "feedback": "Speed is linear, not quadratic, in A."
      },
      {
        "id": "d",
        "text": "Three times speed; nine times acceleration",
        "feedback": "At fixed ω, acceleration magnitude is linear in A."
      }
    ],
    "correct": "a",
    "explanation": "Since ω = √(k/m) stays fixed, both maximum magnitudes scale directly with amplitude."
  },
  {
    "id": "u7q17",
    "topic": "7.3",
    "prompt": "At an interior position x = +A/2, what can be determined from position alone for an ideal spring oscillator with known m, k, and A?",
    "options": [
      {
        "id": "a",
        "text": "The sign of velocity only.",
        "feedback": "The object passes this position in both directions."
      },
      {
        "id": "b",
        "text": "Acceleration and speed, but not the sign of velocity.",
        "feedback": "Correct: a = −kx/m and energy fixes |v|; either direction is possible."
      },
      {
        "id": "c",
        "text": "Velocity must be positive because x is positive.",
        "feedback": "Position and velocity signs are independent."
      },
      {
        "id": "d",
        "text": "Acceleration must be zero because x is not an endpoint.",
        "feedback": "Acceleration is zero only at equilibrium."
      }
    ],
    "correct": "b",
    "explanation": "The restoring law fixes acceleration. E = ½kA² fixes kinetic energy and hence speed, but the two visits per cycle have opposite velocity signs."
  },
  {
    "id": "u7q18",
    "topic": "7.3",
    "prompt": "An ideal spring cart crosses x = 0 moving right at t = 0. Which position equation matches this event?",
    "options": [
      {
        "id": "a",
        "text": "x = A cos(2πt/T)",
        "feedback": "This starts at +A, not at zero."
      },
      {
        "id": "b",
        "text": "x = −A sin(2πt/T)",
        "feedback": "This starts at zero moving left."
      },
      {
        "id": "c",
        "text": "x = −A cos(2πt/T)",
        "feedback": "This starts at −A."
      },
      {
        "id": "d",
        "text": "x = A sin(2πt/T)",
        "feedback": "Correct: it starts at zero and initially increases."
      }
    ],
    "correct": "d",
    "explanation": "At t = 0, sine is zero; just afterward its value is positive and increasing. This matches rightward motion from equilibrium."
  },
  {
    "id": "u7q19",
    "topic": "7.4",
    "prompt": "A spring oscillator is at x = A/2. What fraction of total mechanical energy is kinetic?",
    "options": [
      {
        "id": "a",
        "text": "1/4",
        "feedback": "This is the potential-energy fraction."
      },
      {
        "id": "b",
        "text": "1/2",
        "feedback": "Energy is quadratic in displacement, not linear."
      },
      {
        "id": "c",
        "text": "√3/2",
        "feedback": "This is the speed divided by maximum speed."
      },
      {
        "id": "d",
        "text": "3/4",
        "feedback": "Correct: U/E = (1/2)² = 1/4, leaving 3/4 as K."
      }
    ],
    "correct": "d",
    "explanation": "K/E = 1 − x²/A² = 1 − 1/4 = 3/4."
  },
  {
    "id": "u7q20",
    "topic": "7.4",
    "prompt": "A 100 N/m spring oscillator has total mechanical energy 0.50 J. What is its amplitude?",
    "options": [
      {
        "id": "a",
        "text": "0.0050 m",
        "feedback": "This divides energy by stiffness without taking the required square root and factor of two."
      },
      {
        "id": "b",
        "text": "0.050 m",
        "feedback": "Check E = ½kA²; this amplitude gives only 0.125 J."
      },
      {
        "id": "c",
        "text": "0.10 m",
        "feedback": "Correct: A = √(2E/k) = √0.010 = 0.10 m."
      },
      {
        "id": "d",
        "text": "0.071 m",
        "feedback": "This omits the factor of two when solving E = ½kA²."
      }
    ],
    "correct": "c",
    "explanation": "At a turning point K = 0, so 0.50 = ½(100)A² and A = 0.10 m."
  },
  {
    "id": "u7q21",
    "topic": "7.4",
    "prompt": "Identical spring oscillators have amplitudes A and 3A. What is E₂/E₁?",
    "options": [
      {
        "id": "a",
        "text": "3",
        "feedback": "This is the amplitude and maximum-speed ratio, not the energy ratio."
      },
      {
        "id": "b",
        "text": "√3",
        "feedback": "The energy relation requires squaring, not taking a square root."
      },
      {
        "id": "c",
        "text": "1",
        "feedback": "Only period is unchanged by amplitude in the ideal model."
      },
      {
        "id": "d",
        "text": "9",
        "feedback": "Correct: energy is proportional to A²."
      }
    ],
    "correct": "d",
    "explanation": "E₂/E₁ = [½k(3A)²]/[½kA²] = 9."
  },
  {
    "id": "u7q22",
    "topic": "7.4",
    "prompt": "A 0.25 kg cart on a 25 N/m spring has amplitude 0.10 m. What is its maximum speed?",
    "options": [
      {
        "id": "a",
        "text": "0.10 m/s",
        "feedback": "This ignores the oscillator’s angular-frequency factor."
      },
      {
        "id": "b",
        "text": "2.0 m/s",
        "feedback": "Peak-to-peak distance is not amplitude; do not use 2A."
      },
      {
        "id": "c",
        "text": "10 m/s",
        "feedback": "Ten is √(k/m) in s⁻¹; multiply by amplitude."
      },
      {
        "id": "d",
        "text": "1.0 m/s",
        "feedback": "Correct: vmax = A√(k/m) = 0.10√100 = 1.0 m/s."
      }
    ],
    "correct": "d",
    "explanation": "Equating ½mvmax² = ½kA² yields vmax = A√(k/m) = 1.0 m/s."
  },
  {
    "id": "u7q23",
    "topic": "7.4",
    "prompt": "At which displacement magnitudes are the kinetic and potential energies of an ideal spring oscillator equal?",
    "options": [
      {
        "id": "a",
        "text": "0",
        "feedback": "At equilibrium all the mechanical energy is kinetic under this potential reference."
      },
      {
        "id": "b",
        "text": "A/2",
        "feedback": "Here the potential fraction is 1/4, not 1/2."
      },
      {
        "id": "c",
        "text": "A/√2",
        "feedback": "Correct: ½kx² = E/2 = ¼kA² gives x² = A²/2."
      },
      {
        "id": "d",
        "text": "A",
        "feedback": "At a turning point kinetic energy is zero."
      }
    ],
    "correct": "c",
    "explanation": "Set U = K so U = E/2. Then x²/A² = 1/2 and |x| = A/√2."
  },
  {
    "id": "u7q24",
    "topic": "7.4",
    "prompt": "Which graph describes kinetic energy K versus displacement x between −A and +A for an ideal spring oscillator?",
    "options": [
      {
        "id": "a",
        "text": "A straight line rising from zero at −A to maximum at +A.",
        "feedback": "K is symmetric in x and zero at both endpoints."
      },
      {
        "id": "b",
        "text": "A downward parabola, zero at ±A and maximum at 0.",
        "feedback": "Correct: K = E − ½kx²."
      },
      {
        "id": "c",
        "text": "An upward parabola with its minimum at x = 0.",
        "feedback": "That is the shape of potential energy, not kinetic energy."
      },
      {
        "id": "d",
        "text": "A horizontal line at E.",
        "feedback": "That is total mechanical energy."
      }
    ],
    "correct": "b",
    "explanation": "Constant total energy minus an upward potential parabola gives K(x) = ½k(A² − x²), a downward parabola over the accessible interval."
  },
  {
    "id": "u7q25",
    "topic": "7.4",
    "prompt": "A motion sensor shows an ideal spring cart has speed 0.80 m/s at x = 0.060 m. Its mass is 0.50 kg and k = 50 N/m. What is the amplitude?",
    "options": [
      {
        "id": "a",
        "text": "0.10 m",
        "feedback": "Correct: A² = x² + (m/k)v² = 0.0036 + 0.0064 = 0.0100 m²."
      },
      {
        "id": "b",
        "text": "0.060 m",
        "feedback": "The cart is moving there, so that point cannot be a turning point."
      },
      {
        "id": "c",
        "text": "0.080 m",
        "feedback": "This uses the kinetic contribution alone and omits the current spring energy."
      },
      {
        "id": "d",
        "text": "0.14 m",
        "feedback": "Amplitude contributions add in squares through energy, not directly."
      }
    ],
    "correct": "a",
    "explanation": "From ½kA² = ½kx² + ½mv², A = √[x² + (m/k)v²] = √0.0100 = 0.10 m."
  }
];
