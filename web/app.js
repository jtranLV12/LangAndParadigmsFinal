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
function getStudent(id) { // TODO … }
function calculateAverage(grades) { // TODO … }
function gradePoints(grade) { // TODO … }
function calculateGPA(grades) { // TODO … }
function showInformation() { // TODO … }
function hasPassed(student, course) { // TODO … }
function checkEligibility(student, course) { // TODO … }
// add button listener to show information.