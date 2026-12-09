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
console.log("JavaScript is running!");

const studentInfo = document.getElementById("student-info-btn");
const courseInfo = document.getElementById("check-eligibility-btn");


function getStudent(id) {
    return students.find(student => student.id === id);
}
function calculateAverage(grades) {
    if (grades.length === 0) {
        return 0;
    }
    const sum = grades.reduce((total, grade) => total + grade, 0);
    return sum / grades.length;
}

function gradePoints(grade) {
    if (grade >= 90) {
        return 4.0;
    } else if (grade >= 80) {
        return 3.0;
    } else if (grade >= 70) {
        return 2.0;
    } else if (grade >= 60) {
        return 1.0;
    } else {
        return 0.0;
    }
}

function calculateGPA(grades) {
    if (grades.length === 0) {
        return 0;
    }
    const totalGPA = grades.reduce((sum, grade) => sum + gradePoints(grade), 0);
    return totalGPA / grades.length;
}

function showInformation() {
    const studentId = document.getElementById("student-id").value;
    const student = getStudent(studentId);
    const gradesOutput = document.querySelector("#grades-output");
    gradesOutput.textContent = "";

    if (student) {
        const average = calculateAverage(student.grades);
        const gpa = calculateGPA(student.grades);
        
        for (let i = 0; i < student.courses.length; i++) {
            const course = student.courses[i];
            const grade = student.grades[i];
            const gradeOutput = document.createElement("p");
            if (grade >= 60) {
                gradeOutput.textContent = course + ': ' + grade + ' (PASSED)';
            } else {
                gradeOutput.textContent = course + ': ' + grade + ' (FAILED)';
            }
            gradesOutput.appendChild(gradeOutput);
        }

        document.querySelector("#student-info").hidden = false;
        document.querySelector("#student-name").textContent = 'Name: ' + student.name;
        document.querySelector("#average-output").textContent = 'Average Grade: ' + average.toFixed(2);
        document.querySelector("#gpa-output").textContent = 'GPA: ' + gpa.toFixed(2);
    }
}

function hasPassed(student, course) {
    const index = student.courses.indexOf(course);
    if (index === -1) {
        return false;
    }
    return student.grades[index] >= 60;
}

function checkEligibility(student, course) { 
    document.querySelector("#course-eligibility-info").hidden = false;
    const eligibilityOutput = document.querySelector("#eligibility-output");

    if (hasPassed(student, course)) {
        eligibilityOutput.textContent = student.name + ' has already passed ' + course;
        eligibilityOutput.className = "not-eligible";   //Changes class to create a green text output for eligible students
        return;
    }

    const requiredCourses = prerequisites[course];
    const missingCourses = requiredCourses.filter(requiredCourse => !hasPassed(student, requiredCourse));

    if (missingCourses.length === 0) {
        eligibilityOutput.textContent = student.name + ' is eligible to take this course.';
        eligibilityOutput.className = "eligible";   //Changes class to create a green text output for eligible students
    } else {
        eligibilityOutput.textContent = student.name + ' is not eligible to take this course. Missing: ' + missingCourses.join(", ");
        eligibilityOutput.className = "not-eligible";   //Changes class to red text for non-eligible
    }
}

// add button listener to show information
studentInfo.addEventListener("click", function(event) {
    event.preventDefault();
    showInformation();
});
courseInfo.addEventListener("click", function(event) {
    event.preventDefault();
    const studentId = document.getElementById("student-id").value;
    const courseId = document.getElementById("course-id").value;
    checkEligibility(getStudent(studentId), courseId); 
});