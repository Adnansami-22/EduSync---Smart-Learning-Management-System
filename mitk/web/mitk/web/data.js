const DATA = {
  college: {
    name: "KLE College of Engineering and Technology",
    affiliation: "Visvesvaraya Technological University (VTU), Belagavi",
    dept: "All Departments",
    established: "2005", naac: "A+", nba: "Accredited",
    location: "Chikodi, Karnataka, India", scheme: "2021 Scheme (CBCS)"
  },
  departments: ["CSE","ECE","EEE","ME","CE","AI&DS"],
  semesters: ["1st","2nd","3rd","4th","5th","6th","7th","8th"],
  teachers: [
    {id:1,name:"Dr. Indra Vijay Singh",role:"Professor & HOD",dept:"Mathematics",avatar:"🎓",subjects:["Maths I","Maths II","Maths III","Maths IV"],sems:["1st","2nd","3rd","4th"],color:"c-indigo"},
    {id:2,name:"Dr. John Corda",role:"Associate Professor",dept:"Electronics",avatar:"⚡",subjects:["Digital Electronics","Computer Organization"],sems:["3rd","4th"],color:"c-cyan"},
    {id:3,name:"Dr. Vishwanath Shervegar",role:"Professor",dept:"Networks",avatar:"🌐",subjects:["Computer Networks","Cryptography & NS"],sems:["5th","6th"],color:"c-green"},
    {id:4,name:"Mr. Anil Kumar",role:"Assistant Professor",dept:"Programming",avatar:"💻",subjects:["C Programming","OOP with Java","Web Tech"],sems:["2nd","3rd","7th"],color:"c-orange"},
    {id:5,name:"Mr. Balanageshwara S",role:"Assistant Professor",dept:"Algorithms",avatar:"📊",subjects:["Data Structures","Design & Analysis of Algorithms"],sems:["3rd","4th"],color:"c-purple"},
    {id:6,name:"Mr. Gagan Bangera",role:"Assistant Professor",dept:"Systems",avatar:"🖥️",subjects:["Operating Systems","Unix System Programming"],sems:["4th","5th"],color:"c-indigo"},
    {id:7,name:"Mr. Karthikeyan",role:"Assistant Professor",dept:"Database",avatar:"🗄️",subjects:["DBMS","Data Warehousing & Mining"],sems:["4th","6th"],color:"c-cyan"},
    {id:8,name:"Mr. Murlidhara B K",role:"Associate Professor",dept:"Software",avatar:"📐",subjects:["Software Engineering","OOMD"],sems:["5th","6th"],color:"c-green"},
    {id:9,name:"Mr. Nagendra",role:"Assistant Professor",dept:"Graphics",avatar:"🎨",subjects:["Computer Graphics","Electives"],sems:["6th","7th"],color:"c-orange"},
    {id:10,name:"Mr. Prasanna Kumara",role:"Assistant Professor",dept:"Embedded",avatar:"🔌",subjects:["Microcontrollers & Embedded","IoT"],sems:["4th","8th"],color:"c-purple"},
    {id:11,name:"Mr. Varun Kumara",role:"Assistant Professor",dept:"Cloud",avatar:"☁️",subjects:["Cloud Computing","Machine Learning"],sems:["7th","8th"],color:"c-indigo"},
    {id:12,name:"Mrs. Chaya",role:"Assistant Professor",dept:"Physics",avatar:"🔬",subjects:["Engineering Physics","Physics Lab"],sems:["1st","2nd"],color:"c-cyan"},
    {id:13,name:"Mrs. Divya K",role:"Assistant Professor",dept:"Chemistry",avatar:"⚗️",subjects:["Engineering Chemistry","Chemistry Lab"],sems:["1st","2nd"],color:"c-green"},
    {id:14,name:"Mrs. Sushma Shedthi A",role:"Associate Professor",dept:"Management",avatar:"📈",subjects:["Management & Entrepreneurship","Technical Writing"],sems:["5th","8th"],color:"c-orange"}
  ],
  subjects: {
    CSE: {
      "1st": [
        {code:"21MAT11",name:"Calculus and Linear Algebra",teacher:1,credits:4,type:"Theory",topics:["Differential Calculus","Integral Calculus","Linear Algebra","Vector Calculus","Differential Equations"]},
        {code:"21PHY12",name:"Engineering Physics",teacher:12,credits:4,type:"Theory",topics:["Quantum Mechanics","Laser & Optics","Semiconductors","Nuclear Physics","Shock Waves"]},
        {code:"21CIV13",name:"Elements of Civil Engineering",teacher:1,credits:3,type:"Theory",topics:["Surveying","Building Materials","Roads","Bridges","Water Supply"]},
        {code:"21CPP14",name:"Computer Programming in C",teacher:4,credits:3,type:"Theory",topics:["Intro to C","Decision Making","Arrays","Strings","Functions","Pointers","File I/O"]},
        {code:"21PHYL15",name:"Physics Lab",teacher:12,credits:1,type:"Lab",topics:["Laser Experiments","Optics","Semiconductor Experiments"]},
        {code:"21CPPL16",name:"C Programming Lab",teacher:4,credits:1,type:"Lab",topics:["Basic Programs","Array Operations","String Handling","File Operations"]}
      ],
      "2nd": [
        {code:"21MAT21",name:"Advanced Calculus & Numerical Methods",teacher:1,credits:4,type:"Theory",topics:["Multiple Integrals","PDEs","Numerical Methods","Z-Transforms","Fourier Series"]},
        {code:"21CHE22",name:"Engineering Chemistry",teacher:13,credits:4,type:"Theory",topics:["Electrochemistry","Corrosion","Polymers","Water Treatment","Fuels"]},
        {code:"21ELE23",name:"Elements of Electrical Engineering",teacher:2,credits:3,type:"Theory",topics:["DC Circuits","AC Circuits","Transformers","Motors","Generators"]},
        {code:"21ME24",name:"Elements of Mechanical Engineering",teacher:8,credits:3,type:"Theory",topics:["Thermodynamics","IC Engines","Turbines","Power Transmission"]},
        {code:"21CHEL25",name:"Chemistry Lab",teacher:13,credits:1,type:"Lab",topics:["Acid-Base Titration","Electrochemistry","Polymer Synthesis"]},
        {code:"21ELEG26",name:"Electrical Engineering Lab",teacher:2,credits:1,type:"Lab",topics:["Circuit Analysis","Transformer Tests","Motor Tests"]}
      ],
      "3rd": [
        {code:"21CS32",name:"Data Structures & Applications",teacher:5,credits:4,type:"Theory",topics:["Arrays & Linked Lists","Stacks & Queues","Trees","Graphs","Sorting & Searching","Hashing"]},
        {code:"21CS33",name:"Digital Design & Computer Organization",teacher:2,credits:4,type:"Theory",topics:["Number Systems","Boolean Algebra","Combinational Circuits","Sequential Circuits","Memory","CPU Organization"]},
        {code:"21CS34",name:"Computer Architecture",teacher:2,credits:3,type:"Theory",topics:["Instruction Set Architecture","Pipelining","Cache Memory","Virtual Memory","I/O Systems"]},
        {code:"21CS35A",name:"OOP with Java",teacher:4,credits:3,type:"Theory",topics:["Java Basics","Classes & Objects","Inheritance","Interfaces","Exception Handling","Collections","Threads","JDBC"]},
        {code:"21MAT31",name:"Transform Calculus",teacher:1,credits:4,type:"Theory",topics:["Laplace Transforms","Fourier Transforms","Z-Transforms","Difference Equations"]},
        {code:"21CSL36",name:"Data Structures Lab",teacher:5,credits:1.5,type:"Lab",topics:["Linked List Programs","Stack/Queue","Tree Traversals","Graph Algorithms","Sorting"]},
        {code:"21CSL37",name:"Java Programming Lab",teacher:4,credits:1.5,type:"Lab",topics:["OOP Concepts","Exception Handling","GUI with Swing","Multi-threading","File I/O"]}
      ],
      "4th": [
        {code:"21CS42",name:"Analysis & Design of Algorithms",teacher:5,credits:4,type:"Theory",topics:["Algorithm Analysis","Divide & Conquer","Greedy","Dynamic Programming","Backtracking","NP Completeness"]},
        {code:"21CS43",name:"Database Management System",teacher:7,credits:4,type:"Theory",topics:["ER Model","Relational Algebra","SQL","Normalization","Transactions","Concurrency","Recovery"]},
        {code:"21CS44",name:"Microcontrollers & Embedded Systems",teacher:10,credits:3,type:"Theory",topics:["8051 Architecture","Assembly","Interfacing","ARM Cortex","RTOS Basics","IoT Intro"]},
        {code:"21CS45A",name:"Operating Systems",teacher:6,credits:3,type:"Theory",topics:["Process Management","Scheduling","Memory Management","Deadlocks","File Systems","Security"]},
        {code:"21MAT41",name:"Complex Analysis & Probability",teacher:1,credits:4,type:"Theory",topics:["Complex Functions","Residue Theorem","Probability Distributions","Random Variables","Statistics"]},
        {code:"21CSL46",name:"DBMS Lab",teacher:7,credits:1.5,type:"Lab",topics:["DDL/DML Commands","Joins & Views","Stored Procedures","Triggers","PL/SQL"]},
        {code:"21CSL47",name:"OS Lab",teacher:6,credits:1.5,type:"Lab",topics:["Shell Scripting","Process Creation","Semaphores","File Operations","IPC"]}
      ],
      "5th": [
        {code:"21CS51",name:"Software Engineering",teacher:8,credits:3,type:"Theory",topics:["SDLC Models","Requirements Engineering","Design Patterns","Testing","Project Management","Agile"]},
        {code:"21CS52",name:"Computer Networks",teacher:3,credits:4,type:"Theory",topics:["OSI & TCP/IP Model","Data Link Layer","Network Layer","Transport Layer","Application Layer","Network Security"]},
        {code:"21CS53",name:"Theory of Computation",teacher:5,credits:3,type:"Theory",topics:["Automata","Regular Languages","CFG","Pushdown Automata","Turing Machines","Decidability"]},
        {code:"21CS54",name:"Unix System Programming",teacher:6,credits:3,type:"Theory",topics:["Unix Architecture","File System","System Calls","Processes","Signals","IPC","Sockets"]},
        {code:"21CS55A",name:"Management & Entrepreneurship",teacher:14,credits:3,type:"Theory",topics:["Management Principles","Planning","Organizing","Entrepreneurship","Business Plan","Finance"]},
        {code:"21CSL56",name:"Networks Lab",teacher:3,credits:1.5,type:"Lab",topics:["Socket Programming","HTTP Server","DNS Lookup","Routing Simulations","Wireshark Analysis"]},
        {code:"21CSL57",name:"Unix Programming Lab",teacher:6,credits:1.5,type:"Lab",topics:["Shell Scripts","System Calls","Process Programs","IPC Programs","Socket Programs"]}
      ],
      "6th": [
        {code:"21CS61",name:"Computer Graphics & Visualization",teacher:9,credits:4,type:"Theory",topics:["Graphics Pipeline","2D/3D Transformations","Clipping","Rasterization","Shading","OpenGL"]},
        {code:"21CS62",name:"System Software & Compiler Design",teacher:8,credits:4,type:"Theory",topics:["Lexical Analysis","Parsing","Semantic Analysis","Code Generation","Optimization","Linkers & Loaders"]},
        {code:"21CS63",name:"Cryptography & Network Security",teacher:3,credits:3,type:"Theory",topics:["Symmetric Encryption","Public Key Cryptography","Digital Signatures","SSL/TLS","Firewalls","VPN"]},
        {code:"21CS641",name:"Data Warehousing & Mining",teacher:7,credits:3,type:"Theory",topics:["Data Warehouse Architecture","OLAP","ETL","Association Rules","Classification","Clustering"]},
        {code:"21CS661",name:"OOAD & UML",teacher:8,credits:3,type:"Theory",topics:["OOA/OOD","UML Diagrams","Design Patterns","MVC","Case Studies"]},
        {code:"21CSL66",name:"Computer Graphics Lab",teacher:9,credits:1.5,type:"Lab",topics:["Line Drawing","Transformations","Clipping","3D Rendering","OpenGL Programs"]},
        {code:"21CSL67",name:"Compiler Design Lab",teacher:8,credits:1.5,type:"Lab",topics:["Lexer with LEX","Parser with YACC","Symbol Table","Code Generation"]}
      ],
      "7th": [
        {code:"21CS71",name:"Artificial Intelligence",teacher:11,credits:4,type:"Theory",topics:["Search Algorithms","Knowledge Representation","Planning","Machine Learning Basics","Neural Networks","NLP"]},
        {code:"21CS72",name:"Resource Management Techniques",teacher:14,credits:3,type:"Theory",topics:["Linear Programming","Transportation","Assignment","CPM/PERT","Game Theory"]},
        {code:"21CS73",name:"Web Technology",teacher:4,credits:3,type:"Theory",topics:["HTML5/CSS3","JavaScript","React","Node.js","REST APIs","MongoDB","Docker"]},
        {code:"21CS741",name:"Machine Learning",teacher:11,credits:3,type:"Theory",topics:["Regression","Classification","Clustering","Neural Networks","SVM","Ensemble Methods","Deep Learning Intro"]},
        {code:"21CSL76",name:"AI Lab",teacher:11,credits:1.5,type:"Lab",topics:["Search Algorithms","Prolog","ML with Python","Neural Network Implementation"]},
        {code:"21CSL77",name:"Web Technology Lab",teacher:4,credits:1.5,type:"Lab",topics:["HTML/CSS Projects","JS Programs","React Apps","Node.js APIs","Full Stack Project"]}
      ],
      "8th": [
        {code:"21CSP81",name:"Project Work",teacher:5,credits:8,type:"Project",topics:["Problem Definition","Literature Survey","Design & Development","Testing","Documentation","Presentation"]},
        {code:"21CSS82",name:"Seminar",teacher:8,credits:2,type:"Seminar",topics:["Topic Selection","Literature Review","Presentation Skills","Report Writing"]},
        {code:"21CS831",name:"Deep Learning",teacher:11,credits:3,type:"Theory",topics:["CNN","RNN/LSTM","GAN","Transformers","BERT","Object Detection","Deployment"]},
        {code:"21CS832",name:"Cloud Computing",teacher:11,credits:3,type:"Theory",topics:["Cloud Models","AWS/Azure/GCP","Virtualization","Containers","Serverless","DevOps"]},
        {code:"21CS841",name:"IoT & Embedded AI",teacher:10,credits:3,type:"Theory",topics:["IoT Architecture","Sensors","Edge Computing","TinyML","Raspberry Pi","Industrial IoT"]}
      ]
    },
    ECE: {
      "3rd": [
        {code:"21EC32",name:"Analog Electronics",teacher:2,credits:4,type:"Theory",topics:["Diodes","BJT","Op-Amps","Oscillators","Filters"]},
        {code:"21EC33",name:"Digital System Design",teacher:2,credits:4,type:"Theory",topics:["Boolean Algebra","K-Maps","Combinational","Sequential"]},
        {code:"21EC34",name:"Signals & Systems",teacher:3,credits:3,type:"Theory",topics:["Continuous time signals","LTI systems","Z-Transforms"]},
      ],
      "4th": [
        {code:"21EC42",name:"Microcontrollers",teacher:10,credits:4,type:"Theory",topics:["8051","ARM","Interfacing"]},
      ]
    },
    EEE: {
      "3rd": [
        {code:"21EE32",name:"Transformers and Generators",teacher:2,credits:4,type:"Theory",topics:["Transformers","DC Generators","Synchronous Generators"]},
        {code:"21EE33",name:"Electric Circuit Analysis",teacher:2,credits:4,type:"Theory",topics:["Network Theorems","Transient Analysis","Two Port Networks"]},
      ]
    },
    ME: {
      "3rd": [
        {code:"21ME32",name:"Mechanics of Materials",teacher:8,credits:4,type:"Theory",topics:["Stress & Strain","Bending Moments","Torsion"]},
        {code:"21ME33",name:"Basic Thermodynamics",teacher:8,credits:4,type:"Theory",topics:["Laws of Thermodynamics","Heat Engines","Entropy"]},
      ]
    },
    CE: {
      "3rd": [
        {code:"21CV32",name:"Geomatics",teacher:1,credits:4,type:"Theory",topics:["Surveying","Levelling","Contours"]},
        {code:"21CV33",name:"Mechanics of Materials",teacher:1,credits:4,type:"Theory",topics:["Stress","Strain","Beams"]},
      ]
    },
    ECE: {
      "1st": [
            {
                  "code": "21MAT11",
                  "name": "Calculus and Linear Algebra",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Differential Calculus",
                        "Integral Calculus",
                        "Linear Algebra",
                        "Vector Calculus",
                        "Differential Equations"
                  ]
            },
            {
                  "code": "21PHY12",
                  "name": "Engineering Physics",
                  "teacher": 12,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Quantum Mechanics",
                        "Laser & Optics",
                        "Semiconductors",
                        "Nuclear Physics",
                        "Shock Waves"
                  ]
            },
            {
                  "code": "21ELE13",
                  "name": "Basic Electrical Engineering",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "DC Circuits",
                        "AC Circuits",
                        "Transformers",
                        "Motors",
                        "Generators"
                  ]
            },
            {
                  "code": "21CIV14",
                  "name": "Elements of Civil Engineering",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Surveying",
                        "Building Materials",
                        "Roads",
                        "Bridges",
                        "Water Supply"
                  ]
            }
      ],
      "2nd": [
            {
                  "code": "21MAT21",
                  "name": "Advanced Calculus",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Multiple Integrals",
                        "PDEs",
                        "Numerical Methods",
                        "Z-Transforms",
                        "Fourier Series"
                  ]
            },
            {
                  "code": "21CHE22",
                  "name": "Engineering Chemistry",
                  "teacher": 13,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Electrochemistry",
                        "Corrosion",
                        "Polymers",
                        "Water Treatment",
                        "Fuels"
                  ]
            },
            {
                  "code": "21ELN23",
                  "name": "Basic Electronics",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Semiconductors",
                        "Diodes",
                        "BJT",
                        "Op-Amps",
                        "Logic Gates"
                  ]
            },
            {
                  "code": "21CPL24",
                  "name": "C Programming",
                  "teacher": 4,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Variables",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Pointers"
                  ]
            }
      ],
      "3rd": [
            {
                  "code": "21EC31",
                  "name": "Transform Calculus & Fourier Series",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Laplace Transforms",
                        "Fourier Series",
                        "Z-Transforms",
                        "PDEs"
                  ]
            },
            {
                  "code": "21EC32",
                  "name": "Core Subject I",
                  "teacher": 2,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC33",
                  "name": "Core Subject II",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC34",
                  "name": "Core Subject III",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "4th": [
            {
                  "code": "21EC41",
                  "name": "Complex Analysis & Probability",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Complex Variables",
                        "Probability Distributions",
                        "Statistics",
                        "Curve Fitting"
                  ]
            },
            {
                  "code": "21EC42",
                  "name": "Core Subject IV",
                  "teacher": 6,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC43",
                  "name": "Core Subject V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC44",
                  "name": "Core Subject VI",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "5th": [
            {
                  "code": "21EC51",
                  "name": "Management & Economics",
                  "teacher": 14,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Management Principles",
                        "Economics",
                        "Business Planning",
                        "Finance"
                  ]
            },
            {
                  "code": "21EC52",
                  "name": "Advanced Core I",
                  "teacher": 9,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC53",
                  "name": "Advanced Core II",
                  "teacher": 10,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC54",
                  "name": "Professional Elective I",
                  "teacher": 11,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "6th": [
            {
                  "code": "21EC61",
                  "name": "Advanced Core III",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC62",
                  "name": "Advanced Core IV",
                  "teacher": 4,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC63",
                  "name": "Professional Elective II",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC64",
                  "name": "Open Elective I",
                  "teacher": 6,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "7th": [
            {
                  "code": "21EC71",
                  "name": "Advanced Core V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC72",
                  "name": "Professional Elective III",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC73",
                  "name": "Professional Elective IV",
                  "teacher": 9,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EC74",
                  "name": "Open Elective II",
                  "teacher": 10,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "8th": [
            {
                  "code": "21EC81",
                  "name": "Project Work",
                  "teacher": 11,
                  "credits": 8,
                  "type": "Project",
                  "topics": [
                        "Problem Definition",
                        "Literature Survey",
                        "Design & Development",
                        "Testing",
                        "Presentation"
                  ]
            },
            {
                  "code": "21EC82",
                  "name": "Technical Seminar",
                  "teacher": 12,
                  "credits": 2,
                  "type": "Seminar",
                  "topics": [
                        "Topic Selection",
                        "Literature Review",
                        "Presentation Skills",
                        "Report Writing"
                  ]
            },
            {
                  "code": "21EC83",
                  "name": "Professional Elective V",
                  "teacher": 13,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ]
},
    EEE: {
      "1st": [
            {
                  "code": "21MAT11",
                  "name": "Calculus and Linear Algebra",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Differential Calculus",
                        "Integral Calculus",
                        "Linear Algebra",
                        "Vector Calculus",
                        "Differential Equations"
                  ]
            },
            {
                  "code": "21PHY12",
                  "name": "Engineering Physics",
                  "teacher": 12,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Quantum Mechanics",
                        "Laser & Optics",
                        "Semiconductors",
                        "Nuclear Physics",
                        "Shock Waves"
                  ]
            },
            {
                  "code": "21ELE13",
                  "name": "Basic Electrical Engineering",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "DC Circuits",
                        "AC Circuits",
                        "Transformers",
                        "Motors",
                        "Generators"
                  ]
            },
            {
                  "code": "21CIV14",
                  "name": "Elements of Civil Engineering",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Surveying",
                        "Building Materials",
                        "Roads",
                        "Bridges",
                        "Water Supply"
                  ]
            }
      ],
      "2nd": [
            {
                  "code": "21MAT21",
                  "name": "Advanced Calculus",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Multiple Integrals",
                        "PDEs",
                        "Numerical Methods",
                        "Z-Transforms",
                        "Fourier Series"
                  ]
            },
            {
                  "code": "21CHE22",
                  "name": "Engineering Chemistry",
                  "teacher": 13,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Electrochemistry",
                        "Corrosion",
                        "Polymers",
                        "Water Treatment",
                        "Fuels"
                  ]
            },
            {
                  "code": "21ELN23",
                  "name": "Basic Electronics",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Semiconductors",
                        "Diodes",
                        "BJT",
                        "Op-Amps",
                        "Logic Gates"
                  ]
            },
            {
                  "code": "21CPL24",
                  "name": "C Programming",
                  "teacher": 4,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Variables",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Pointers"
                  ]
            }
      ],
      "3rd": [
            {
                  "code": "21EE31",
                  "name": "Transform Calculus & Fourier Series",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Laplace Transforms",
                        "Fourier Series",
                        "Z-Transforms",
                        "PDEs"
                  ]
            },
            {
                  "code": "21EE32",
                  "name": "Core Subject I",
                  "teacher": 2,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE33",
                  "name": "Core Subject II",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE34",
                  "name": "Core Subject III",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "4th": [
            {
                  "code": "21EE41",
                  "name": "Complex Analysis & Probability",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Complex Variables",
                        "Probability Distributions",
                        "Statistics",
                        "Curve Fitting"
                  ]
            },
            {
                  "code": "21EE42",
                  "name": "Core Subject IV",
                  "teacher": 6,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE43",
                  "name": "Core Subject V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE44",
                  "name": "Core Subject VI",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "5th": [
            {
                  "code": "21EE51",
                  "name": "Management & Economics",
                  "teacher": 14,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Management Principles",
                        "Economics",
                        "Business Planning",
                        "Finance"
                  ]
            },
            {
                  "code": "21EE52",
                  "name": "Advanced Core I",
                  "teacher": 9,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE53",
                  "name": "Advanced Core II",
                  "teacher": 10,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE54",
                  "name": "Professional Elective I",
                  "teacher": 11,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "6th": [
            {
                  "code": "21EE61",
                  "name": "Advanced Core III",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE62",
                  "name": "Advanced Core IV",
                  "teacher": 4,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE63",
                  "name": "Professional Elective II",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE64",
                  "name": "Open Elective I",
                  "teacher": 6,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "7th": [
            {
                  "code": "21EE71",
                  "name": "Advanced Core V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE72",
                  "name": "Professional Elective III",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE73",
                  "name": "Professional Elective IV",
                  "teacher": 9,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21EE74",
                  "name": "Open Elective II",
                  "teacher": 10,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "8th": [
            {
                  "code": "21EE81",
                  "name": "Project Work",
                  "teacher": 11,
                  "credits": 8,
                  "type": "Project",
                  "topics": [
                        "Problem Definition",
                        "Literature Survey",
                        "Design & Development",
                        "Testing",
                        "Presentation"
                  ]
            },
            {
                  "code": "21EE82",
                  "name": "Technical Seminar",
                  "teacher": 12,
                  "credits": 2,
                  "type": "Seminar",
                  "topics": [
                        "Topic Selection",
                        "Literature Review",
                        "Presentation Skills",
                        "Report Writing"
                  ]
            },
            {
                  "code": "21EE83",
                  "name": "Professional Elective V",
                  "teacher": 13,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ]
},
    ME: {
      "1st": [
            {
                  "code": "21MAT11",
                  "name": "Calculus and Linear Algebra",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Differential Calculus",
                        "Integral Calculus",
                        "Linear Algebra",
                        "Vector Calculus",
                        "Differential Equations"
                  ]
            },
            {
                  "code": "21PHY12",
                  "name": "Engineering Physics",
                  "teacher": 12,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Quantum Mechanics",
                        "Laser & Optics",
                        "Semiconductors",
                        "Nuclear Physics",
                        "Shock Waves"
                  ]
            },
            {
                  "code": "21ELE13",
                  "name": "Basic Electrical Engineering",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "DC Circuits",
                        "AC Circuits",
                        "Transformers",
                        "Motors",
                        "Generators"
                  ]
            },
            {
                  "code": "21CIV14",
                  "name": "Elements of Civil Engineering",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Surveying",
                        "Building Materials",
                        "Roads",
                        "Bridges",
                        "Water Supply"
                  ]
            }
      ],
      "2nd": [
            {
                  "code": "21MAT21",
                  "name": "Advanced Calculus",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Multiple Integrals",
                        "PDEs",
                        "Numerical Methods",
                        "Z-Transforms",
                        "Fourier Series"
                  ]
            },
            {
                  "code": "21CHE22",
                  "name": "Engineering Chemistry",
                  "teacher": 13,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Electrochemistry",
                        "Corrosion",
                        "Polymers",
                        "Water Treatment",
                        "Fuels"
                  ]
            },
            {
                  "code": "21ELN23",
                  "name": "Basic Electronics",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Semiconductors",
                        "Diodes",
                        "BJT",
                        "Op-Amps",
                        "Logic Gates"
                  ]
            },
            {
                  "code": "21CPL24",
                  "name": "C Programming",
                  "teacher": 4,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Variables",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Pointers"
                  ]
            }
      ],
      "3rd": [
            {
                  "code": "21ME31",
                  "name": "Transform Calculus & Fourier Series",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Laplace Transforms",
                        "Fourier Series",
                        "Z-Transforms",
                        "PDEs"
                  ]
            },
            {
                  "code": "21ME32",
                  "name": "Core Subject I",
                  "teacher": 2,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME33",
                  "name": "Core Subject II",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME34",
                  "name": "Core Subject III",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "4th": [
            {
                  "code": "21ME41",
                  "name": "Complex Analysis & Probability",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Complex Variables",
                        "Probability Distributions",
                        "Statistics",
                        "Curve Fitting"
                  ]
            },
            {
                  "code": "21ME42",
                  "name": "Core Subject IV",
                  "teacher": 6,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME43",
                  "name": "Core Subject V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME44",
                  "name": "Core Subject VI",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "5th": [
            {
                  "code": "21ME51",
                  "name": "Management & Economics",
                  "teacher": 14,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Management Principles",
                        "Economics",
                        "Business Planning",
                        "Finance"
                  ]
            },
            {
                  "code": "21ME52",
                  "name": "Advanced Core I",
                  "teacher": 9,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME53",
                  "name": "Advanced Core II",
                  "teacher": 10,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME54",
                  "name": "Professional Elective I",
                  "teacher": 11,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "6th": [
            {
                  "code": "21ME61",
                  "name": "Advanced Core III",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME62",
                  "name": "Advanced Core IV",
                  "teacher": 4,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME63",
                  "name": "Professional Elective II",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME64",
                  "name": "Open Elective I",
                  "teacher": 6,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "7th": [
            {
                  "code": "21ME71",
                  "name": "Advanced Core V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME72",
                  "name": "Professional Elective III",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME73",
                  "name": "Professional Elective IV",
                  "teacher": 9,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21ME74",
                  "name": "Open Elective II",
                  "teacher": 10,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "8th": [
            {
                  "code": "21ME81",
                  "name": "Project Work",
                  "teacher": 11,
                  "credits": 8,
                  "type": "Project",
                  "topics": [
                        "Problem Definition",
                        "Literature Survey",
                        "Design & Development",
                        "Testing",
                        "Presentation"
                  ]
            },
            {
                  "code": "21ME82",
                  "name": "Technical Seminar",
                  "teacher": 12,
                  "credits": 2,
                  "type": "Seminar",
                  "topics": [
                        "Topic Selection",
                        "Literature Review",
                        "Presentation Skills",
                        "Report Writing"
                  ]
            },
            {
                  "code": "21ME83",
                  "name": "Professional Elective V",
                  "teacher": 13,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ]
},
    CE: {
      "1st": [
            {
                  "code": "21MAT11",
                  "name": "Calculus and Linear Algebra",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Differential Calculus",
                        "Integral Calculus",
                        "Linear Algebra",
                        "Vector Calculus",
                        "Differential Equations"
                  ]
            },
            {
                  "code": "21PHY12",
                  "name": "Engineering Physics",
                  "teacher": 12,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Quantum Mechanics",
                        "Laser & Optics",
                        "Semiconductors",
                        "Nuclear Physics",
                        "Shock Waves"
                  ]
            },
            {
                  "code": "21ELE13",
                  "name": "Basic Electrical Engineering",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "DC Circuits",
                        "AC Circuits",
                        "Transformers",
                        "Motors",
                        "Generators"
                  ]
            },
            {
                  "code": "21CIV14",
                  "name": "Elements of Civil Engineering",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Surveying",
                        "Building Materials",
                        "Roads",
                        "Bridges",
                        "Water Supply"
                  ]
            }
      ],
      "2nd": [
            {
                  "code": "21MAT21",
                  "name": "Advanced Calculus",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Multiple Integrals",
                        "PDEs",
                        "Numerical Methods",
                        "Z-Transforms",
                        "Fourier Series"
                  ]
            },
            {
                  "code": "21CHE22",
                  "name": "Engineering Chemistry",
                  "teacher": 13,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Electrochemistry",
                        "Corrosion",
                        "Polymers",
                        "Water Treatment",
                        "Fuels"
                  ]
            },
            {
                  "code": "21ELN23",
                  "name": "Basic Electronics",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Semiconductors",
                        "Diodes",
                        "BJT",
                        "Op-Amps",
                        "Logic Gates"
                  ]
            },
            {
                  "code": "21CPL24",
                  "name": "C Programming",
                  "teacher": 4,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Variables",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Pointers"
                  ]
            }
      ],
      "3rd": [
            {
                  "code": "21CV31",
                  "name": "Transform Calculus & Fourier Series",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Laplace Transforms",
                        "Fourier Series",
                        "Z-Transforms",
                        "PDEs"
                  ]
            },
            {
                  "code": "21CV32",
                  "name": "Core Subject I",
                  "teacher": 2,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV33",
                  "name": "Core Subject II",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV34",
                  "name": "Core Subject III",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "4th": [
            {
                  "code": "21CV41",
                  "name": "Complex Analysis & Probability",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Complex Variables",
                        "Probability Distributions",
                        "Statistics",
                        "Curve Fitting"
                  ]
            },
            {
                  "code": "21CV42",
                  "name": "Core Subject IV",
                  "teacher": 6,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV43",
                  "name": "Core Subject V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV44",
                  "name": "Core Subject VI",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "5th": [
            {
                  "code": "21CV51",
                  "name": "Management & Economics",
                  "teacher": 14,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Management Principles",
                        "Economics",
                        "Business Planning",
                        "Finance"
                  ]
            },
            {
                  "code": "21CV52",
                  "name": "Advanced Core I",
                  "teacher": 9,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV53",
                  "name": "Advanced Core II",
                  "teacher": 10,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV54",
                  "name": "Professional Elective I",
                  "teacher": 11,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "6th": [
            {
                  "code": "21CV61",
                  "name": "Advanced Core III",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV62",
                  "name": "Advanced Core IV",
                  "teacher": 4,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV63",
                  "name": "Professional Elective II",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV64",
                  "name": "Open Elective I",
                  "teacher": 6,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "7th": [
            {
                  "code": "21CV71",
                  "name": "Advanced Core V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV72",
                  "name": "Professional Elective III",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV73",
                  "name": "Professional Elective IV",
                  "teacher": 9,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21CV74",
                  "name": "Open Elective II",
                  "teacher": 10,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "8th": [
            {
                  "code": "21CV81",
                  "name": "Project Work",
                  "teacher": 11,
                  "credits": 8,
                  "type": "Project",
                  "topics": [
                        "Problem Definition",
                        "Literature Survey",
                        "Design & Development",
                        "Testing",
                        "Presentation"
                  ]
            },
            {
                  "code": "21CV82",
                  "name": "Technical Seminar",
                  "teacher": 12,
                  "credits": 2,
                  "type": "Seminar",
                  "topics": [
                        "Topic Selection",
                        "Literature Review",
                        "Presentation Skills",
                        "Report Writing"
                  ]
            },
            {
                  "code": "21CV83",
                  "name": "Professional Elective V",
                  "teacher": 13,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ]
},
    "AI&DS": {
      "1st": [
            {
                  "code": "21MAT11",
                  "name": "Calculus and Linear Algebra",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Differential Calculus",
                        "Integral Calculus",
                        "Linear Algebra",
                        "Vector Calculus",
                        "Differential Equations"
                  ]
            },
            {
                  "code": "21PHY12",
                  "name": "Engineering Physics",
                  "teacher": 12,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Quantum Mechanics",
                        "Laser & Optics",
                        "Semiconductors",
                        "Nuclear Physics",
                        "Shock Waves"
                  ]
            },
            {
                  "code": "21ELE13",
                  "name": "Basic Electrical Engineering",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "DC Circuits",
                        "AC Circuits",
                        "Transformers",
                        "Motors",
                        "Generators"
                  ]
            },
            {
                  "code": "21CIV14",
                  "name": "Elements of Civil Engineering",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Surveying",
                        "Building Materials",
                        "Roads",
                        "Bridges",
                        "Water Supply"
                  ]
            }
      ],
      "2nd": [
            {
                  "code": "21MAT21",
                  "name": "Advanced Calculus",
                  "teacher": 1,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Multiple Integrals",
                        "PDEs",
                        "Numerical Methods",
                        "Z-Transforms",
                        "Fourier Series"
                  ]
            },
            {
                  "code": "21CHE22",
                  "name": "Engineering Chemistry",
                  "teacher": 13,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Electrochemistry",
                        "Corrosion",
                        "Polymers",
                        "Water Treatment",
                        "Fuels"
                  ]
            },
            {
                  "code": "21ELN23",
                  "name": "Basic Electronics",
                  "teacher": 2,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Semiconductors",
                        "Diodes",
                        "BJT",
                        "Op-Amps",
                        "Logic Gates"
                  ]
            },
            {
                  "code": "21CPL24",
                  "name": "C Programming",
                  "teacher": 4,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Variables",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Pointers"
                  ]
            }
      ],
      "3rd": [
            {
                  "code": "21AD31",
                  "name": "Transform Calculus & Fourier Series",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Laplace Transforms",
                        "Fourier Series",
                        "Z-Transforms",
                        "PDEs"
                  ]
            },
            {
                  "code": "21AD32",
                  "name": "Core Subject I",
                  "teacher": 2,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD33",
                  "name": "Core Subject II",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD34",
                  "name": "Core Subject III",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "4th": [
            {
                  "code": "21AD41",
                  "name": "Complex Analysis & Probability",
                  "teacher": 1,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Complex Variables",
                        "Probability Distributions",
                        "Statistics",
                        "Curve Fitting"
                  ]
            },
            {
                  "code": "21AD42",
                  "name": "Core Subject IV",
                  "teacher": 6,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD43",
                  "name": "Core Subject V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD44",
                  "name": "Core Subject VI",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "5th": [
            {
                  "code": "21AD51",
                  "name": "Management & Economics",
                  "teacher": 14,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Management Principles",
                        "Economics",
                        "Business Planning",
                        "Finance"
                  ]
            },
            {
                  "code": "21AD52",
                  "name": "Advanced Core I",
                  "teacher": 9,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD53",
                  "name": "Advanced Core II",
                  "teacher": 10,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD54",
                  "name": "Professional Elective I",
                  "teacher": 11,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "6th": [
            {
                  "code": "21AD61",
                  "name": "Advanced Core III",
                  "teacher": 3,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD62",
                  "name": "Advanced Core IV",
                  "teacher": 4,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD63",
                  "name": "Professional Elective II",
                  "teacher": 5,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD64",
                  "name": "Open Elective I",
                  "teacher": 6,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "7th": [
            {
                  "code": "21AD71",
                  "name": "Advanced Core V",
                  "teacher": 7,
                  "credits": 4,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD72",
                  "name": "Professional Elective III",
                  "teacher": 8,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD73",
                  "name": "Professional Elective IV",
                  "teacher": 9,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            },
            {
                  "code": "21AD74",
                  "name": "Open Elective II",
                  "teacher": 10,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ],
      "8th": [
            {
                  "code": "21AD81",
                  "name": "Project Work",
                  "teacher": 11,
                  "credits": 8,
                  "type": "Project",
                  "topics": [
                        "Problem Definition",
                        "Literature Survey",
                        "Design & Development",
                        "Testing",
                        "Presentation"
                  ]
            },
            {
                  "code": "21AD82",
                  "name": "Technical Seminar",
                  "teacher": 12,
                  "credits": 2,
                  "type": "Seminar",
                  "topics": [
                        "Topic Selection",
                        "Literature Review",
                        "Presentation Skills",
                        "Report Writing"
                  ]
            },
            {
                  "code": "21AD83",
                  "name": "Professional Elective V",
                  "teacher": 13,
                  "credits": 3,
                  "type": "Theory",
                  "topics": [
                        "Unit 1: Fundamentals",
                        "Unit 2: Analysis",
                        "Unit 3: Applications",
                        "Unit 4: Advanced Concepts"
                  ]
            }
      ]
}
  },
  schedule: {
    CSE: {
      "3rd": {
        Monday:[
          {time:"9:00–10:00",subj:"Data Structures",teacher:"Mr. Balanageshwara S",room:"CSE-301",type:"Theory"},
          {time:"10:00–11:00",subj:"Computer Organization",teacher:"Dr. Manjunath",room:"CSE-301",type:"Theory"},
          {time:"11:00–12:00",subj:"Software Engineering",teacher:"Mrs. Shilpa",room:"CSE-301",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Discrete Mathematics",teacher:"Dr. Indra Vijay Singh",room:"CSE-301",type:"Theory"},
          {time:"2:00–4:00",subj:"DS Lab",teacher:"Mr. Balanageshwara S",room:"CS Lab-1",type:"Lab"}
        ],
        Tuesday:[
          {time:"9:00–10:00",subj:"Software Engineering",teacher:"Mrs. Shilpa",room:"CSE-301",type:"Theory"},
          {time:"10:00–11:00",subj:"Data Structures",teacher:"Mr. Balanageshwara S",room:"CSE-301",type:"Theory"},
          {time:"11:00–12:00",subj:"Computer Organization",teacher:"Dr. Manjunath",room:"CSE-301",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–3:00",subj:"OOPS with Java",teacher:"Mr. Gagan Bangera",room:"CSE-301",type:"Theory"}
        ],
        Wednesday:[
          {time:"9:00–10:00",subj:"Computer Organization",teacher:"Dr. Manjunath",room:"CSE-301",type:"Theory"},
          {time:"10:00–12:00",subj:"Java Lab",teacher:"Mr. Gagan Bangera",room:"CS Lab-2",type:"Lab"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Discrete Mathematics",teacher:"Dr. Indra Vijay Singh",room:"CSE-301",type:"Theory"},
          {time:"2:00–3:00",subj:"Data Structures",teacher:"Mr. Balanageshwara S",room:"CSE-301",type:"Theory"}
        ],
        Thursday:[
          {time:"9:00–10:00",subj:"Discrete Mathematics",teacher:"Dr. Indra Vijay Singh",room:"CSE-301",type:"Theory"},
          {time:"10:00–11:00",subj:"Software Engineering",teacher:"Mrs. Shilpa",room:"CSE-301",type:"Theory"},
          {time:"11:00–1:00",subj:"Mini Project",teacher:"Mr. Karthikeyan",room:"CS Lab-1",type:"Lab"},
          {time:"1:00–2:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"2:00–3:00",subj:"OOPS with Java",teacher:"Mr. Gagan Bangera",room:"CSE-301",type:"Theory"}
        ],
        Friday:[
          {time:"9:00–10:00",subj:"OOPS with Java",teacher:"Mr. Gagan Bangera",room:"CSE-301",type:"Theory"},
          {time:"10:00–11:00",subj:"Discrete Mathematics",teacher:"Dr. Indra Vijay Singh",room:"CSE-301",type:"Theory"},
          {time:"11:00–12:00",subj:"Software Engineering",teacher:"Mrs. Shilpa",room:"CSE-301",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–3:00",subj:"Sports",teacher:"",room:"Playground",type:"free"}
        ]
      },
      "4th": {
        Monday:[
          {time:"9:00–10:00",subj:"Complex Analysis & Probability",teacher:"Dr. Indra Vijay Singh",room:"CSE-302",type:"Theory"},
          {time:"10:00–11:00",subj:"Analysis & Design of Algorithms",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"11:00–12:00",subj:"DBMS",teacher:"Mr. Karthikeyan",room:"CSE-302",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Operating Systems",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"},
          {time:"2:00–3:00",subj:"DBMS Lab",teacher:"Mr. Karthikeyan",room:"CS Lab-1",type:"Lab"},
          {time:"3:00–4:00",subj:"DBMS Lab",teacher:"Mr. Karthikeyan",room:"CS Lab-1",type:"Lab"},
          {time:"4:00–5:00",subj:"Microcontrollers",teacher:"Mr. Prasanna Kumara",room:"CSE-302",type:"Theory"}
        ],
        Tuesday:[
          {time:"9:00–10:00",subj:"Analysis & Design of Algorithms",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"10:00–11:00",subj:"OS Lab",teacher:"Mr. Gagan Bangera",room:"CS Lab-2",type:"Lab"},
          {time:"11:00–12:00",subj:"OS Lab",teacher:"Mr. Gagan Bangera",room:"CS Lab-2",type:"Lab"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Complex Analysis & Probability",teacher:"Dr. Indra Vijay Singh",room:"CSE-302",type:"Theory"},
          {time:"2:00–3:00",subj:"DBMS",teacher:"Mr. Karthikeyan",room:"CSE-302",type:"Theory"},
          {time:"3:00–4:00",subj:"Operating Systems",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"},
          {time:"4:00–5:00",subj:"Microcontrollers",teacher:"Mr. Prasanna Kumara",room:"CSE-302",type:"Theory"}
        ],
        Wednesday:[
          {time:"9:00–10:00",subj:"DBMS",teacher:"Mr. Karthikeyan",room:"CSE-302",type:"Theory"},
          {time:"10:00–11:00",subj:"Analysis & Design of Algorithms",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"11:00–12:00",subj:"Complex Analysis & Probability",teacher:"Dr. Indra Vijay Singh",room:"CSE-302",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Microcontrollers",teacher:"Mr. Prasanna Kumara",room:"CSE-302",type:"Theory"},
          {time:"2:00–3:00",subj:"Operating Systems",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"},
          {time:"3:00–5:00",subj:"Sports / Activity",teacher:"",room:"Playground",type:"free"}
        ],
        Thursday:[
          {time:"9:00–10:00",subj:"Operating Systems",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"},
          {time:"10:00–11:00",subj:"DBMS",teacher:"Mr. Karthikeyan",room:"CSE-302",type:"Theory"},
          {time:"11:00–12:00",subj:"Microcontrollers",teacher:"Mr. Prasanna Kumara",room:"CSE-302",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"Analysis & Design of Algorithms",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"2:00–3:00",subj:"Complex Analysis & Probability",teacher:"Dr. Indra Vijay Singh",room:"CSE-302",type:"Theory"},
          {time:"3:00–4:00",subj:"Tutorial – ADA",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"4:00–5:00",subj:"Tutorial – OS",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"}
        ],
        Friday:[
          {time:"9:00–10:00",subj:"Complex Analysis & Probability",teacher:"Dr. Indra Vijay Singh",room:"CSE-302",type:"Theory"},
          {time:"10:00–11:00",subj:"Operating Systems",teacher:"Mr. Gagan Bangera",room:"CSE-302",type:"Theory"},
          {time:"11:00–12:00",subj:"Analysis & Design of Algorithms",teacher:"Mr. Balanageshwara S",room:"CSE-302",type:"Theory"},
          {time:"12:00–1:00",subj:"Lunch Break",teacher:"",room:"",type:"break"},
          {time:"1:00–2:00",subj:"DBMS",teacher:"Mr. Karthikeyan",room:"CSE-302",type:"Theory"},
          {time:"2:00–3:00",subj:"Microcontrollers",teacher:"Mr. Prasanna Kumara",room:"CSE-302",type:"Theory"},
          {time:"3:00–5:00",subj:"Seminar / Guest Lecture",teacher:"",room:"Seminar Hall",type:"free"}
        ]
      }
    },
    ECE: { "3rd": { Monday: [{time:"9:00–10:00",subj:"Analog Electronics",teacher:"Dr. John Corda",room:"EC-201",type:"Theory"}, {time:"10:00–11:00",subj:"Digital System Design",teacher:"Dr. John Corda",room:"EC-201",type:"Theory"}], Tuesday: [{time:"9:00–10:00",subj:"Signals & Systems",teacher:"Dr. Vishwanath",room:"EC-201",type:"Theory"}] } },
    EEE: { "3rd": { Monday: [{time:"9:00–10:00",subj:"Transformers",teacher:"Dr. John Corda",room:"EE-101",type:"Theory"}] } },
    ME: { "3rd": { Monday: [{time:"9:00–10:00",subj:"Mechanics",teacher:"Mr. Murlidhara",room:"ME-301",type:"Theory"}] } },
    CE: { "3rd": { Monday: [{time:"9:00–10:00",subj:"Geomatics",teacher:"Dr. Indra",room:"CV-401",type:"Theory"}] } },
    "AI&DS": { "3rd": { Monday: [{time:"9:00–10:00",subj:"Data Structures",teacher:"Mr. Balanageshwara",room:"AD-101",type:"Theory"}], Tuesday: [{time:"9:00–10:00",subj:"Intro to AI",teacher:"Dr. Varun Kumara",room:"AD-101",type:"Theory"}] } }
  },
  announcements: [
    {id:1,title:"Internal Assessment 1 Schedule",text:"IA-1 exams for 3rd & 4th sem CSE are scheduled from May 15–20, 2026. Syllabus: Unit 1 & 2 of all subjects.",date:"May 7, 2026",color:"var(--accent2)",priority:"high"},
    {id:2,title:"VTU Results Declared",text:"VTU has declared 2nd semester results for the 2025-26 batch. Check VTU portal with your USN.",date:"May 5, 2026",color:"var(--green)",priority:"normal"},
    {id:3,title:"Industry Expert Talk – AI & ML",text:"A guest lecture by Mr. Rakesh Nair (Senior Engineer, Infosys) on AI in Industry. Venue: Seminar Hall. Date: May 12, 2026.",date:"May 4, 2026",color:"var(--cyan)",priority:"normal"},
    {id:4,title:"Project Submission Deadline",text:"8th sem students must submit final project reports and code to the department by May 25, 2026.",date:"May 3, 2026",color:"var(--orange)",priority:"high"},
    {id:5,title:"Sports Day",text:"Annual Sports Day on May 17, 2026. No regular classes. All students are encouraged to participate.",date:"May 2, 2026",color:"var(--purple)",priority:"low"}
  ],
  students: [
    {name:"Gagan Kumar S N",usn:"2KD22CS045",sem:"6th",branch:"CSE",section:"A",avatar:"🧑‍💻",banner:"linear-gradient(135deg,#6366f1,#06b6d4)",github:"https://github.com/Gagan257-max",instagram:"https://www.instagram.com/gagankumar138/",linkedin:"https://www.linkedin.com/in/gagan-kumar-sn-450456258/",twitter:"https://x.com/SnKumar16241/"},
    {name:"Suhas S K",usn:"2KD22CS105",sem:"6th",branch:"CSE",section:"B",avatar:"👨‍💻",banner:"linear-gradient(135deg,#10b981,#6366f1)",github:"https://github.com/Suhas-sk-05/",instagram:"https://x.com/anonymous782419/",linkedin:"https://www.linkedin.com/in/suhas-sk-550700246/",twitter:"https://x.com/anonymous782419/"},
    {name:"Shashank S",usn:"2KD22CS095",sem:"6th",branch:"CSE",section:"B",avatar:"🎨",banner:"linear-gradient(135deg,#f59e0b,#ef4444)",github:"https://github.com/shashu0092/",instagram:"https://www.instagram.com/__naik___official_15/",linkedin:"https://www.linkedin.com/in/shashank-s-794377258/",twitter:"https://x.com/Shashan12528957/"},
    {name:"Shri Shakthi Selu C",usn:"2KD22CS101",sem:"6th",branch:"CSE",section:"B",avatar:"🚀",banner:"linear-gradient(135deg,#a855f7,#f59e0b)",github:"https://github.com/shrishakthi7/",instagram:"https://www.instagram.com/_shri_shakthi/",linkedin:"https://www.linkedin.com/in/shri-shakthi-velu-c-4869ba2b3/",twitter:"https://x.com/velu_c99675/"}
  ]
};
