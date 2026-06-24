// --- TASK 3: FILTER SCORES > 60 ---

const allStudents = [
    { name: "Arun", score: 45 },
    { name: "Maya", score: 85 },
    { name: "John", score: 65 }
];

// filter() keeps only the objects where the score is greater than 60
const passedStudents = allStudents.filter(student => student.score > 60);

console.log("Task 3 - Passed Students:", passedStudents);