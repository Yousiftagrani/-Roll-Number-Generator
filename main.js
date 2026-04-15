// Students Array
let students = ["Ali", "Ahmed", "Yousuf", "Sara", "Ayesha"];

// Roll Number Generate (1001 se start)
let rollNumbers = [];

for (let i = 0; i < students.length; i++) {
    rollNumbers.push(1001 + i);
}

// Show All Students with Roll Numbers
console.log("Student List:");
for (let i = 0; i < students.length; i++) {
    console.log("Name: " + students[i] + " | Roll No: " + rollNumbers[i]);
}

// Ask user for Roll Number
let userRoll = parseInt(prompt("Enter Roll Number to Verify Student:"));

let found = false;

for (let i = 0; i < rollNumbers.length; i++) {
    if (userRoll === rollNumbers[i]) {
        alert("Student Found: " + students[i]);
        found = true;
        break;
    }
}

if (!found) {
    alert("Student Not Found ❌");
}