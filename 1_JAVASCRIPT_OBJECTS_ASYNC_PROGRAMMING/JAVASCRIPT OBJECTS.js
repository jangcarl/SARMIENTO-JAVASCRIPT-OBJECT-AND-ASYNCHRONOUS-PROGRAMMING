// PART I: JAVASCRIPT OBJECTS
// Problem A. combined with each problem (ex. A. + D.)

// A. Make an array containing at least 5 JavaScript objects

const students = [
  { id: 1, name: "Andrei", age: 21, grade: 85, course: "Computer Science" },
  { id: 2, name: "Aron", age: 22, grade: 78, course: "Engineering" },
  { id: 3, name: "Hazel", age: 18, grade: 92, course: "Computer Science" },
  { id: 4, name: "Gelo", age: 19, grade: 88, course: "Mathematics" },
  { id: 5, name: "Kwangsoo", age: 23, grade: 95, course: "Physics" }
];

console.log("=== ORIGINAL ARRAY ===");
console.log(students);

// B. Use forEach() method to print each object in the array
console.log("\n=== B. forEach() METHOD ===");
students.forEach((student, index) => {
  console.log(`Student ${index + 1}:`, student);
});

// C. Demonstrate push() method on the array
console.log("\n=== C. push() METHOD ===");
const newStudent = { id: 6, name: "Frank", age: 20, grade: 82, course: "Biology" };
students.push(newStudent);
console.log("Added new student:", newStudent);
console.log("Array length after push:", students.length);

// D. Demonstrate unshift() method on the array
console.log("\n=== D. unshift() METHOD ===");
const firstStudent = { id: 0, name: "Grace", age: 21, grade: 90, course: "Chemistry" };
students.unshift(firstStudent);
console.log("Added student at beginning:", firstStudent);
console.log("Array length after unshift:", students.length);

// E. Demonstrate filter() method on the array
console.log("\n=== E. filter() METHOD ===");
const csStudents = students.filter(student => student.course === "Computer Science");
console.log("Computer Science students:", csStudents);

// F. Demonstrate map() method on the array
console.log("\n=== F. map() METHOD ===");
const studentNames = students.map(student => student.name);
console.log("All student names:", studentNames);

// G. Demonstrate reduce() method on the array
console.log("\n=== G. reduce() METHOD ===");
const averageGrade = students.reduce((sum, student) => sum + student.grade, 0) / students.length;
console.log("Average grade:", averageGrade.toFixed(2));

// H. Demonstrate some() method on the array
console.log("\n=== H. some() METHOD ===");
const hasHighGrade = students.some(student => student.grade > 90);
console.log("Is there any student with grade > 90?", hasHighGrade);

// I. Demonstrate every() method on the array
console.log("\n=== I. every() METHOD ===");
const allAdults = students.every(student => student.age >= 18);
console.log("Are all students adults (18+)?", allAdults);