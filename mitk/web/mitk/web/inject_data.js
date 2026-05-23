const fs = require('fs');

// We are going to read data.js, find the subjects object, and replace it with a comprehensive one.
let data = fs.readFileSync('c:\\Users\\ADMIN9\\Downloads\\mitk\\mitk\\web\\mitk\\web\\data.js', 'utf8');

// Generate 8 semesters of subjects for each branch
const generateSubjects = (prefix) => {
  return {
    "1st": [
      {code:"21MAT11",name:"Calculus and Linear Algebra",teacher:1,credits:4,type:"Theory",topics:["Differential Calculus","Integral Calculus","Linear Algebra","Vector Calculus","Differential Equations"]},
      {code:"21PHY12",name:"Engineering Physics",teacher:12,credits:4,type:"Theory",topics:["Quantum Mechanics","Laser & Optics","Semiconductors","Nuclear Physics","Shock Waves"]},
      {code:"21ELE13",name:"Basic Electrical Engineering",teacher:2,credits:3,type:"Theory",topics:["DC Circuits","AC Circuits","Transformers","Motors","Generators"]},
      {code:"21CIV14",name:"Elements of Civil Engineering",teacher:1,credits:3,type:"Theory",topics:["Surveying","Building Materials","Roads","Bridges","Water Supply"]}
    ],
    "2nd": [
      {code:"21MAT21",name:"Advanced Calculus",teacher:1,credits:4,type:"Theory",topics:["Multiple Integrals","PDEs","Numerical Methods","Z-Transforms","Fourier Series"]},
      {code:"21CHE22",name:"Engineering Chemistry",teacher:13,credits:4,type:"Theory",topics:["Electrochemistry","Corrosion","Polymers","Water Treatment","Fuels"]},
      {code:"21ELN23",name:"Basic Electronics",teacher:2,credits:3,type:"Theory",topics:["Semiconductors","Diodes","BJT","Op-Amps","Logic Gates"]},
      {code:"21CPL24",name:"C Programming",teacher:4,credits:3,type:"Theory",topics:["Variables","Loops","Functions","Arrays","Pointers"]}
    ],
    "3rd": [
      {code:`21${prefix}31`,name:"Transform Calculus & Fourier Series",teacher:1,credits:3,type:"Theory",topics:["Laplace Transforms","Fourier Series","Z-Transforms","PDEs"]},
      {code:`21${prefix}32`,name:"Core Subject I",teacher:2,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}33`,name:"Core Subject II",teacher:3,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}34`,name:"Core Subject III",teacher:5,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]}
    ],
    "4th": [
      {code:`21${prefix}41`,name:"Complex Analysis & Probability",teacher:1,credits:3,type:"Theory",topics:["Complex Variables","Probability Distributions","Statistics","Curve Fitting"]},
      {code:`21${prefix}42`,name:"Core Subject IV",teacher:6,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}43`,name:"Core Subject V",teacher:7,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}44`,name:"Core Subject VI",teacher:8,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]}
    ],
    "5th": [
      {code:`21${prefix}51`,name:"Management & Economics",teacher:14,credits:3,type:"Theory",topics:["Management Principles","Economics","Business Planning","Finance"]},
      {code:`21${prefix}52`,name:"Advanced Core I",teacher:9,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}53`,name:"Advanced Core II",teacher:10,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}54`,name:"Professional Elective I",teacher:11,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]}
    ],
    "6th": [
      {code:`21${prefix}61`,name:"Advanced Core III",teacher:3,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}62`,name:"Advanced Core IV",teacher:4,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}63`,name:"Professional Elective II",teacher:5,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}64`,name:"Open Elective I",teacher:6,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]}
    ],
    "7th": [
      {code:`21${prefix}71`,name:"Advanced Core V",teacher:7,credits:4,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}72`,name:"Professional Elective III",teacher:8,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}73`,name:"Professional Elective IV",teacher:9,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
      {code:`21${prefix}74`,name:"Open Elective II",teacher:10,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]}
    ],
    "8th": [
      {code:`21${prefix}81`,name:"Project Work",teacher:11,credits:8,type:"Project",topics:["Problem Definition","Literature Survey","Design & Development","Testing","Presentation"]},
      {code:`21${prefix}82`,name:"Technical Seminar",teacher:12,credits:2,type:"Seminar",topics:["Topic Selection","Literature Review","Presentation Skills","Report Writing"]},
      {code:`21${prefix}83`,name:"Professional Elective V",teacher:13,credits:3,type:"Theory",topics:["Unit 1: Fundamentals","Unit 2: Analysis","Unit 3: Applications","Unit 4: Advanced Concepts"]},
    ]
  };
};

const extractOriginalCSE = () => {
  // We'll keep the original CSE data.
  // Actually, string replacement via regex is easier.
}

// Instead of complex AST parsing, let's use a regex to find the end of CSE and insert the others.
const targetECE = `ECE: ${JSON.stringify(generateSubjects('EC'), null, 6)},\n    `;
const targetEEE = `EEE: ${JSON.stringify(generateSubjects('EE'), null, 6)},\n    `;
const targetME = `ME: ${JSON.stringify(generateSubjects('ME'), null, 6)},\n    `;
const targetCE = `CE: ${JSON.stringify(generateSubjects('CV'), null, 6)},\n    `;
const targetAIDS = `"AI&DS": ${JSON.stringify(generateSubjects('AD'), null, 6)}\n  }`;

// Find the end of CSE in subjects: { CSE: { ... } }
// We can just look for the end of the 8th semester array in AI&DS currently in the file and replace it.
// The file currently has:
/*
    "AI&DS": {
      "3rd": [
        ...
      ]
    }
*/
const pattern = /"AI&DS": \{\s*"3rd": \[\s*\{code:"21AD32".*?\},\s*\{code:"21AD33".*?\}\s*\]\s*\}/s;

data = data.replace(pattern, targetECE + targetEEE + targetME + targetCE + targetAIDS);

fs.writeFileSync('c:\\Users\\ADMIN9\\Downloads\\mitk\\mitk\\web\\mitk\\web\\data.js', data);
console.log("data.js successfully updated with all subjects.");
