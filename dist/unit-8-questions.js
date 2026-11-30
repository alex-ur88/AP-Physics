window.VECTORLAB_CONFIG = {"unit":8,"diagnosticIds":["u8q1","u8q4","u8q6","u8q8","u8q11","u8q13","u8q16","u8q19","u8q22","u8q25"]};
window.VECTORLAB_QUESTIONS = [
  {
    "id": "u8q1",
    "topic": "8.1",
    "prompt": "A liquid sample has mass 0.18 kg and volume 150 mL. What is its density?",
    "options": [
      {
        "id": "a",
        "text": "1200 kg/m³",
        "feedback": "Correct: 150 mL = 1.50 × 10⁻⁴ m³, so ρ = 0.18/(1.50 × 10⁻⁴)."
      },
      {
        "id": "b",
        "text": "1.2 kg/m³",
        "feedback": "This loses a factor of one thousand in volume conversion."
      },
      {
        "id": "c",
        "text": "833 kg/m³",
        "feedback": "This reverses the mass-to-volume ratio."
      },
      {
        "id": "d",
        "text": "27000 kg/m³",
        "feedback": "Density is mass divided by volume, with consistent units."
      }
    ],
    "correct": "a",
    "explanation": "ρ = m/V = 0.18/(150 × 10⁻⁶) = 1200 kg/m³. This is 1.2 g/mL."
  },
  {
    "id": "u8q2",
    "topic": "8.1",
    "prompt": "Which pair of properties defines the ideal fluid used in the course’s flow model?",
    "options": [
      {
        "id": "a",
        "text": "Compressible and nonviscous",
        "feedback": "Compressibility is excluded from the ideal-fluid model here."
      },
      {
        "id": "b",
        "text": "Incompressible and stationary",
        "feedback": "An ideal fluid can move; rest is not part of its definition."
      },
      {
        "id": "c",
        "text": "Incompressible and nonviscous",
        "feedback": "Correct: its density is fixed and internal viscous effects are neglected."
      },
      {
        "id": "d",
        "text": "Massless and frictionless",
        "feedback": "Ideal fluids still have mass and density."
      }
    ],
    "correct": "c",
    "explanation": "The model assumes incompressibility and zero viscosity. It does not assume zero density or zero speed."
  },
  {
    "id": "u8q3",
    "topic": "8.1",
    "prompt": "A graph of total mass in kg versus liquid volume in m³ is a straight line with vertical intercept 0.12 kg and slope 900 kg/m³. What does the slope represent?",
    "options": [
      {
        "id": "a",
        "text": "The container mass",
        "feedback": "That is represented by the vertical intercept."
      },
      {
        "id": "b",
        "text": "The fluid’s weight per volume",
        "feedback": "Weight density would have units N/m³, not kg/m³."
      },
      {
        "id": "c",
        "text": "The volume of the container",
        "feedback": "Volume does not have the slope’s units."
      },
      {
        "id": "d",
        "text": "The liquid density",
        "feedback": "Correct: mtotal = mcontainer + ρV."
      }
    ],
    "correct": "d",
    "explanation": "The coefficient multiplying V is ρ. A fixed container mass adds the intercept without changing the density slope."
  },
  {
    "id": "u8q4",
    "topic": "8.1",
    "prompt": "Which statement correctly explains why both a gas and a liquid are fluids?",
    "options": [
      {
        "id": "a",
        "text": "Neither has a fixed shape; each can rearrange to fit its container.",
        "feedback": "Correct: ability to change shape is the shared fluid property."
      },
      {
        "id": "b",
        "text": "Both have negligible density.",
        "feedback": "Many liquids are quite dense; fluid status is not a density threshold."
      },
      {
        "id": "c",
        "text": "Both have a fixed volume under all conditions.",
        "feedback": "Gases generally change volume substantially."
      },
      {
        "id": "d",
        "text": "Neither has interactions among its particles.",
        "feedback": "Particle interactions are essential to pressure and material behavior."
      }
    ],
    "correct": "a",
    "explanation": "Liquids and gases differ in typical compressibility and particle spacing, but both can flow and lack a fixed shape."
  },
  {
    "id": "u8q5",
    "topic": "8.1",
    "prompt": "A uniform liquid of density 800 kg/m³ fills a volume of 2.0 L. What is its mass?",
    "options": [
      {
        "id": "a",
        "text": "1600 kg",
        "feedback": "Two liters is not two cubic meters."
      },
      {
        "id": "b",
        "text": "0.40 kg",
        "feedback": "Use m = ρV, not density divided by the numerical volume."
      },
      {
        "id": "c",
        "text": "0.0016 kg",
        "feedback": "This treats a liter as a milliliter in the SI conversion."
      },
      {
        "id": "d",
        "text": "1.6 kg",
        "feedback": "Correct: m = 800(2.0 × 10⁻³) = 1.6 kg."
      }
    ],
    "correct": "d",
    "explanation": "2.0 L = 2.0 × 10⁻³ m³, so m = ρV = 1.6 kg."
  },
  {
    "id": "u8q6",
    "topic": "8.2",
    "prompt": "A uniform pressure of 30 kPa acts perpendicular to a surface of area 4.0 × 10⁻³ m². What is the force magnitude?",
    "options": [
      {
        "id": "a",
        "text": "7.5 × 10⁶ N",
        "feedback": "Force is PA, not P/A."
      },
      {
        "id": "b",
        "text": "120 N",
        "feedback": "Correct: 30000(0.0040) = 120 N."
      },
      {
        "id": "c",
        "text": "0.12 N",
        "feedback": "Convert kilopascals to pascals before multiplying by square meters."
      },
      {
        "id": "d",
        "text": "7500 N",
        "feedback": "This is not the pressure-area product."
      }
    ],
    "correct": "b",
    "explanation": "F = PA = (3.0 × 10⁴ N/m²)(4.0 × 10⁻³ m²) = 120 N."
  },
  {
    "id": "u8q7",
    "topic": "8.2",
    "prompt": "A pressure sensor reads 145 kPa absolute while local atmospheric pressure is 100 kPa. What is the atmospheric gauge pressure?",
    "options": [
      {
        "id": "a",
        "text": "45 kPa",
        "feedback": "Correct: Pgauge = Pabsolute − Patm."
      },
      {
        "id": "b",
        "text": "245 kPa",
        "feedback": "Adding atmospheric pressure is appropriate when converting gauge to absolute, not the reverse."
      },
      {
        "id": "c",
        "text": "145 kPa",
        "feedback": "This is still the absolute pressure."
      },
      {
        "id": "d",
        "text": "−45 kPa",
        "feedback": "The measured absolute pressure is above the atmosphere, so gauge pressure is positive."
      }
    ],
    "correct": "a",
    "explanation": "Pgauge = 145 − 100 = 45 kPa. Absolute and gauge pressures use different zeros."
  },
  {
    "id": "u8q8",
    "topic": "8.2",
    "prompt": "Two open vessels contain still water to the same height. Vessel B has twice the horizontal bottom area of vessel A. How do the bottom absolute pressures compare?",
    "options": [
      {
        "id": "a",
        "text": "PB = 2PA",
        "feedback": "Area changes total force, not pressure at a given depth."
      },
      {
        "id": "b",
        "text": "PB = PA",
        "feedback": "Correct: both pressures equal Patm + ρgh."
      },
      {
        "id": "c",
        "text": "PB = PA/2",
        "feedback": "Pressure does not spread a fixed total liquid force over the bottom in this way."
      },
      {
        "id": "d",
        "text": "PB − Patm = 2(PA − Patm)",
        "feedback": "Equal depth and density give equal gauge pressure."
      }
    ],
    "correct": "b",
    "explanation": "The hydrostatic relation depends on surface pressure, fluid density, and depth. The total bottom forces differ because their areas differ."
  },
  {
    "id": "u8q9",
    "topic": "8.2",
    "prompt": "A graph of absolute pressure P versus depth h in an open uniform liquid has intercept 100 kPa and slope 8.0 kPa/m. With g = 10 m/s², what is the liquid density?",
    "options": [
      {
        "id": "a",
        "text": "800 kg/m³",
        "feedback": "Correct: slope = ρg = 8000 Pa/m, giving ρ = 800 kg/m³."
      },
      {
        "id": "b",
        "text": "8000 kg/m³",
        "feedback": "The slope must be divided by g."
      },
      {
        "id": "c",
        "text": "1000 kg/m³",
        "feedback": "The atmospheric intercept does not determine liquid density."
      },
      {
        "id": "d",
        "text": "80 kg/m³",
        "feedback": "The kilopascal conversion gives 8000 Pa/m, not 800 Pa/m."
      }
    ],
    "correct": "a",
    "explanation": "P = Psurface + ρgh means dP/dh as a graph slope is ρg. Thus ρ = 8000/10 = 800 kg/m³."
  },
  {
    "id": "u8q10",
    "topic": "8.2",
    "prompt": "A liquid remains at rest even though its pressure increases with depth. Why?",
    "options": [
      {
        "id": "a",
        "text": "Pressure is not capable of exerting forces.",
        "feedback": "Pressure represents distributed perpendicular forces."
      },
      {
        "id": "b",
        "text": "The upward resultant pressure force on a fluid element balances its weight.",
        "feedback": "Correct: hydrostatic equilibrium has zero net force, not equal pressure everywhere."
      },
      {
        "id": "c",
        "text": "Gravity is zero inside a fluid.",
        "feedback": "Gravity acts on the fluid and produces the depth gradient."
      },
      {
        "id": "d",
        "text": "A pressure difference always produces downward flow, but it is too slow to notice.",
        "feedback": "A static column can have an exact force balance without flow."
      }
    ],
    "correct": "b",
    "explanation": "For a stationary fluid column, (Pbottom − Ptop)A = ρAhg. The net upward pressure force balances downward gravity."
  },
  {
    "id": "u8q11",
    "topic": "8.2",
    "prompt": "A small horizontal hatch of area 0.010 m² has still water 0.50 m above its top and air at atmospheric pressure beneath it. The water’s free surface is open to the same atmosphere. Neglect hatch weight. What net pressure force acts on it? Use ρwater = 1000 kg/m³ and g = 10 m/s².",
    "options": [
      {
        "id": "a",
        "text": "1000 N downward",
        "feedback": "This counts a typical atmospheric force without canceling the opposite atmospheric contribution."
      },
      {
        "id": "b",
        "text": "50 N downward",
        "feedback": "Correct: Fnet = ρghA = (1000)(10)(0.50)(0.010)."
      },
      {
        "id": "c",
        "text": "1050 N downward",
        "feedback": "That would be the water force if Patm = 100 kPa, not the net force on both faces."
      },
      {
        "id": "d",
        "text": "50 N upward",
        "feedback": "Water pressure on the upper face exceeds the air pressure below."
      }
    ],
    "correct": "b",
    "explanation": "The common atmospheric pressure cancels: ΔP = ρgh = 5000 Pa. Multiplying by 0.010 m² gives 50 N downward."
  },
  {
    "id": "u8q12",
    "topic": "8.3",
    "prompt": "A rigid object of volume 4.0 × 10⁻⁴ m³ is completely submerged in water of density 1000 kg/m³. What buoyant force acts on it? Use g = 10 m/s².",
    "options": [
      {
        "id": "a",
        "text": "0.40 N upward",
        "feedback": "This omits the factor of g."
      },
      {
        "id": "b",
        "text": "Its own weight, whatever its mass",
        "feedback": "Buoyancy is set by displaced fluid, not automatically by object weight."
      },
      {
        "id": "c",
        "text": "4.0 N upward",
        "feedback": "Correct: Fb = ρfluid Vdisplaced g = 4.0 N."
      },
      {
        "id": "d",
        "text": "40 N upward",
        "feedback": "Check the power of ten in the displaced volume."
      }
    ],
    "correct": "c",
    "explanation": "Full submersion makes Vdisplaced equal to the object’s volume. Thus Fb = (1000)(4.0 × 10⁻⁴)(10) = 4.0 N."
  },
  {
    "id": "u8q13",
    "topic": "8.3",
    "prompt": "A block floats freely at rest in one liquid, then is placed in a denser liquid and again floats freely at rest. How do buoyant force and submerged volume change?",
    "options": [
      {
        "id": "a",
        "text": "Buoyant force increases; submerged volume stays the same.",
        "feedback": "The block rises until force balance is restored."
      },
      {
        "id": "b",
        "text": "Both increase.",
        "feedback": "Greater fluid density means less displaced volume is needed to support the same weight."
      },
      {
        "id": "c",
        "text": "Both decrease.",
        "feedback": "The object’s weight has not changed, so equilibrium buoyant force cannot decrease."
      },
      {
        "id": "d",
        "text": "Buoyant force stays the same; submerged volume decreases.",
        "feedback": "Correct: Fb = mg in either free-floating equilibrium, so larger ρfluid requires smaller Vsub."
      }
    ],
    "correct": "d",
    "explanation": "Using mg = ρfluid Vsub g gives Vsub = m/ρfluid. The same object needs the same buoyant force in each final equilibrium."
  },
  {
    "id": "u8q14",
    "topic": "8.3",
    "prompt": "An object weighs 18 N in air and reads 11 N on a scale while fully submerged at rest in liquid. Neglect air buoyancy. What is the liquid’s buoyant force?",
    "options": [
      {
        "id": "a",
        "text": "7 N",
        "feedback": "Correct: T + Fb = W, so Fb = 18 − 11."
      },
      {
        "id": "b",
        "text": "29 N",
        "feedback": "The upward forces sum to the weight; do not add the weight to the tension."
      },
      {
        "id": "c",
        "text": "11 N",
        "feedback": "Eleven newtons is the supporting tension, not the buoyancy."
      },
      {
        "id": "d",
        "text": "18 N",
        "feedback": "Buoyancy equals weight only if it is the sole upward support in equilibrium."
      }
    ],
    "correct": "a",
    "explanation": "With weight down and tension plus buoyancy up, Fb = W − T = 18 − 11 = 7 N."
  },
  {
    "id": "u8q15",
    "topic": "8.3",
    "prompt": "A fully submerged rigid object has average density 1500 kg/m³. It is released from rest in water of density 1000 kg/m³. Neglect drag. What is its initial downward acceleration, in terms of g?",
    "options": [
      {
        "id": "a",
        "text": "g",
        "feedback": "This neglects the upward buoyant force."
      },
      {
        "id": "b",
        "text": "g/3",
        "feedback": "Correct: a = g(1 − ρwater/ρobject) = g(1 − 2/3)."
      },
      {
        "id": "c",
        "text": "2g/3",
        "feedback": "This equals Fb/m, the upward acceleration contribution, not the net downward acceleration."
      },
      {
        "id": "d",
        "text": "3g/2",
        "feedback": "A net downward acceleration larger than g is not possible with only weight downward and buoyancy upward."
      }
    ],
    "correct": "b",
    "explanation": "For object volume V, mg − Fb = ρobject Vg − ρwater Vg. Dividing by m = ρobject V yields a = g(1 − 1000/1500) = g/3 downward."
  },
  {
    "id": "u8q16",
    "topic": "8.3",
    "prompt": "A horizontal fluid slug has length 0.20 m and density 1000 kg/m³. Pressure on its left end is 600 Pa greater than pressure on its right. No other horizontal forces act. What is its acceleration?",
    "options": [
      {
        "id": "a",
        "text": "0.12 m/s² right",
        "feedback": "Use mass ρAℓ; the area cancels."
      },
      {
        "id": "b",
        "text": "3.0 m/s² left",
        "feedback": "The higher left pressure pushes the slug right."
      },
      {
        "id": "c",
        "text": "120 m/s² right",
        "feedback": "This multiplies by length instead of dividing by ρℓ."
      },
      {
        "id": "d",
        "text": "3.0 m/s² right",
        "feedback": "Correct: a = ΔP/(ρℓ) = 600/(1000 × 0.20)."
      }
    ],
    "correct": "d",
    "explanation": "Net force is ΔP A and mass is ρAℓ, so a = ΔP/(ρℓ) = 3.0 m/s² toward the lower-pressure end."
  },
  {
    "id": "u8q17",
    "topic": "8.3",
    "prompt": "A force sensor supports a dense rectangular block while it is lowered upright into uniform water. The block never touches the tank. What should a graph of inferred buoyant force versus lowering depth show once the block is completely submerged?",
    "options": [
      {
        "id": "a",
        "text": "A continued linear increase indefinitely.",
        "feedback": "Absolute pressure increases, but the net buoyant force does not."
      },
      {
        "id": "b",
        "text": "An immediate decrease to zero.",
        "feedback": "A fully submerged object still displaces water."
      },
      {
        "id": "c",
        "text": "A value equal to the block’s full weight for every depth.",
        "feedback": "A supporting force remains because the block is denser than water."
      },
      {
        "id": "d",
        "text": "A constant plateau.",
        "feedback": "Correct: full displaced volume and liquid density stop changing."
      }
    ],
    "correct": "d",
    "explanation": "Before full immersion, displaced volume increases with depth. After full immersion it remains constant, so Fb = ρfluid Vg remains constant."
  },
  {
    "id": "u8q18",
    "topic": "8.3",
    "prompt": "A sealed hollow object has mass 0.90 kg and external volume 1.5 × 10⁻³ m³. It floats freely in water of density 1000 kg/m³. What fraction of its external volume is submerged?",
    "options": [
      {
        "id": "a",
        "text": "1.0",
        "feedback": "The average object density is less than water’s; full submersion is not needed at equilibrium."
      },
      {
        "id": "b",
        "text": "0.40",
        "feedback": "This is the fraction above the surface, not below it."
      },
      {
        "id": "c",
        "text": "0.60",
        "feedback": "Correct: Vsub/V = m/(ρwater V) = 0.90/1.5 = 0.60."
      },
      {
        "id": "d",
        "text": "The metal density must be known before the fraction can be found.",
        "feedback": "The mass and complete external volume already determine average object density."
      }
    ],
    "correct": "c",
    "explanation": "Free floating requires Vsub = m/ρwater = 9.0 × 10⁻⁴ m³. Divide by 1.5 × 10⁻³ m³ to get 0.60."
  },
  {
    "id": "u8q19",
    "topic": "8.4",
    "prompt": "An ideal incompressible fluid flows steadily through a full pipe. The downstream radius is half the upstream radius. What is vdown/vup?",
    "options": [
      {
        "id": "a",
        "text": "1/4",
        "feedback": "A smaller area requires a larger speed for the same volume flow."
      },
      {
        "id": "b",
        "text": "4",
        "feedback": "Correct: area decreases to one quarter, so speed increases by four."
      },
      {
        "id": "c",
        "text": "2",
        "feedback": "Radius must be squared to obtain area."
      },
      {
        "id": "d",
        "text": "1",
        "feedback": "Speed changes when area changes, even though flow rate is conserved."
      }
    ],
    "correct": "b",
    "explanation": "A ∝ r² gives Adown = Aup/4. Continuity then requires vdown = 4vup."
  },
  {
    "id": "u8q20",
    "topic": "8.4",
    "prompt": "Water moves at 3.0 m/s through a pipe of area 2.0 × 10⁻⁴ m². How much volume passes in 20 s?",
    "options": [
      {
        "id": "a",
        "text": "6.0 × 10⁻⁴ m³",
        "feedback": "This is the volume per second, not the total over 20 s."
      },
      {
        "id": "b",
        "text": "3.0 × 10⁻⁵ m³",
        "feedback": "Multiply flow rate by time rather than dividing."
      },
      {
        "id": "c",
        "text": "0.12 m³",
        "feedback": "Check the exponent of the pipe area."
      },
      {
        "id": "d",
        "text": "0.012 m³",
        "feedback": "Correct: ΔV = AvΔt = (2.0 × 10⁻⁴)(3.0)(20)."
      }
    ],
    "correct": "d",
    "explanation": "Q = Av = 6.0 × 10⁻⁴ m³/s; ΔV = QΔt = 0.012 m³ = 12 L."
  },
  {
    "id": "u8q21",
    "topic": "8.4",
    "prompt": "Ideal water flows horizontally through a full pipe and speeds up from 2.0 m/s at point 1 to 4.0 m/s at point 2. Density is 1000 kg/m³ and no pump or losses occur. What is P₂ − P₁?",
    "options": [
      {
        "id": "a",
        "text": "+6000 Pa",
        "feedback": "Pressure decreases to supply the increase in kinetic energy."
      },
      {
        "id": "b",
        "text": "−2000 Pa",
        "feedback": "Bernoulli uses the difference of squared speeds, not simply the speed difference."
      },
      {
        "id": "c",
        "text": "−6000 Pa",
        "feedback": "Correct: P₂ − P₁ = ½ρ(v₁² − v₂²) = 500(4 − 16)."
      },
      {
        "id": "d",
        "text": "0 Pa",
        "feedback": "Equal height removes gravitational terms, but the kinetic terms still change."
      }
    ],
    "correct": "c",
    "explanation": "At equal heights, P₁ + ½ρv₁² = P₂ + ½ρv₂². Thus P₂ − P₁ = −6000 Pa."
  },
  {
    "id": "u8q22",
    "topic": "8.4",
    "prompt": "Water flows steadily through a full constant-area ideal pipe from point 1 to point 2, which is 1.5 m higher. No pump or losses occur. With ρ = 1000 kg/m³ and g = 10 m/s², what is P₂ − P₁?",
    "options": [
      {
        "id": "a",
        "text": "+15000 Pa",
        "feedback": "Rising fluid gains gravitational energy, requiring a pressure decrease at unchanged speed."
      },
      {
        "id": "b",
        "text": "0 Pa",
        "feedback": "Constant area fixes speed, not pressure when height changes."
      },
      {
        "id": "c",
        "text": "−15000 Pa",
        "feedback": "Correct: continuity gives equal speeds and ΔP = −ρgΔy."
      },
      {
        "id": "d",
        "text": "The speed must increase by √(2gΔy).",
        "feedback": "Continuity prevents a speed change in a full constant-area pipe carrying steady incompressible flow."
      }
    ],
    "correct": "c",
    "explanation": "A₁ = A₂ implies v₁ = v₂. Bernoulli then reduces to P₂ − P₁ = −ρg(1.5 m) = −15000 Pa."
  },
  {
    "id": "u8q23",
    "topic": "8.4",
    "prompt": "A large tank open to air has a small outlet 0.80 m below its free surface. Neglect surface speed and losses. What is the exit speed? Use g = 10 m/s².",
    "options": [
      {
        "id": "a",
        "text": "8.0 m/s",
        "feedback": "Use the square root after evaluating 2gh."
      },
      {
        "id": "b",
        "text": "2.8 m/s",
        "feedback": "This omits the factor of two in ½ρv²."
      },
      {
        "id": "c",
        "text": "4.0 m/s",
        "feedback": "Correct: v = √(2gh) = √16."
      },
      {
        "id": "d",
        "text": "16 m/s",
        "feedback": "Sixteen has units m²/s² and is v², not v."
      }
    ],
    "correct": "c",
    "explanation": "Equal atmospheric pressures cancel and the surface speed is negligible. Thus ρgh = ½ρv² and v = √[2(10)(0.80)] = 4.0 m/s."
  },
  {
    "id": "u8q24",
    "topic": "8.4",
    "prompt": "Students test Torricelli’s model by measuring exit speed v for several surface-to-hole heights h in a large open tank. Which plot should be linear with slope 2g?",
    "options": [
      {
        "id": "a",
        "text": "v² versus h",
        "feedback": "Correct: v² = 2gh."
      },
      {
        "id": "b",
        "text": "v versus h",
        "feedback": "The model predicts v ∝ √h, so this is curved."
      },
      {
        "id": "c",
        "text": "h versus v²",
        "feedback": "This is linear, but its slope is 1/(2g)."
      },
      {
        "id": "d",
        "text": "v² versus √h",
        "feedback": "Squaring speed already makes it proportional to h, not √h."
      }
    ],
    "correct": "a",
    "explanation": "The equation v² = 2gh directly matches a vertical variable v² and horizontal variable h. Slope units are m/s²."
  },
  {
    "id": "u8q25",
    "topic": "8.4",
    "prompt": "A steady incompressible flow enters a junction at 9.0 × 10⁻⁴ m³/s. One branch carries 3.0 × 10⁻⁴ m³/s. The second branch is full and has area 2.0 × 10⁻⁴ m². There are no leaks or storage. What is the speed in the second branch?",
    "options": [
      {
        "id": "a",
        "text": "3.0 m/s",
        "feedback": "Correct: Q₂ = 9.0 × 10⁻⁴ − 3.0 × 10⁻⁴ = 6.0 × 10⁻⁴ m³/s, then v₂ = Q₂/A₂."
      },
      {
        "id": "b",
        "text": "4.5 m/s",
        "feedback": "This assigns the entire incoming flow to the second branch."
      },
      {
        "id": "c",
        "text": "1.5 m/s",
        "feedback": "This uses the first branch’s flow rather than the remaining flow."
      },
      {
        "id": "d",
        "text": "6.0 m/s",
        "feedback": "The missing factor comes from dividing the remaining flow by the actual branch area."
      }
    ],
    "correct": "a",
    "explanation": "Continuity at a junction conserves the sum of flow rates: Qin = Q₁ + Q₂. Therefore v₂ = (9.0 − 3.0) × 10⁻⁴/(2.0 × 10⁻⁴) = 3.0 m/s."
  }
];
