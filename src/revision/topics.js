// AQA A level topics, down to subtopic. Item ids are saved with students' ratings:
// never rename or reuse one. "papers" lists the papers a topic is examined in.
export const METHODS = {
  "pq": {
    "name": "Exam questions",
    "how": "Past-paper and topic questions, marked strictly against the mark scheme. Redo the ones you dropped marks on a week later."
  },
  "wk": {
    "name": "Worked examples",
    "how": "Study a full solution, cover it, then reproduce it yourself step by step. Move to unseen questions once you can."
  },
  "fc": {
    "name": "Flashcards",
    "how": "For facts, definitions and formulas. Test yourself rather than rereading, and space it out (Anki or a Leitner box)."
  },
  "bl": {
    "name": "Blurting",
    "how": "Write everything you remember on a blank page, check it against your notes, then fill the gaps in another colour."
  },
  "dg": {
    "name": "Diagram drills",
    "how": "Draw the diagram from memory, fully labelled, then explain each shift or area in one sentence."
  },
  "es": {
    "name": "Essay plans",
    "how": "Plan past long questions in ten minutes: points, chains of analysis, evaluation and a final judgement."
  },
  "lay": {
    "name": "Layout practice",
    "how": "Produce the full statement from a trial balance or data, in the exact format, against the clock."
  },
  "tt": {
    "name": "Teach it",
    "how": "Explain it out loud as if teaching a friend. Wherever you hesitate is a gap to fix."
  },
  "mm": {
    "name": "Mind map",
    "how": "Put the whole topic on one page, linking causes, effects, policies and other topics."
  }
};

