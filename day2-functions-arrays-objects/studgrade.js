// --- TASK 4: STUDENT GRADE CALCULATOR ---

const classRoster = [
    { name: "Anu", score: 92 },
    { name: "Rahul", score: 75 },
    { name: "Sneha", score: 55 },
    { name: "Kiran", score: 38 }
];

classRoster.forEach(student => {
    let grade = ""; // Create an empty bucket for the grade

    // Check the score and assign a grade
    if (student.score >= 80) {
        grade = "A";
    } else if (student.score >= 60) {
        grade = "B";
    } else if (student.score >= 40) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Print the final result
    console.log(`${student.name} scored ${student.score} and received a grade of ${grade}`);
});