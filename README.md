# SBA-308-js-fundamentals  
SBA 308 — JavaScript Fundamentals

Assignment Purpose  

This project fulfills the requirements of SBA 308: JavaScript Fundamentals by implementing the required function:

getLearnerData(course, assignmentGroup, learnerSubmissions)

The function processes course and submission data to produce a structured report of learner performance.

What the program does  

The program:

- Validates that assignmentGroup.course_id === course.id  
- Excludes assignments not yet due  
- Applies a 10% late penalty when a submission is late  
- Calculates each learner’s weighted average (avg)  
- Returns results as an array of objects in the required format  

Example output:

[
  { '101': 0.8, id: 1, avg: 0.8 },
  { '101': 0.7, id: 2, avg: 0.7 }
]

Assignment 102 does not appear because it is not yet due — this is correct behavior.

Required JavaScript features demonstrated  

This solution includes:

- const and let  
- if / else statements  
- try / catch error handling  
- for...of and for...in loops  
- use of continue  
- arrays and objects  
- helper functions  

Folder structure  

SBA-308-js-fundamentals/
├── index.js  
├── README.md  
└── error.txt  

How to run and verify  

1. Open the project in VS Code:

C:\Users\sbabi\Documents\SBA-308-js-fundamentals

2. Open a PowerShell terminal in VS Code.

3. Run:

node index.js

You should see output similar to:

[ { '101': 0.8, id: 1, avg: 0.8 }, { '101': 0.7, id: 2, avg: 0.7 } ]

Submission link  

https://github.com/Babiyew/SBA-308-js-fundamentals

Author  
Babiyew (“Bab”)  
SBA 308 — JavaScript Fundamentals  