export const COURSES = [
 {
  "id": "fm",
  "name": "Further Maths",
  "full": "AQA A Level Further Mathematics (7367)",
  "groups": [
   {
    "name": "Compulsory content (Papers 1 and 2)",
    "topics": [
     {
      "id": "fm-A",
      "code": "A",
      "name": "Proof",
      "papers": [
       1,
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Learn the four-part structure (basis, assumption, inductive step, conclusion) and write the conclusion sentence in full: it carries a mark. Do one question of each type until the inductive step feels routine.",
      "items": [
       {
        "id": "fm-A1a",
        "code": "A1",
        "name": "Proof by induction: sums of series"
       },
       {
        "id": "fm-A1b",
        "code": "A1",
        "name": "Proof by induction: divisibility"
       },
       {
        "id": "fm-A1c",
        "code": "A1",
        "name": "Proof by induction: powers of matrices"
       }
      ]
     },
     {
      "id": "fm-B",
      "code": "B",
      "name": "Complex numbers",
      "papers": [
       1,
       2
      ],
      "methods": [
       "pq",
       "wk"
      ],
      "tip": "Drill conversions and arithmetic until they're quick, then do full exam questions on loci and de Moivre. Always sketch the Argand diagram: it catches wrong-quadrant arguments.",
      "items": [
       {
        "id": "fm-B1",
        "code": "B1",
        "name": "Solve quadratics, cubics and quartics with complex roots"
       },
       {
        "id": "fm-B2",
        "code": "B2",
        "name": "Add, subtract, multiply and divide in the form x + iy"
       },
       {
        "id": "fm-B3",
        "code": "B3",
        "name": "Complex conjugates; non-real roots come in conjugate pairs"
       },
       {
        "id": "fm-B4",
        "code": "B4",
        "name": "Argand diagrams"
       },
       {
        "id": "fm-B5",
        "code": "B5",
        "name": "Convert between Cartesian and modulus–argument form"
       },
       {
        "id": "fm-B6",
        "code": "B6",
        "name": "Multiply and divide in modulus–argument form"
       },
       {
        "id": "fm-B7",
        "code": "B7",
        "name": "Loci and regions in the Argand diagram, e.g. |z − a| = r, arg(z − a) = θ"
       },
       {
        "id": "fm-B8a",
        "code": "B8",
        "name": "De Moivre's theorem: multiple-angle formulae (cos nθ, sinⁿθ)"
       },
       {
        "id": "fm-B8b",
        "code": "B8",
        "name": "De Moivre's theorem: sums of series"
       },
       {
        "id": "fm-B9",
        "code": "B9",
        "name": "Exponential form: e^{iθ} = cos θ + i sin θ, z = re^{iθ}"
       },
       {
        "id": "fm-B10",
        "code": "B10",
        "name": "nth roots of a complex number (regular n-gon)"
       },
       {
        "id": "fm-B11",
        "code": "B11",
        "name": "Roots of unity in geometric problems"
       }
      ]
     },
     {
      "id": "fm-C",
      "code": "C",
      "name": "Matrices",
      "papers": [
       1,
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Do 3×3 determinants and inverses by hand until fast, then check them on your calculator. Invariant lines and eigenvectors are where marks go: practise those from past papers.",
      "items": [
       {
        "id": "fm-C1",
        "code": "C1",
        "name": "Add, subtract and multiply matrices; scalar multiples"
       },
       {
        "id": "fm-C2",
        "code": "C2",
        "name": "Zero and identity matrices"
       },
       {
        "id": "fm-C3a",
        "code": "C3",
        "name": "2D transformations: reflections, rotations, enlargements, stretches, shears; combining them"
       },
       {
        "id": "fm-C3b",
        "code": "C3",
        "name": "3D transformations: reflections in x = 0, y = 0, z = 0 and rotations about the axes"
       },
       {
        "id": "fm-C4",
        "code": "C4",
        "name": "Invariant points and invariant lines"
       },
       {
        "id": "fm-C5",
        "code": "C5",
        "name": "Determinants as area and volume scale factors (including orientation)"
       },
       {
        "id": "fm-C6",
        "code": "C6",
        "name": "Singular matrices; inverses of 2×2 and 3×3 matrices"
       },
       {
        "id": "fm-C7",
        "code": "C7",
        "name": "Solve three simultaneous equations using the inverse matrix"
       },
       {
        "id": "fm-C8",
        "code": "C8",
        "name": "When three equations have no unique solution: consistency and what it means"
       },
       {
        "id": "fm-C9",
        "code": "C9",
        "name": "Factorise determinants using row and column operations"
       },
       {
        "id": "fm-C10",
        "code": "C10",
        "name": "Eigenvalues, eigenvectors and the characteristic equation"
       },
       {
        "id": "fm-C11",
        "code": "C11",
        "name": "Diagonalisation: M = UDU⁻¹ and Mⁿ = UDⁿU⁻¹"
       }
      ]
     },
     {
      "id": "fm-D",
      "code": "D",
      "name": "Further algebra and functions",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcards for the standard Maclaurin series, their ranges of validity and the conic equations. The rest is technique: drill rational inequalities and the 'quadratic theory' method for ranges.",
      "items": [
       {
        "id": "fm-D1",
        "code": "D1",
        "name": "Roots and coefficients of quadratics, cubics and quartics"
       },
       {
        "id": "fm-D2",
        "code": "D2",
        "name": "New polynomial whose roots are a transformation of the old roots"
       },
       {
        "id": "fm-D3",
        "code": "D3",
        "name": "Standard sums Σr, Σr², Σr³ and other series"
       },
       {
        "id": "fm-D4",
        "code": "D4",
        "name": "Method of differences (including with partial fractions)"
       },
       {
        "id": "fm-D5",
        "code": "D5",
        "name": "Maclaurin series, including the general term"
       },
       {
        "id": "fm-D6",
        "code": "D6",
        "name": "Standard Maclaurin series (eˣ, ln(1 + x), sin x, cos x, (1 + x)ⁿ) and ranges of validity"
       },
       {
        "id": "fm-D7",
        "code": "D7",
        "name": "Limits using Maclaurin series or l'Hôpital's rule"
       },
       {
        "id": "fm-D8",
        "code": "D8",
        "name": "Cubic and quartic inequalities"
       },
       {
        "id": "fm-D9",
        "code": "D9",
        "name": "Rational inequalities, e.g. (ax + b)/(cx + d) < ex + f"
       },
       {
        "id": "fm-D10",
        "code": "D10",
        "name": "Modulus functions and inequalities"
       },
       {
        "id": "fm-D11",
        "code": "D11",
        "name": "Sketch y = 1/f(x) from y = f(x)"
       },
       {
        "id": "fm-D12",
        "code": "D12",
        "name": "Graphs of (ax + b)/(cx + d): asymptotes, intercepts, intersections"
       },
       {
        "id": "fm-D13",
        "code": "D13",
        "name": "Graphs of rational functions with quadratics, including oblique asymptotes"
       },
       {
        "id": "fm-D14",
        "code": "D14",
        "name": "Range and stationary points of rational functions without calculus"
       },
       {
        "id": "fm-D15",
        "code": "D15",
        "name": "Conics: parabola y² = 4ax, ellipse, hyperbola, xy = c²"
       },
       {
        "id": "fm-D16",
        "code": "D16",
        "name": "Transformations of curves, including reflections in y = ±x"
       }
      ]
     },
     {
      "id": "fm-E",
      "code": "E",
      "name": "Further calculus",
      "papers": [
       1,
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Keep a one-page sheet of standard integrals and substitutions, then do mixed sets so you learn to spot which method each integral needs. Learn reduction formulae from worked examples first.",
      "items": [
       {
        "id": "fm-E1",
        "code": "E1",
        "name": "Improper integrals"
       },
       {
        "id": "fm-E2",
        "code": "E2",
        "name": "Volumes of revolution"
       },
       {
        "id": "fm-E3",
        "code": "E3",
        "name": "Mean value of a function"
       },
       {
        "id": "fm-E4",
        "code": "E4",
        "name": "Partial fractions with quadratic factors"
       },
       {
        "id": "fm-E5",
        "code": "E5",
        "name": "Differentiate inverse trig functions"
       },
       {
        "id": "fm-E6",
        "code": "E6",
        "name": "Integrals giving arcsin and arctan; trig substitutions"
       },
       {
        "id": "fm-E7",
        "code": "E7",
        "name": "Arc length and area of a surface of revolution"
       },
       {
        "id": "fm-E8",
        "code": "E8",
        "name": "Reduction formulae"
       },
       {
        "id": "fm-E9",
        "code": "E9",
        "name": "Limits of xᵏe⁻ˣ and xᵏ ln x in improper integrals"
       }
      ]
     },
     {
      "id": "fm-F",
      "code": "F",
      "name": "Further vectors",
      "papers": [
       1,
       2
      ],
      "methods": [
       "wk",
       "pq",
       "fc"
      ],
      "tip": "Sketch every situation. Flashcard the forms of line and plane equations and the angle and distance methods, then do full exam questions. For three planes, learn to tell the point, sheaf, prism and parallel cases apart from the equations.",
      "items": [
       {
        "id": "fm-F1",
        "code": "F1",
        "name": "Equation of a line in 3D: vector and Cartesian forms"
       },
       {
        "id": "fm-F2",
        "code": "F2",
        "name": "Equation of a plane: vector, r·n = d and Cartesian forms"
       },
       {
        "id": "fm-F3",
        "code": "F3",
        "name": "Angles between two lines, two planes, and a line and a plane"
       },
       {
        "id": "fm-F4",
        "code": "F4",
        "name": "Testing for perpendicular vectors with the scalar product"
       },
       {
        "id": "fm-F5",
        "code": "F5",
        "name": "Vector product; line as (r − a) × b = 0; area of a triangle"
       },
       {
        "id": "fm-F6a",
        "code": "F6",
        "name": "Intersection of two lines, and of a line and a plane"
       },
       {
        "id": "fm-xplanes",
        "code": "",
        "name": "Intersection of three planes: unique point, sheaf, prism, parallel planes"
       },
       {
        "id": "fm-F6b",
        "code": "F6",
        "name": "Perpendicular distances: point to line, point to plane, between two lines"
       }
      ]
     },
     {
      "id": "fm-G",
      "code": "G",
      "name": "Polar coordinates",
      "papers": [
       1,
       2
      ],
      "methods": [
       "pq"
      ],
      "tip": "Sketch by working out r at key angles. For areas, sketch first and check your limits: most lost marks are wrong limits or a missing ½.",
      "items": [
       {
        "id": "fm-G1",
        "code": "G1",
        "name": "Convert between polar and Cartesian forms"
       },
       {
        "id": "fm-G2",
        "code": "G2",
        "name": "Sketch polar curves r = f(θ)"
       },
       {
        "id": "fm-G3",
        "code": "G3",
        "name": "Area enclosed by a polar curve"
       }
      ]
     },
     {
      "id": "fm-H",
      "code": "H",
      "name": "Hyperbolic functions",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcards for definitions, identities, derivatives and log forms (Osborn's rule turns trig identities into hyperbolic ones). Practise deriving the log forms: they're a favourite 'show that'.",
      "items": [
       {
        "id": "fm-H1",
        "code": "H1",
        "name": "Definitions and graphs of sinh, cosh, tanh, sech, cosech, coth"
       },
       {
        "id": "fm-H2",
        "code": "H2",
        "name": "Differentiate and integrate hyperbolic functions"
       },
       {
        "id": "fm-H3",
        "code": "H3",
        "name": "Inverse hyperbolic functions: domains and ranges"
       },
       {
        "id": "fm-H4",
        "code": "H4",
        "name": "Logarithmic forms of arsinh, arcosh and artanh"
       },
       {
        "id": "fm-H5",
        "code": "H5",
        "name": "Integrals giving arsinh and arcosh; hyperbolic substitutions"
       },
       {
        "id": "fm-H6",
        "code": "H6",
        "name": "Hyperbolic identities"
       },
       {
        "id": "fm-H7",
        "code": "H7",
        "name": "Proofs using hyperbolic definitions and identities"
       }
      ]
     },
     {
      "id": "fm-I",
      "code": "I",
      "name": "Differential equations",
      "papers": [
       1,
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Flashcard the three auxiliary-equation cases and the trial forms for particular integrals, then do many full questions: the method is long, so accuracy under time pressure is what counts.",
      "items": [
       {
        "id": "fm-I1",
        "code": "I1",
        "name": "Integrating factor for dy/dx + P(x)y = Q(x)"
       },
       {
        "id": "fm-I2",
        "code": "I2",
        "name": "General and particular solutions"
       },
       {
        "id": "fm-I3",
        "code": "I3",
        "name": "Modelling with differential equations"
       },
       {
        "id": "fm-I4",
        "code": "I4",
        "name": "Second-order homogeneous equations: the auxiliary equation"
       },
       {
        "id": "fm-I5",
        "code": "I5",
        "name": "Second-order non-homogeneous: complementary function + particular integral"
       },
       {
        "id": "fm-I6",
        "code": "I6",
        "name": "Real, repeated and complex roots of the auxiliary equation"
       },
       {
        "id": "fm-I7",
        "code": "I7",
        "name": "Simple harmonic motion: ẍ = −ω²x"
       },
       {
        "id": "fm-I8",
        "code": "I8",
        "name": "Damped oscillations: light, critical and heavy damping"
       },
       {
        "id": "fm-I9",
        "code": "I9",
        "name": "Coupled first-order simultaneous equations (e.g. predator–prey)"
       },
       {
        "id": "fm-I10",
        "code": "I10",
        "name": "Hooke's law to set up the SHM equation"
       },
       {
        "id": "fm-I11",
        "code": "I11",
        "name": "Damping proportional to velocity"
       }
      ]
     },
     {
      "id": "fm-J",
      "code": "J",
      "name": "Numerical methods",
      "papers": [
       1,
       2
      ],
      "methods": [
       "pq"
      ],
      "tip": "Quick marks if you're careful. Set your working out as a table and use your calculator's memory so you never round in the middle of a method.",
      "items": [
       {
        "id": "fm-J1",
        "code": "J1",
        "name": "Mid-ordinate rule and Simpson's rule"
       },
       {
        "id": "fm-J2",
        "code": "J2",
        "name": "Euler's step-by-step method"
       },
       {
        "id": "fm-J3",
        "code": "J3",
        "name": "Improved Euler method"
       }
      ]
     }
    ]
   },
   {
    "name": "Mechanics option (Paper 3)",
    "topics": [
     {
      "id": "fm-MA",
      "code": "MA",
      "name": "Dimensional analysis",
      "papers": [
       3
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard the dimensions of common quantities (force MLT⁻², energy ML²T⁻², power ML²T⁻³). After that the questions follow a fixed pattern.",
      "items": [
       {
        "id": "fm-MA1",
        "code": "MA1",
        "name": "Dimensions of quantities; checking a formula is consistent"
       },
       {
        "id": "fm-MA2",
        "code": "MA2",
        "name": "Predicting formulae and finding unknown powers"
       }
      ]
     },
     {
      "id": "fm-MB",
      "code": "MB",
      "name": "Momentum and collisions",
      "papers": [
       3
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Draw before-and-after diagrams with a positive direction every time: most errors are sign errors. Use Newton's experimental law in one form and stick to it.",
      "items": [
       {
        "id": "fm-MB1",
        "code": "MB1",
        "name": "Conservation of momentum in 1D and 2D"
       },
       {
        "id": "fm-MB2",
        "code": "MB2",
        "name": "Coefficient of restitution: direct collisions and impacts with a wall"
       },
       {
        "id": "fm-MB3",
        "code": "MB3",
        "name": "Impulse = change in momentum, including in 2D"
       },
       {
        "id": "fm-MB4",
        "code": "MB4",
        "name": "Impulse of a variable force: I = ∫F dt"
       }
      ]
     },
     {
      "id": "fm-MC",
      "code": "MC",
      "name": "Work, energy and power",
      "papers": [
       3
      ],
      "methods": [
       "pq",
       "fc"
      ],
      "tip": "Write an energy equation with every term labelled (KE, GPE, EPE, work against resistance). Flashcard T = λx/l and EPE = λx²/2l.",
      "items": [
       {
        "id": "fm-MC1",
        "code": "MC1",
        "name": "Work done by a force, including at an angle (Fd cos θ)"
       },
       {
        "id": "fm-MC2",
        "code": "MC2",
        "name": "Gravitational potential energy and conservation of energy"
       },
       {
        "id": "fm-MC3",
        "code": "MC3",
        "name": "Kinetic energy and the work–energy principle"
       },
       {
        "id": "fm-MC4",
        "code": "MC4",
        "name": "Hooke's law and modulus of elasticity"
       },
       {
        "id": "fm-MC5",
        "code": "MC5",
        "name": "Work done by a variable force: ∫F dx"
       },
       {
        "id": "fm-MC6",
        "code": "MC6",
        "name": "Elastic potential energy"
       },
       {
        "id": "fm-MC7",
        "code": "MC7",
        "name": "Power: P = Fv, greatest speed and acceleration"
       }
      ]
     },
     {
      "id": "fm-MD",
      "code": "MD",
      "name": "Circular motion",
      "papers": [
       3
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Draw a force diagram and mark the acceleration towards the centre separately. For vertical circles, combine energy (speed at a point) with F = ma towards the centre (tension or reaction).",
      "items": [
       {
        "id": "fm-MD1",
        "code": "MD1",
        "name": "Motion in a circle at constant speed"
       },
       {
        "id": "fm-MD2",
        "code": "MD2",
        "name": "Angular speed in rad s⁻¹ and revolutions per minute"
       },
       {
        "id": "fm-MD3",
        "code": "MD3",
        "name": "v = rω, a = rω² = v²/r"
       },
       {
        "id": "fm-MD4",
        "code": "MD4",
        "name": "Position, velocity and acceleration vectors in circular motion"
       },
       {
        "id": "fm-MD5",
        "code": "MD5",
        "name": "Conical pendulum (one or two strings)"
       },
       {
        "id": "fm-MD6",
        "code": "MD6",
        "name": "Vertical circles and the conditions to complete the circle"
       }
      ]
     },
     {
      "id": "fm-ME",
      "code": "ME",
      "name": "Centres of mass and moments",
      "papers": [
       3
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Use a table of masses and positions for composite bodies. For sliding vs toppling, find each condition separately and compare which happens first.",
      "items": [
       {
        "id": "fm-ME1",
        "code": "ME1",
        "name": "Centre of mass of a system of particles"
       },
       {
        "id": "fm-ME2",
        "code": "ME2",
        "name": "Centre of mass of composite bodies"
       },
       {
        "id": "fm-ME3",
        "code": "ME3",
        "name": "Centre of mass of a lamina by integration"
       },
       {
        "id": "fm-ME4",
        "code": "ME4",
        "name": "Centre of mass of a solid of revolution by integration"
       },
       {
        "id": "fm-ME5",
        "code": "ME5",
        "name": "Sliding and toppling; suspended bodies"
       },
       {
        "id": "fm-ME6",
        "code": "ME6",
        "name": "Rigid bodies in equilibrium: moments and couples"
       }
      ]
     }
    ]
   },
   {
    "name": "Statistics option (Paper 3)",
    "topics": [
     {
      "id": "fm-SA",
      "code": "SA",
      "name": "Discrete random variables",
      "papers": [
       3
      ],
      "methods": [
       "pq"
      ],
      "tip": "Mostly routine: lay tables out neatly and know Var(X) = E(X²) − (E(X))² cold. Practise E and Var of aX + b until automatic.",
      "items": [
       {
        "id": "fm-SA1",
        "code": "SA1",
        "name": "Discrete random variables as tables or functions; probabilities"
       },
       {
        "id": "fm-SA3",
        "code": "SA3",
        "name": "Mean, variance, standard deviation, mode and median"
       },
       {
        "id": "fm-SA4",
        "code": "SA4",
        "name": "E(X), E(X²) and Var(X)"
       },
       {
        "id": "fm-SA5",
        "code": "SA5",
        "name": "E and Var of aX + b, and E(g(X))"
       },
       {
        "id": "fm-SA6",
        "code": "SA6",
        "name": "Discrete uniform distribution"
       }
      ]
     },
     {
      "id": "fm-SB",
      "code": "SB",
      "name": "Poisson distribution",
      "papers": [
       3
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard the conditions for a Poisson model with a context sentence for each. In hypothesis tests, write hypotheses in terms of λ and conclude in context.",
      "items": [
       {
        "id": "fm-SB1",
        "code": "SB1",
        "name": "Conditions for a Poisson model; X ~ Po(λ)"
       },
       {
        "id": "fm-SB2",
        "code": "SB2",
        "name": "Poisson probabilities"
       },
       {
        "id": "fm-SB3",
        "code": "SB3",
        "name": "Mean and variance of a Poisson distribution"
       },
       {
        "id": "fm-SB4",
        "code": "SB4",
        "name": "Sum of independent Poisson variables"
       },
       {
        "id": "fm-SB5",
        "code": "SB5",
        "name": "Hypothesis test for the mean of a Poisson distribution"
       }
      ]
     },
     {
      "id": "fm-SC",
      "code": "SC",
      "name": "Type I and Type II errors",
      "papers": [
       3
      ],
      "methods": [
       "tt",
       "pq"
      ],
      "tip": "Explain Type I, Type II and power out loud with an example until the definitions are second nature, then practise calculating them for binomial, Poisson and normal tests.",
      "items": [
       {
        "id": "fm-SC1",
        "code": "SC1",
        "name": "Type I and Type II errors in context; P(Type I error)"
       },
       {
        "id": "fm-SC2",
        "code": "SC2",
        "name": "P(Type II error) and the power of a test"
       }
      ]
     },
     {
      "id": "fm-SD",
      "code": "SD",
      "name": "Continuous random variables",
      "papers": [
       3
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Practise moving between f(x) and F(x) by integrating and differentiating. Sketching the pdf helps you check medians and probabilities make sense.",
      "items": [
       {
        "id": "fm-SD1",
        "code": "SD1",
        "name": "Probability density functions (including mixed discrete/continuous)"
       },
       {
        "id": "fm-SD2",
        "code": "SD2",
        "name": "Probabilities from a pdf"
       },
       {
        "id": "fm-SD3",
        "code": "SD3",
        "name": "Median and quartiles"
       },
       {
        "id": "fm-SD4",
        "code": "SD4",
        "name": "Mean, variance and standard deviation"
       },
       {
        "id": "fm-SD5",
        "code": "SD5",
        "name": "E and Var of linear functions; E(g(X))"
       },
       {
        "id": "fm-SD6",
        "code": "SD6",
        "name": "Cumulative distribution function F(x)"
       },
       {
        "id": "fm-SD7",
        "code": "SD7",
        "name": "Rectangular (continuous uniform) distribution"
       },
       {
        "id": "fm-SD8",
        "code": "SD8",
        "name": "E(X + Y) and Var(X + Y) for independent variables"
       }
      ]
     },
     {
      "id": "fm-SE",
      "code": "SE",
      "name": "Chi-squared tests for association",
      "papers": [
       3
      ],
      "methods": [
       "pq",
       "wk"
      ],
      "tip": "Set out observed, expected and (O − E)²/E in a table. Marks go on degrees of freedom after combining cells, and on conclusions not written in context.",
      "items": [
       {
        "id": "fm-SE1",
        "code": "SE1",
        "name": "Contingency tables"
       },
       {
        "id": "fm-SE2",
        "code": "SE2",
        "name": "The χ² statistic and degrees of freedom"
       },
       {
        "id": "fm-SE3",
        "code": "SE3",
        "name": "Expected frequencies must be over 5: combining cells"
       },
       {
        "id": "fm-SE4",
        "code": "SE4",
        "name": "Interpreting where the association comes from"
       },
       {
        "id": "fm-SE5",
        "code": "SE5",
        "name": "Yates' correction"
       }
      ]
     },
     {
      "id": "fm-SF",
      "code": "SF",
      "name": "Exponential distribution",
      "papers": [
       3
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Learn the proofs of the mean and variance from worked examples, and the link to Poisson events. Probabilities are quick once you use F(x) = 1 − e^(−λx).",
      "items": [
       {
        "id": "fm-SF1",
        "code": "SF1",
        "name": "Conditions for an exponential model; pdf and cdf"
       },
       {
        "id": "fm-SF2",
        "code": "SF2",
        "name": "Probabilities"
       },
       {
        "id": "fm-SF3",
        "code": "SF3",
        "name": "Proofs of the mean, variance and standard deviation"
       },
       {
        "id": "fm-SF4",
        "code": "SF4",
        "name": "Link to Poisson: time between events"
       }
      ]
     },
     {
      "id": "fm-SG",
      "code": "SG",
      "name": "One-sample t-test",
      "papers": [
       3
      ],
      "methods": [
       "pq",
       "fc"
      ],
      "tip": "Know when to use t rather than z (small sample, unknown variance) and use n − 1 degrees of freedom. Always conclude in context.",
      "items": [
       {
        "id": "fm-SG1",
        "code": "SG1",
        "name": "t-test for the mean of a normal distribution with unknown variance"
       }
      ]
     },
     {
      "id": "fm-SH",
      "code": "SH",
      "name": "Confidence intervals",
      "papers": [
       3
      ],
      "methods": [
       "pq",
       "fc"
      ],
      "tip": "Flashcard which interval to use when (known variance, large sample, small sample with t). Practise interpreting an interval: does it contain the claimed value?",
      "items": [
       {
        "id": "fm-SH1",
        "code": "SH1",
        "name": "Confidence interval for a normal mean, known variance"
       },
       {
        "id": "fm-SH2",
        "code": "SH2",
        "name": "Large-sample interval, unknown variance"
       },
       {
        "id": "fm-SH3",
        "code": "SH3",
        "name": "Drawing conclusions from confidence intervals"
       },
       {
        "id": "fm-SH4",
        "code": "SH4",
        "name": "Small-sample interval using the t-distribution"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "acc",
  "name": "Accounting",
  "full": "AQA A Level Accounting (7127)",
  "groups": [
   {
    "name": "Topics",
    "topics": [
     {
      "id": "acc-3.1",
      "code": "3.1",
      "name": "Role of the accountant in business",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc"
      ],
      "tip": "Short theory topic: flashcards for the definitions, then practise the multiple-choice and short-answer questions.",
      "items": [
       {
        "id": "acc-3.1a",
        "code": "",
        "name": "Responsibilities of the accountant"
       },
       {
        "id": "acc-3.1b",
        "code": "",
        "name": "Financial vs management accounting"
       },
       {
        "id": "acc-3.1c",
        "code": "",
        "name": "Accounting information systems"
       }
      ]
     },
     {
      "id": "acc-3.2",
      "code": "3.2",
      "name": "Types of business organisation",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard each business type and source of finance with one benefit and one risk. Exam answers must apply these to the business in the question.",
      "items": [
       {
        "id": "acc-3.2a",
        "code": "",
        "name": "Sole traders, partnerships, Ltd and plc: benefits and risks"
       },
       {
        "id": "acc-3.2b",
        "code": "",
        "name": "Sources of finance: capital, overdraft, loan, mortgage, shares, debentures"
       }
      ]
     },
     {
      "id": "acc-3.3",
      "code": "3.3",
      "name": "Double entry model",
      "papers": [
       1,
       2
      ],
      "methods": [
       "pq",
       "lay"
      ],
      "tip": "The foundation for everything. Post transactions into T-accounts until debit and credit are automatic (DEAD CLIC: debit expenses, assets, drawings; credit liabilities, income, capital).",
      "items": [
       {
        "id": "acc-3.3a",
        "code": "",
        "name": "Source documents"
       },
       {
        "id": "acc-3.3b",
        "code": "",
        "name": "Books of prime entry: day books, general journal, three-column cash book"
       },
       {
        "id": "acc-3.3c",
        "code": "",
        "name": "Ledgers: receivables, payables and general"
       },
       {
        "id": "acc-3.3d",
        "code": "",
        "name": "Trade and cash discounts"
       },
       {
        "id": "acc-3.3e",
        "code": "",
        "name": "Irrecoverable debts and contra entries"
       },
       {
        "id": "acc-3.3f",
        "code": "",
        "name": "Capital vs revenue expenditure and income"
       },
       {
        "id": "acc-3.3g",
        "code": "",
        "name": "Year-end adjustments: accruals, prepayments, inventory"
       },
       {
        "id": "acc-3.3h",
        "code": "",
        "name": "Depreciation: straight-line and reducing balance"
       },
       {
        "id": "acc-3.3i",
        "code": "",
        "name": "Income statement and statement of financial position from a trial balance"
       }
      ]
     },
     {
      "id": "acc-3.4",
      "code": "3.4",
      "name": "Verification of accounting records",
      "papers": [
       1
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard each type of error with an example. Then drill suspense account and corrected-profit questions, using a table of + and − adjustments.",
      "items": [
       {
        "id": "acc-3.4a",
        "code": "",
        "name": "Trial balance"
       },
       {
        "id": "acc-3.4b",
        "code": "",
        "name": "Bank reconciliation statements"
       },
       {
        "id": "acc-3.4c",
        "code": "",
        "name": "Sales and purchases ledger control accounts"
       },
       {
        "id": "acc-3.4d",
        "code": "",
        "name": "Errors shown by a trial balance: addition, partial omission, transposition, unequal posting"
       },
       {
        "id": "acc-3.4e",
        "code": "",
        "name": "Errors not shown: commission, complete reversal, compensating, omission, original entry, principle"
       },
       {
        "id": "acc-3.4f",
        "code": "",
        "name": "Correcting errors: journal entries and suspense accounts"
       },
       {
        "id": "acc-3.4g",
        "code": "",
        "name": "Effect of errors on profit; redrafting statements"
       }
      ]
     },
     {
      "id": "acc-3.5",
      "code": "3.5",
      "name": "Accounting concepts",
      "papers": [
       1
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Perfect flashcard topic: concept on the front, definition and an example on the back. Exam questions ask you to apply a concept to a scenario, so always link back to it.",
      "items": [
       {
        "id": "acc-3.5a",
        "code": "",
        "name": "Money measurement, duality, cost, going concern, accruals"
       },
       {
        "id": "acc-3.5b",
        "code": "",
        "name": "Consistency, prudence, materiality, realisation, business entity"
       },
       {
        "id": "acc-3.5c",
        "code": "",
        "name": "Applying concepts: inventory at lower of cost and NRV, depreciation, sale or return"
       }
      ]
     },
     {
      "id": "acc-3.6",
      "code": "3.6",
      "name": "Financial statements of sole traders",
      "papers": [
       1
      ],
      "methods": [
       "lay",
       "pq"
      ],
      "tip": "Practise full income statements and statements of financial position with adjustments against the clock. Show workings for every adjustment so method marks survive mistakes.",
      "items": [
       {
        "id": "acc-3.6a",
        "code": "",
        "name": "Accruals, prepayments, income due and income in advance"
       },
       {
        "id": "acc-3.6b",
        "code": "",
        "name": "Depreciation and disposal of non-current assets"
       },
       {
        "id": "acc-3.6c",
        "code": "",
        "name": "Irrecoverable debts, recoveries and provision for doubtful debts"
       },
       {
        "id": "acc-3.6d",
        "code": "",
        "name": "Goods for own use and sale-or-return goods"
       },
       {
        "id": "acc-3.6e",
        "code": "",
        "name": "Income statement and statement of financial position with adjustments"
       }
      ]
     },
     {
      "id": "acc-3.7",
      "code": "3.7",
      "name": "Limited company accounts (internal use)",
      "papers": [
       1
      ],
      "methods": [
       "lay",
       "pq"
      ],
      "tip": "Learn the layouts, especially the statement of changes in equity. Practise from trial balances until the format is automatic.",
      "items": [
       {
        "id": "acc-3.7a",
        "code": "",
        "name": "Income statement: profit from operations, before tax and after tax"
       },
       {
        "id": "acc-3.7b",
        "code": "",
        "name": "Statement of changes in equity: share issues, share premium, dividends"
       },
       {
        "id": "acc-3.7c",
        "code": "",
        "name": "Statement of financial position for a limited company"
       }
      ]
     },
     {
      "id": "acc-3.8",
      "code": "3.8",
      "name": "Analysis and evaluation of financial information",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Learn every ratio (see the Formulas section) with flashcards, then practise interpreting: say what changed, why it might have happened, and compare with a benchmark.",
      "items": [
       {
        "id": "acc-3.8a",
        "code": "",
        "name": "Calculate profitability, liquidity, efficiency and gearing ratios"
       },
       {
        "id": "acc-3.8b",
        "code": "",
        "name": "Interpret ratios and appraise performance"
       },
       {
        "id": "acc-3.8c",
        "code": "",
        "name": "Cash vs profit; effect of transactions on profit and liquidity"
       },
       {
        "id": "acc-3.8d",
        "code": "",
        "name": "Limitations of financial statements and ratio analysis"
       }
      ]
     },
     {
      "id": "acc-3.9",
      "code": "3.9",
      "name": "Budgeting",
      "papers": [
       2
      ],
      "methods": [
       "lay",
       "pq"
      ],
      "tip": "Cash budgets are all about timing: practise working out when cash actually comes in and goes out (credit terms; depreciation never appears). Learn the pros and cons of zero-based vs incremental budgeting.",
      "items": [
       {
        "id": "acc-3.9a",
        "code": "",
        "name": "Purpose, benefits and limitations; zero-based vs incremental"
       },
       {
        "id": "acc-3.9b",
        "code": "",
        "name": "Cash budgets"
       },
       {
        "id": "acc-3.9c",
        "code": "",
        "name": "Sales, purchases, production and labour budgets"
       },
       {
        "id": "acc-3.9d",
        "code": "",
        "name": "Budgeted income statement and statement of financial position"
       },
       {
        "id": "acc-3.9e",
        "code": "",
        "name": "Budgetary control and variances"
       }
      ]
     },
     {
      "id": "acc-3.10",
      "code": "3.10",
      "name": "Marginal costing",
      "papers": [
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Learn the contribution and break-even formulas, then practise each decision type. Always finish a decision with a recommendation plus non-financial factors.",
      "items": [
       {
        "id": "acc-3.10a",
        "code": "",
        "name": "Cost behaviour: direct, indirect, fixed, variable, semi-variable, stepped"
       },
       {
        "id": "acc-3.10b",
        "code": "",
        "name": "Contribution and break-even point"
       },
       {
        "id": "acc-3.10c",
        "code": "",
        "name": "Break-even charts: uses and limitations"
       },
       {
        "id": "acc-3.10d",
        "code": "",
        "name": "Decisions: make or buy, additional work, pricing"
       },
       {
        "id": "acc-3.10e",
        "code": "",
        "name": "Decisions: scarce resources, closing a department, target profit"
       },
       {
        "id": "acc-3.10f",
        "code": "",
        "name": "Non-financial factors in decisions"
       }
      ]
     },
     {
      "id": "acc-3.11",
      "code": "3.11",
      "name": "Standard costing and variance analysis",
      "papers": [
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard each variance formula and label every answer F or A. Practise reconciliation statements and explain how variances link (cheaper material often means adverse usage).",
      "items": [
       {
        "id": "acc-3.11a",
        "code": "",
        "name": "Purpose, advantages and disadvantages of standard costing"
       },
       {
        "id": "acc-3.11b",
        "code": "",
        "name": "Material price and usage variances"
       },
       {
        "id": "acc-3.11c",
        "code": "",
        "name": "Labour rate and efficiency variances"
       },
       {
        "id": "acc-3.11d",
        "code": "",
        "name": "Sales price and volume variances"
       },
       {
        "id": "acc-3.11e",
        "code": "",
        "name": "Links between variances; reconciling budgeted and actual profit"
       }
      ]
     },
     {
      "id": "acc-3.12",
      "code": "3.12",
      "name": "Absorption and activity-based costing",
      "papers": [
       2
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Follow worked examples for allocation, apportionment and absorption step by step, then do full questions. Be ready to compare absorption, ABC and marginal costing in an evaluation.",
      "items": [
       {
        "id": "acc-3.12a",
        "code": "",
        "name": "Allocation and apportionment of overheads"
       },
       {
        "id": "acc-3.12b",
        "code": "",
        "name": "Overhead absorption rates; under- and over-absorption"
       },
       {
        "id": "acc-3.12c",
        "code": "",
        "name": "Activity-based costing: cost pools and cost drivers"
       },
       {
        "id": "acc-3.12d",
        "code": "",
        "name": "Setting prices with absorption costing and ABC"
       },
       {
        "id": "acc-3.12e",
        "code": "",
        "name": "Comparing absorption, ABC and marginal costing: inventory and profit"
       }
      ]
     },
     {
      "id": "acc-3.13",
      "code": "3.13",
      "name": "Capital investment appraisal",
      "papers": [
       2
      ],
      "methods": [
       "pq"
      ],
      "tip": "Set payback and NPV out in a table of cash flows, discount factors and present values. Learn two benefits and two limitations of each method.",
      "items": [
       {
        "id": "acc-3.13a",
        "code": "",
        "name": "Relevant cash flows"
       },
       {
        "id": "acc-3.13b",
        "code": "",
        "name": "Payback period"
       },
       {
        "id": "acc-3.13c",
        "code": "",
        "name": "Net present value, discount factors and cost of capital"
       },
       {
        "id": "acc-3.13d",
        "code": "",
        "name": "Benefits and limitations of payback and NPV; non-financial factors"
       }
      ]
     },
     {
      "id": "acc-3.14",
      "code": "3.14",
      "name": "Organisations with incomplete records",
      "papers": [
       1
      ],
      "methods": [
       "wk",
       "pq"
      ],
      "tip": "Learn the standard routine (opening capital, total accounts, missing figures) from worked examples. Converting between mark-up and margin must be instant.",
      "items": [
       {
        "id": "acc-3.14a",
        "code": "",
        "name": "Statements of affairs; profit from the change in net assets"
       },
       {
        "id": "acc-3.14b",
        "code": "",
        "name": "Missing figures from control accounts and cash and bank accounts"
       },
       {
        "id": "acc-3.14c",
        "code": "",
        "name": "Missing figures using mark-up, margin and inventory turnover"
       },
       {
        "id": "acc-3.14d",
        "code": "",
        "name": "Single-entry vs double-entry: benefits and limitations"
       }
      ]
     },
     {
      "id": "acc-3.15",
      "code": "3.15",
      "name": "Partnership accounts",
      "papers": [
       1
      ],
      "methods": [
       "lay",
       "fc",
       "pq"
      ],
      "tip": "Flashcard the Partnership Act 1890 rules. Practise appropriation accounts and the goodwill entries for admission and retirement until the layout is automatic.",
      "items": [
       {
        "id": "acc-3.15a",
        "code": "",
        "name": "Appropriation account: interest on capital and drawings, salaries, profit share"
       },
       {
        "id": "acc-3.15b",
        "code": "",
        "name": "Partners' capital and current accounts"
       },
       {
        "id": "acc-3.15c",
        "code": "",
        "name": "Interest on partners' loans; Partnership Act 1890 rules"
       },
       {
        "id": "acc-3.15d",
        "code": "",
        "name": "Goodwill and revaluation of assets"
       },
       {
        "id": "acc-3.15e",
        "code": "",
        "name": "Admission of a new partner"
       },
       {
        "id": "acc-3.15f",
        "code": "",
        "name": "Retirement of a partner"
       }
      ]
     },
     {
      "id": "acc-3.16",
      "code": "3.16",
      "name": "Accounting for limited companies (IAS 1)",
      "papers": [
       1
      ],
      "methods": [
       "lay",
       "pq"
      ],
      "tip": "The statement of cash flows is a common high-mark question: memorise the layout and the indirect-method adjustments, then practise full questions against the clock.",
      "items": [
       {
        "id": "acc-3.16a",
        "code": "",
        "name": "Published income statement, statement of changes in equity and statement of financial position"
       },
       {
        "id": "acc-3.16b",
        "code": "",
        "name": "Statement of cash flows (IAS 7, indirect method)"
       },
       {
        "id": "acc-3.16c",
        "code": "",
        "name": "Schedules of non-current assets"
       },
       {
        "id": "acc-3.16d",
        "code": "",
        "name": "Revaluation of non-current assets"
       },
       {
        "id": "acc-3.16e",
        "code": "",
        "name": "Share issues, rights issues and bonus issues"
       },
       {
        "id": "acc-3.16f",
        "code": "",
        "name": "Purpose of published accounts and accounting standards"
       }
      ]
     },
     {
      "id": "acc-3.17",
      "code": "3.17",
      "name": "Interpretation, analysis and communication",
      "papers": [
       1,
       2
      ],
      "methods": [
       "es",
       "pq"
      ],
      "tip": "Practise the 25-mark evaluation questions: use ratios as evidence, consider different stakeholders, and end with a justified recommendation.",
      "items": [
       {
        "id": "acc-3.17a",
        "code": "",
        "name": "Investor ratios: EPS, P/E, dividend yield, dividend cover, interest cover"
       },
       {
        "id": "acc-3.17b",
        "code": "",
        "name": "Comparing performance over time and against competitors"
       },
       {
        "id": "acc-3.17c",
        "code": "",
        "name": "Internal and external stakeholders and their needs"
       },
       {
        "id": "acc-3.17d",
        "code": "",
        "name": "Accounting software; manual vs computerised records"
       },
       {
        "id": "acc-3.17e",
        "code": "",
        "name": "Evaluating recommendations: stakeholders, economy, environment"
       }
      ]
     },
     {
      "id": "acc-3.18",
      "code": "3.18",
      "name": "Ethical considerations",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc",
       "es"
      ],
      "tip": "Flashcard the five fundamental principles with an example breach of each. In answers, name the principle, explain the threat, and suggest a safeguard.",
      "items": [
       {
        "id": "acc-3.18a",
        "code": "",
        "name": "Integrity, objectivity, competence and due care, confidentiality, professional behaviour"
       },
       {
        "id": "acc-3.18b",
        "code": "",
        "name": "Corporate governance, auditors, remuneration committees and CSR"
       },
       {
        "id": "acc-3.18c",
        "code": "",
        "name": "Legal and regulatory frameworks; professional bodies' codes of conduct"
       },
       {
        "id": "acc-3.18d",
        "code": "",
        "name": "Responding to suspected unethical or illegal acts: threats and safeguards"
       }
      ]
     }
    ]
   },
   {
    "name": "Formulas",
    "topics": [
     {
      "id": "acc-fx1",
      "code": "=",
      "name": "Formulas: ratios from the spec",
      "papers": [
       1,
       2
      ],
      "methods": [
       "fc"
      ],
      "tip": "Flashcards: ratio name on the front, formula and what a rise or fall means on the back. Test daily until you can write all of them from memory in five minutes.",
      "items": [
       {
        "id": "acc-f-gpm",
        "code": "",
        "name": "Gross profit margin",
        "formula": "Gross profit ÷ Revenue × 100"
       },
       {
        "id": "acc-f-mu",
        "code": "",
        "name": "Mark-up",
        "formula": "Gross profit ÷ Cost of sales × 100"
       },
       {
        "id": "acc-f-prr",
        "code": "",
        "name": "Profit in relation to revenue",
        "formula": "Profit for the year (before tax) ÷ Revenue × 100"
       },
       {
        "id": "acc-f-err",
        "code": "",
        "name": "Expenses in relation to revenue",
        "formula": "Expenses ÷ Revenue × 100"
       },
       {
        "id": "acc-f-itt",
        "code": "",
        "name": "Rate of inventory turnover (times)",
        "formula": "Cost of sales ÷ Average inventory"
       },
       {
        "id": "acc-f-itd",
        "code": "",
        "name": "Rate of inventory turnover (days)",
        "formula": "Average inventory ÷ Cost of sales × 365"
       },
       {
        "id": "acc-f-rocs",
        "code": "",
        "name": "ROCE (sole trader)",
        "formula": "Profit before interest ÷ Capital employed × 100, where capital employed = capital + non-current liabilities"
       },
       {
        "id": "acc-f-rocl",
        "code": "",
        "name": "ROCE (limited company)",
        "formula": "Profit from operations ÷ Capital employed × 100, where capital employed = equity + non-current liabilities"
       },
       {
        "id": "acc-f-cr",
        "code": "",
        "name": "Current ratio",
        "formula": "Current assets ÷ Current liabilities (as x : 1)"
       },
       {
        "id": "acc-f-lcr",
        "code": "",
        "name": "Liquid capital (acid test) ratio",
        "formula": "(Current assets − Inventory) ÷ Current liabilities (as x : 1)"
       },
       {
        "id": "acc-f-trd",
        "code": "",
        "name": "Trade receivable days",
        "formula": "Trade receivables ÷ Credit sales × 365"
       },
       {
        "id": "acc-f-tpd",
        "code": "",
        "name": "Trade payable days",
        "formula": "Trade payables ÷ Credit purchases × 365"
       },
       {
        "id": "acc-f-gear",
        "code": "",
        "name": "Capital gearing",
        "formula": "Non-current liabilities ÷ (Issued share capital + Reserves + Non-current liabilities) × 100"
       },
       {
        "id": "acc-f-ic",
        "code": "",
        "name": "Interest cover",
        "formula": "Profit before interest and tax ÷ Interest payable"
       },
       {
        "id": "acc-f-dc",
        "code": "",
        "name": "Dividend cover",
        "formula": "Profit after interest and tax ÷ Ordinary dividends paid"
       },
       {
        "id": "acc-f-dy",
        "code": "",
        "name": "Dividend yield",
        "formula": "Dividend per share ÷ Market price per share × 100"
       },
       {
        "id": "acc-f-eps",
        "code": "",
        "name": "Earnings per share",
        "formula": "Profit after tax (in pence) ÷ Number of issued ordinary shares"
       },
       {
        "id": "acc-f-pe",
        "code": "",
        "name": "Price/earnings ratio",
        "formula": "Market price per share ÷ Earnings per share"
       }
      ]
     },
     {
      "id": "acc-fx2",
      "code": "=",
      "name": "Formulas: costing, decisions and records",
      "papers": [
       2
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Learn these alongside the ratios. With the variances set out this way, a positive answer is favourable (F) and a negative one adverse (A).",
      "items": [
       {
        "id": "acc-f-cos",
        "code": "",
        "name": "Cost of sales",
        "formula": "Opening inventory + Purchases − Closing inventory"
       },
       {
        "id": "acc-f-cap",
        "code": "",
        "name": "Capital (incomplete records)",
        "formula": "Assets − Liabilities; Closing capital = Opening capital + Capital introduced + Profit − Drawings"
       },
       {
        "id": "acc-f-sl",
        "code": "",
        "name": "Straight-line depreciation",
        "formula": "(Cost − Residual value) ÷ Useful life in years"
       },
       {
        "id": "acc-f-rb",
        "code": "",
        "name": "Reducing-balance depreciation",
        "formula": "Net book value at start of year × Rate %"
       },
       {
        "id": "acc-f-cpu",
        "code": "",
        "name": "Contribution per unit",
        "formula": "Selling price per unit − Variable cost per unit"
       },
       {
        "id": "acc-f-be",
        "code": "",
        "name": "Break-even point (units)",
        "formula": "Fixed costs ÷ Contribution per unit"
       },
       {
        "id": "acc-f-mos",
        "code": "",
        "name": "Margin of safety",
        "formula": "Actual (or budgeted) sales − Break-even sales"
       },
       {
        "id": "acc-f-tp",
        "code": "",
        "name": "Units needed for a target profit",
        "formula": "(Fixed costs + Target profit) ÷ Contribution per unit"
       },
       {
        "id": "acc-f-lf",
        "code": "",
        "name": "Contribution per unit of scarce resource",
        "formula": "Contribution per unit ÷ Units of the scarce resource used per unit"
       },
       {
        "id": "acc-f-oar",
        "code": "",
        "name": "Overhead absorption rate",
        "formula": "Budgeted overheads ÷ Budgeted activity (labour or machine hours)"
       },
       {
        "id": "acc-f-uoa",
        "code": "",
        "name": "Over- or under-absorption",
        "formula": "Overheads absorbed − Actual overheads (positive = over-absorbed)"
       },
       {
        "id": "acc-f-mpv",
        "code": "",
        "name": "Material price variance",
        "formula": "(Standard price − Actual price) × Actual quantity"
       },
       {
        "id": "acc-f-muv",
        "code": "",
        "name": "Material usage variance",
        "formula": "(Standard quantity for actual output − Actual quantity) × Standard price"
       },
       {
        "id": "acc-f-lrv",
        "code": "",
        "name": "Labour rate variance",
        "formula": "(Standard rate − Actual rate) × Actual hours"
       },
       {
        "id": "acc-f-lev",
        "code": "",
        "name": "Labour efficiency variance",
        "formula": "(Standard hours for actual output − Actual hours) × Standard rate"
       },
       {
        "id": "acc-f-spv",
        "code": "",
        "name": "Sales price variance",
        "formula": "(Actual price − Standard price) × Actual units sold"
       },
       {
        "id": "acc-f-svv",
        "code": "",
        "name": "Sales volume variance",
        "formula": "(Actual units sold − Budgeted units) × Standard profit (or contribution) per unit"
       },
       {
        "id": "acc-f-pb",
        "code": "",
        "name": "Payback period",
        "formula": "Full years before recovery + (Amount still to recover ÷ Next year's net cash inflow); × 12 for months"
       },
       {
        "id": "acc-f-npv",
        "code": "",
        "name": "Net present value",
        "formula": "Sum of (Net cash flow × Discount factor) − Initial investment"
       }
      ]
     }
    ]
   },
   {
    "name": "Exam skills",
    "topics": [
     {
      "id": "acc-ex",
      "code": "Ex",
      "name": "Exam technique",
      "papers": [
       1,
       2
      ],
      "methods": [
       "pq"
      ],
      "tip": "Three hours for 120 marks is about 1.5 minutes per mark. Practise each section under timed conditions and read the examiner reports for the most common mistakes.",
      "items": [
       {
        "id": "acc-x-a",
        "code": "",
        "name": "Section A: multiple choice and short answers (30 marks)"
       },
       {
        "id": "acc-x-b",
        "code": "",
        "name": "Section B: structured questions (2 × 20 marks)"
       },
       {
        "id": "acc-x-c",
        "code": "",
        "name": "Section C: extended answers with evaluation (2 × 25 marks)"
       },
       {
        "id": "acc-x-t",
        "code": "",
        "name": "Finishing a full paper in time"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "eco",
  "name": "Economics",
  "full": "AQA A Level Economics (7136)",
  "groups": [
   {
    "name": "Individuals, firms, markets and market failure (Papers 1 and 3)",
    "topics": [
     {
      "id": "eco-3.1.1",
      "code": "3.1.1",
      "name": "Economic methodology and the economic problem",
      "papers": [
       1,
       3
      ],
      "methods": [
       "fc",
       "dg"
      ],
      "tip": "Flashcard the key definitions (opportunity cost, positive vs normative). Draw PPF diagrams for growth, unemployment and trade-offs from memory.",
      "items": [
       {
        "id": "eco-3.1.1.1",
        "code": "3.1.1.1",
        "name": "Economic methodology: positive and normative statements, value judgements"
       },
       {
        "id": "eco-3.1.1.2",
        "code": "3.1.1.2",
        "name": "Nature and purpose of economic activity"
       },
       {
        "id": "eco-3.1.1.3",
        "code": "3.1.1.3",
        "name": "Economic resources: land, labour, capital, enterprise"
       },
       {
        "id": "eco-3.1.1.4",
        "code": "3.1.1.4",
        "name": "Scarcity, choice and opportunity cost"
       },
       {
        "id": "eco-3.1.1.5",
        "code": "3.1.1.5",
        "name": "Production possibility diagrams"
       }
      ]
     },
     {
      "id": "eco-3.1.2",
      "code": "3.1.2",
      "name": "Individual economic decision making",
      "papers": [
       1,
       3
      ],
      "methods": [
       "fc",
       "es"
      ],
      "tip": "Flashcard each behavioural bias with a real example: examiners reward applied examples, such as auto-enrolment pensions as a default choice.",
      "items": [
       {
        "id": "eco-3.1.2.1",
        "code": "3.1.2.1",
        "name": "Consumer behaviour: rationality and marginal utility"
       },
       {
        "id": "eco-3.1.2.2",
        "code": "3.1.2.2",
        "name": "Imperfect and asymmetric information"
       },
       {
        "id": "eco-3.1.2.3",
        "code": "3.1.2.3",
        "name": "Behavioural economics: bounded rationality, biases, altruism and fairness"
       },
       {
        "id": "eco-3.1.2.4",
        "code": "3.1.2.4",
        "name": "Behavioural policy: choice architecture, framing, nudges, default choices"
       }
      ]
     },
     {
      "id": "eco-3.1.3",
      "code": "3.1.3",
      "name": "Price determination in a competitive market",
      "papers": [
       1,
       3
      ],
      "methods": [
       "dg",
       "pq"
      ],
      "tip": "Draw supply and demand shifts from memory and explain each in one sentence. Practise elasticity calculations and the PED–total revenue link from data.",
      "items": [
       {
        "id": "eco-3.1.3.1",
        "code": "3.1.3.1",
        "name": "Determinants of demand"
       },
       {
        "id": "eco-3.1.3.2a",
        "code": "3.1.3.2",
        "name": "Price elasticity of demand and total revenue"
       },
       {
        "id": "eco-3.1.3.2b",
        "code": "3.1.3.2",
        "name": "Income and cross elasticity of demand"
       },
       {
        "id": "eco-3.1.3.3",
        "code": "3.1.3.3",
        "name": "Determinants of supply"
       },
       {
        "id": "eco-3.1.3.4",
        "code": "3.1.3.4",
        "name": "Price elasticity of supply"
       },
       {
        "id": "eco-3.1.3.5",
        "code": "3.1.3.5",
        "name": "Equilibrium, excess demand and excess supply"
       },
       {
        "id": "eco-3.1.3.6",
        "code": "3.1.3.6",
        "name": "Related markets: joint, competitive, composite and derived demand; joint supply"
       }
      ]
     },
     {
      "id": "eco-3.1.4",
      "code": "3.1.4",
      "name": "Production, costs and revenue",
      "papers": [
       1,
       3
      ],
      "methods": [
       "dg",
       "fc"
      ],
      "tip": "Draw short- and long-run cost curves from memory, with MC cutting AC at its minimum. Flashcard the types of economies and diseconomies of scale with examples.",
      "items": [
       {
        "id": "eco-3.1.4.1",
        "code": "3.1.4.1",
        "name": "Production and productivity"
       },
       {
        "id": "eco-3.1.4.2",
        "code": "3.1.4.2",
        "name": "Specialisation, division of labour and exchange"
       },
       {
        "id": "eco-3.1.4.3",
        "code": "3.1.4.3",
        "name": "Diminishing returns and returns to scale"
       },
       {
        "id": "eco-3.1.4.4",
        "code": "3.1.4.4",
        "name": "Costs: fixed, variable, average and marginal, short and long run"
       },
       {
        "id": "eco-3.1.4.5",
        "code": "3.1.4.5",
        "name": "Economies and diseconomies of scale; minimum efficient scale"
       },
       {
        "id": "eco-3.1.4.6",
        "code": "3.1.4.6",
        "name": "Total, average and marginal revenue"
       },
       {
        "id": "eco-3.1.4.7",
        "code": "3.1.4.7",
        "name": "Normal and supernormal profit"
       },
       {
        "id": "eco-3.1.4.8",
        "code": "3.1.4.8",
        "name": "Technological change and creative destruction"
       }
      ]
     },
     {
      "id": "eco-3.1.5",
      "code": "3.1.5",
      "name": "Perfect competition, imperfect competition and monopoly",
      "papers": [
       1,
       3
      ],
      "methods": [
       "dg",
       "es"
      ],
      "tip": "The diagram-heavy core of Paper 1. Draw each market structure's short- and long-run diagrams from memory until perfect, then plan essays comparing structures on efficiency.",
      "items": [
       {
        "id": "eco-3.1.5.1",
        "code": "3.1.5.1",
        "name": "The spectrum of market structures"
       },
       {
        "id": "eco-3.1.5.2",
        "code": "3.1.5.2",
        "name": "Objectives of firms: profit maximisation, satisficing, ownership vs control"
       },
       {
        "id": "eco-3.1.5.3",
        "code": "3.1.5.3",
        "name": "Perfect competition (short- and long-run diagrams)"
       },
       {
        "id": "eco-3.1.5.4",
        "code": "3.1.5.4",
        "name": "Monopolistic competition"
       },
       {
        "id": "eco-3.1.5.5a",
        "code": "3.1.5.5",
        "name": "Oligopoly: concentration ratios, interdependence, kinked demand curve"
       },
       {
        "id": "eco-3.1.5.5b",
        "code": "3.1.5.5",
        "name": "Oligopoly: collusion, cartels, price leadership, price wars"
       },
       {
        "id": "eco-3.1.5.6",
        "code": "3.1.5.6",
        "name": "Monopoly and monopoly power"
       },
       {
        "id": "eco-3.1.5.7",
        "code": "3.1.5.7",
        "name": "Price discrimination"
       },
       {
        "id": "eco-3.1.5.8",
        "code": "3.1.5.8",
        "name": "Dynamics of competition and competitive market processes"
       },
       {
        "id": "eco-3.1.5.9",
        "code": "3.1.5.9",
        "name": "Contestable and non-contestable markets"
       },
       {
        "id": "eco-3.1.5.10",
        "code": "3.1.5.10",
        "name": "Static and dynamic efficiency"
       },
       {
        "id": "eco-3.1.5.11",
        "code": "3.1.5.11",
        "name": "Consumer and producer surplus; deadweight loss"
       }
      ]
     },
     {
      "id": "eco-3.1.6",
      "code": "3.1.6",
      "name": "The labour market",
      "papers": [
       1,
       3
      ],
      "methods": [
       "dg",
       "es"
      ],
      "tip": "Practise the monopsony and minimum wage diagrams until you can draw them quickly. Plan essays on the effects of trade unions and the National Minimum Wage.",
      "items": [
       {
        "id": "eco-3.1.6.1",
        "code": "3.1.6.1",
        "name": "Demand for labour: marginal productivity theory"
       },
       {
        "id": "eco-3.1.6.2",
        "code": "3.1.6.2",
        "name": "Supply of labour to an occupation"
       },
       {
        "id": "eco-3.1.6.3",
        "code": "3.1.6.3",
        "name": "Wages in perfectly competitive labour markets"
       },
       {
        "id": "eco-3.1.6.4",
        "code": "3.1.6.4",
        "name": "Imperfect labour markets and monopsony"
       },
       {
        "id": "eco-3.1.6.5",
        "code": "3.1.6.5",
        "name": "Influence of trade unions"
       },
       {
        "id": "eco-3.1.6.6",
        "code": "3.1.6.6",
        "name": "The National Minimum Wage"
       },
       {
        "id": "eco-3.1.6.7",
        "code": "3.1.6.7",
        "name": "Discrimination in the labour market"
       }
      ]
     },
     {
      "id": "eco-3.1.7",
      "code": "3.1.7",
      "name": "Distribution of income and wealth: poverty and inequality",
      "papers": [
       1,
       3
      ],
      "methods": [
       "mm",
       "es"
      ],
      "tip": "Mind map the causes of inequality and poverty and the policies against them, with evaluation of each. Practise reading a Lorenz curve.",
      "items": [
       {
        "id": "eco-3.1.7.1",
        "code": "3.1.7.1",
        "name": "Income vs wealth; Lorenz curve and Gini coefficient"
       },
       {
        "id": "eco-3.1.7.2",
        "code": "3.1.7.2",
        "name": "Absolute and relative poverty"
       },
       {
        "id": "eco-3.1.7.3",
        "code": "3.1.7.3",
        "name": "Government policies on poverty and inequality"
       }
      ]
     },
     {
      "id": "eco-3.1.8",
      "code": "3.1.8",
      "name": "Market failure and government intervention",
      "papers": [
       1,
       3
      ],
      "methods": [
       "dg",
       "es"
      ],
      "tip": "Draw externality diagrams with the welfare-loss triangle from memory. For each type of intervention, plan its pros, cons and a real UK example.",
      "items": [
       {
        "id": "eco-3.1.8.1",
        "code": "3.1.8.1",
        "name": "How the price mechanism allocates resources: rationing, incentive, signalling"
       },
       {
        "id": "eco-3.1.8.2",
        "code": "3.1.8.2",
        "name": "Meaning and types of market failure"
       },
       {
        "id": "eco-3.1.8.3",
        "code": "3.1.8.3",
        "name": "Public, private and quasi-public goods; the free-rider problem"
       },
       {
        "id": "eco-3.1.8.4",
        "code": "3.1.8.4",
        "name": "Positive and negative externalities"
       },
       {
        "id": "eco-3.1.8.5",
        "code": "3.1.8.5",
        "name": "Merit and demerit goods"
       },
       {
        "id": "eco-3.1.8.6",
        "code": "3.1.8.6",
        "name": "Market imperfections: information, monopoly power, factor immobility"
       },
       {
        "id": "eco-3.1.8.7",
        "code": "3.1.8.7",
        "name": "Competition policy"
       },
       {
        "id": "eco-3.1.8.8",
        "code": "3.1.8.8",
        "name": "Public ownership, privatisation, regulation and deregulation"
       },
       {
        "id": "eco-3.1.8.9",
        "code": "3.1.8.9",
        "name": "Government intervention: taxes, subsidies, price controls, permits, state provision"
       },
       {
        "id": "eco-3.1.8.10",
        "code": "3.1.8.10",
        "name": "Government failure"
       }
      ]
     }
    ]
   },
   {
    "name": "The national and international economy (Papers 2 and 3)",
    "topics": [
     {
      "id": "eco-3.2.1",
      "code": "3.2.1",
      "name": "Measuring macroeconomic performance",
      "papers": [
       2,
       3
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard the main indicators along with current UK figures. Practise index number and real-versus-nominal calculations.",
      "items": [
       {
        "id": "eco-3.2.1.1",
        "code": "3.2.1.1",
        "name": "Objectives of government economic policy"
       },
       {
        "id": "eco-3.2.1.2",
        "code": "3.2.1.2",
        "name": "Macroeconomic indicators: real GDP, CPI, unemployment, current account"
       },
       {
        "id": "eco-3.2.1.3",
        "code": "3.2.1.3",
        "name": "Index numbers"
       },
       {
        "id": "eco-3.2.1.4",
        "code": "3.2.1.4",
        "name": "Uses of national income data; purchasing power parity"
       }
      ]
     },
     {
      "id": "eco-3.2.2",
      "code": "3.2.2",
      "name": "How the macroeconomy works",
      "papers": [
       2,
       3
      ],
      "methods": [
       "dg",
       "pq"
      ],
      "tip": "Draw AD/AS shifts for demand-side and supply-side shocks from memory. Practise multiplier calculations and explain the process in words.",
      "items": [
       {
        "id": "eco-3.2.2.1",
        "code": "3.2.2.1",
        "name": "The circular flow of income"
       },
       {
        "id": "eco-3.2.2.2",
        "code": "3.2.2.2",
        "name": "Aggregate demand and aggregate supply analysis"
       },
       {
        "id": "eco-3.2.2.3",
        "code": "3.2.2.3",
        "name": "Determinants of aggregate demand; the accelerator"
       },
       {
        "id": "eco-3.2.2.4",
        "code": "3.2.2.4",
        "name": "The multiplier"
       },
       {
        "id": "eco-3.2.2.5",
        "code": "3.2.2.5",
        "name": "Short-run aggregate supply"
       },
       {
        "id": "eco-3.2.2.6",
        "code": "3.2.2.6",
        "name": "Long-run aggregate supply (classical and Keynesian)"
       }
      ]
     },
     {
      "id": "eco-3.2.3",
      "code": "3.2.3",
      "name": "Economic performance",
      "papers": [
       2,
       3
      ],
      "methods": [
       "dg",
       "es"
      ],
      "tip": "Learn the types of unemployment and causes of inflation with examples. Draw short- and long-run Phillips curves, then plan essays on policy conflicts.",
      "items": [
       {
        "id": "eco-3.2.3.1",
        "code": "3.2.3.1",
        "name": "Economic growth, the economic cycle and output gaps"
       },
       {
        "id": "eco-3.2.3.2",
        "code": "3.2.3.2",
        "name": "Employment and unemployment"
       },
       {
        "id": "eco-3.2.3.3",
        "code": "3.2.3.3",
        "name": "Inflation and deflation; quantity theory of money"
       },
       {
        "id": "eco-3.2.3.4",
        "code": "3.2.3.4",
        "name": "Conflicts between objectives; the Phillips curve"
       }
      ]
     },
     {
      "id": "eco-3.2.4",
      "code": "3.2.4",
      "name": "Financial markets and monetary policy",
      "papers": [
       2,
       3
      ],
      "methods": [
       "mm",
       "fc",
       "es"
      ],
      "tip": "Mind map the monetary policy transmission mechanism. Flashcard the roles of the Bank of England, PRA, FPC and FCA, and practise the bond price–yield calculation.",
      "items": [
       {
        "id": "eco-3.2.4.1",
        "code": "3.2.4.1",
        "name": "Money, financial markets, bonds and yields"
       },
       {
        "id": "eco-3.2.4.2",
        "code": "3.2.4.2",
        "name": "Commercial and investment banks; credit creation"
       },
       {
        "id": "eco-3.2.4.3",
        "code": "3.2.4.3",
        "name": "Central banks and monetary policy: Bank Rate, QE, forward guidance"
       },
       {
        "id": "eco-3.2.4.4",
        "code": "3.2.4.4",
        "name": "Regulating the financial system; moral hazard and systemic risk"
       }
      ]
     },
     {
      "id": "eco-3.2.5",
      "code": "3.2.5",
      "name": "Fiscal policy and supply-side policies",
      "papers": [
       2,
       3
      ],
      "methods": [
       "es",
       "mm"
      ],
      "tip": "For each fiscal and supply-side policy, plan how it works, a real example and its evaluation (time lags, cost, effectiveness).",
      "items": [
       {
        "id": "eco-3.2.5.1",
        "code": "3.2.5.1",
        "name": "Fiscal policy: taxation, spending, deficits and the national debt"
       },
       {
        "id": "eco-3.2.5.2",
        "code": "3.2.5.2",
        "name": "Supply-side policies: free-market and interventionist"
       }
      ]
     },
     {
      "id": "eco-3.2.6",
      "code": "3.2.6",
      "name": "The international economy",
      "papers": [
       2,
       3
      ],
      "methods": [
       "dg",
       "es"
      ],
      "tip": "Practise the tariff diagram and comparative advantage examples. Keep a list of recent real-world examples (trade deals, exchange rate moves, development data) for evaluation.",
      "items": [
       {
        "id": "eco-3.2.6.1",
        "code": "3.2.6.1",
        "name": "Globalisation and multinationals"
       },
       {
        "id": "eco-3.2.6.2",
        "code": "3.2.6.2",
        "name": "Trade: comparative advantage, protectionism, trading blocs, the WTO"
       },
       {
        "id": "eco-3.2.6.3",
        "code": "3.2.6.3",
        "name": "The balance of payments"
       },
       {
        "id": "eco-3.2.6.4",
        "code": "3.2.6.4",
        "name": "Exchange rate systems"
       },
       {
        "id": "eco-3.2.6.5",
        "code": "3.2.6.5",
        "name": "Economic growth and development"
       }
      ]
     }
    ]
   },
   {
    "name": "Formulas",
    "topics": [
     {
      "id": "eco-fx",
      "code": "=",
      "name": "Formulas and calculations",
      "papers": [
       1,
       2,
       3
      ],
      "methods": [
       "fc",
       "pq"
      ],
      "tip": "Flashcard each formula, then practise calculations from data-response extracts: show your working and include units or % signs.",
      "items": [
       {
        "id": "eco-f-ped",
        "code": "",
        "name": "Price elasticity of demand (PED)",
        "formula": "% change in quantity demanded ÷ % change in price"
       },
       {
        "id": "eco-f-yed",
        "code": "",
        "name": "Income elasticity of demand (YED)",
        "formula": "% change in quantity demanded ÷ % change in income"
       },
       {
        "id": "eco-f-xed",
        "code": "",
        "name": "Cross elasticity of demand (XED)",
        "formula": "% change in quantity demanded of good A ÷ % change in price of good B"
       },
       {
        "id": "eco-f-pes",
        "code": "",
        "name": "Price elasticity of supply (PES)",
        "formula": "% change in quantity supplied ÷ % change in price"
       },
       {
        "id": "eco-f-pct",
        "code": "",
        "name": "Percentage change",
        "formula": "(New value − Old value) ÷ Old value × 100"
       },
       {
        "id": "eco-f-idx",
        "code": "",
        "name": "Index number",
        "formula": "Value in given year ÷ Value in base year × 100"
       },
       {
        "id": "eco-f-real",
        "code": "",
        "name": "Real value",
        "formula": "Nominal value ÷ Price index × 100"
       },
       {
        "id": "eco-f-rev",
        "code": "",
        "name": "Total, average and marginal revenue",
        "formula": "TR = P × Q; AR = TR ÷ Q; MR = change in TR ÷ change in Q"
       },
       {
        "id": "eco-f-cost",
        "code": "",
        "name": "Total, average and marginal cost",
        "formula": "TC = FC + VC; ATC = TC ÷ Q; MC = change in TC ÷ change in Q"
       },
       {
        "id": "eco-f-prof",
        "code": "",
        "name": "Profit",
        "formula": "Total revenue − Total cost (profit maximised where MC = MR)"
       },
       {
        "id": "eco-f-cr",
        "code": "",
        "name": "Concentration ratio",
        "formula": "Combined market share of the largest n firms"
       },
       {
        "id": "eco-f-mult",
        "code": "",
        "name": "The multiplier",
        "formula": "1 ÷ (1 − MPC)"
       },
       {
        "id": "eco-f-fish",
        "code": "",
        "name": "Fisher equation",
        "formula": "MV = PQ"
       },
       {
        "id": "eco-f-yield",
        "code": "",
        "name": "Bond yield",
        "formula": "Annual coupon ÷ Market price of the bond × 100"
       },
       {
        "id": "eco-f-gdppc",
        "code": "",
        "name": "GDP per capita",
        "formula": "GDP ÷ Population"
       }
      ]
     }
    ]
   },
   {
    "name": "Exam skills",
    "topics": [
     {
      "id": "eco-ex",
      "code": "Ex",
      "name": "Exam technique",
      "papers": [
       1,
       2,
       3
      ],
      "methods": [
       "pq",
       "es"
      ],
      "tip": "Papers 1 and 2: Section A data response (choose one of two) and Section B essays (choose one of three). Paper 3: 30 multiple-choice questions, then an investigation case study.",
      "items": [
       {
        "id": "eco-x-dr",
        "code": "",
        "name": "Data response questions (Papers 1 and 2, Section A)"
       },
       {
        "id": "eco-x-es",
        "code": "",
        "name": "Essays: 15 and 25-mark questions (Papers 1 and 2, Section B)"
       },
       {
        "id": "eco-x-ev",
        "code": "",
        "name": "Evaluation: weighing arguments and reaching a judgement"
       },
       {
        "id": "eco-x-mcq",
        "code": "",
        "name": "Multiple choice (Paper 3, Section A)"
       },
       {
        "id": "eco-x-cs",
        "code": "",
        "name": "Investigation case study (Paper 3, Section B)"
       },
       {
        "id": "eco-x-qs",
        "code": "",
        "name": "Calculations from data"
       }
      ]
     }
    ]
   }
  ]
 }
];
