const students = [
{ id: "s001", name: "Alice",
courses: ["CS101", "CS102", "MATH101", "MATH201"],
grades: [95, 85, 90, 80] },
{ id: "s002", name: "Bob",
courses: ["CS101", "MATH101", "CS102"], grades: [75, 65, 55] },
{ id: "s003", name: "Charlie",
courses: ["CS101", "CS102", "CS201", "MATH101", "MATH201"],
grades: [88, 92, 85, 78, 90] },
{ id: "s004", name: "Diana", courses: ["CS101", "MATH101"],
grades: [50, 70] }
];
const prerequisites = {
CS101: [], CS102: ["CS101"], CS201: ["CS101"],
CS202: ["CS102"], CS301: ["CS102", "CS201"],
CS302: ["CS102", "MATH201"], CS303: ["CS302", "MATH201"],
MATH101: [], MATH201: ["MATH101"], WEB101: []
};
function getStudent(id) {
    const button = document.getElementById("student-info-btn");
    button.addEventListener("click", () => {
        console.log("Button was clicked!");
        });
    return students.find(student => student.id === id);
}
function calculateAverage(grades) {}

function gradePoints(grade) {}

function calculateGPA(grades) {}

function showInformation() {}

function hasPassed(student, course) {}

function checkEligibility(student, course) { 
    document.querySelector("#course-eligibility-info").hidden = false;
    const eligibilityOutput = document.querySelector("#eligibility-output");
}
// add button listener to show information


const button = document.getElementById("check-eligibility-btn");

button.addEventListener("click", () => {
  console.log("Button was clicked!");
});
