
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");

const totalStudentsElement = document.getElementById("totalStudents");
const totalCoursesElement = document.getElementById("totalCourses");


// =====================================
// 2. LOAD STUDENTS FROM DATABASE
// =====================================

async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        // UPDATE DASHBOARD STATISTICS

        totalStudentsElement.textContent = students.length;

        const courses = new Set(
            students.map(student =>
                (student.course || "").trim().toLowerCase()
            ).filter(course => course !== "")
        );

        totalCoursesElement.textContent = courses.size;

        // DISPLAY STUDENTS IN TABLE

        table.innerHTML = "";

        students.forEach(function(student) {

            const row = table.insertRow();

            row.insertCell(0).textContent = student.id;
            row.insertCell(1).textContent = student.roll || "";
            row.insertCell(2).textContent = student.name;
            row.insertCell(3).textContent = student.email;
            row.insertCell(4).textContent = student.course;
            row.insertCell(5).textContent = student.phone;

            const actionCell = row.insertCell(6);

            // EDIT BUTTON

            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.type = "button";

            editButton.addEventListener("click", function() {
                editStudent(row);
            });

            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.style.marginLeft = "5px";

            deleteButton.addEventListener("click", function() {
                deleteStudent(row);
            });

            actionCell.append(editButton, deleteButton);

        });

    } catch (error) {

        console.error("Error loading students:", error);

    }

}


// =====================================
// 3. ADD STUDENT
// =====================================

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {

        roll: document.getElementById("roll").value.trim(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim(),
        phone: document.getElementById("phone").value.trim()

    };

    if (!student.roll || !student.name || !student.email ||
        !student.course || !student.phone) {

        alert("Please fill all the fields!");
        return;

    }

    const emailPattern = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/;

    if (!emailPattern.test(student.email)) {

        alert("Please enter a valid email address!");
        return;

    }

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(student.phone)) {

        alert("Phone number must contain exactly 10 digits!");
        return;

    }

    try {

        const response = await fetch("/api/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        if (!response.ok) {
            throw new Error("Unable to add student");
        }

        alert("Student added successfully!");

        form.reset();

        await loadStudents();

    } catch (error) {

        console.error("Error adding student:", error);

        alert("Could not add student. Please try again.");

    }

});


// =====================================
// 4. EDIT STUDENT
// =====================================

async function editStudent(row) {

    const id = row.cells[0].textContent;

    const student = {

        roll: prompt("Enter roll number:", row.cells[1].textContent),
        name: prompt("Enter name:", row.cells[2].textContent),
        email: prompt("Enter email:", row.cells[3].textContent),
        course: prompt("Enter course:", row.cells[4].textContent),
        phone: prompt("Enter phone number:", row.cells[5].textContent)

    };

    if (Object.values(student).some(value =>
        value === null || !value.trim())) {

        return;

    }

    const emailPattern = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!emailPattern.test(student.email.trim())) {

        alert("Please enter a valid email!");
        return;

    }

    if (!phonePattern.test(student.phone.trim())) {

        alert("Phone must contain exactly 10 digits!");
        return;

    }

    try {

        const response = await fetch(`/api/students/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                roll: student.roll.trim(),
                name: student.name.trim(),
                email: student.email.trim(),
                course: student.course.trim(),
                phone: student.phone.trim()

            })

        });

        if (!response.ok) {
            throw new Error("Unable to update student");
        }

        alert("Student updated successfully!");

        await loadStudents();

    } catch (error) {

        console.error("Error updating student:", error);

        alert("Could not update student.");

    }

}


// =====================================
// 5. DELETE STUDENT
// =====================================

async function deleteStudent(row) {

    const id = row.cells[0].textContent;

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/api/students/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        alert("Student deleted successfully!");

        await loadStudents();

    } catch (error) {

        console.error("Error deleting student:", error);

        alert("Could not delete student.");

    }

}


// =====================================
// 6. SEARCH STUDENT
// =====================================

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const rows = table.querySelectorAll("tr");

    rows.forEach(function(row) {

        const roll = row.cells[1].textContent.toLowerCase();
        const name = row.cells[2].textContent.toLowerCase();

        row.style.display =
            roll.includes(searchValue) || name.includes(searchValue)
                ? ""
                : "none";

    });

});


// =====================================
// 7. LOAD STUDENTS WHEN PAGE OPENS
// =====================================

loadStudents();
