# Student Management System

A web-based Student Management System developed using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

## About the Project

The Student Management System helps manage student records efficiently. Users can add, view, update, delete, and search student information through a simple web interface.

## Technologies Used

- **Backend:** Java, Spring Boot
- **Frontend:** HTML, CSS, JavaScript
- **Database:** MySQL
- **ORM:** Spring Data JPA, Hibernate
- **Tools:** Eclipse, Git, GitHub, Maven

## Features

- Add new student records
- View all registered students
- Update student details
- Delete student records
- Search students by name or roll number
- Dashboard displaying total students and courses
- Store student information in MySQL
- Data remains available after refreshing the page

## Project Structure

student-api/
├── src/
│   ├── main/
│   │   ├── java/com/studentmanagement/student_api/
│   │   │   ├── Student.java
│   │   │   ├── StudentApiApplication.java
│   │   │   ├── StudentController.java
│   │   │   ├── StudentRepository.java
│   │   │   └── StudentService.java
│   │   └── resources/
│   │       ├── application.properties.example
│   │       └── static/
│   │           ├── index.html
│   │           ├── style.css
│   │           └── script.js
├── .gitignore
├── pom.xml
└── README.md


## Setup and Installation

### 1. Clone the repository


git clone https://github.com/mehak796/Student-Management-System-using-Java-Spring-Boot-and-MySQL.git


### 2. Open the project

Open the `student-api` folder in Eclipse as an existing Maven project.

### 3. Configure MySQL

Create a database:

CREATE DATABASE student_management;

Copy `src/main/resources/application.properties.example` to `application.properties` in the same folder.

Update your MySQL username and password in `application.properties`.

**Important:** Never upload your actual database password to GitHub.

### 4. Run the application

Run `StudentApiApplication.java` from Eclipse.

### 5. Open the application

Visit:

http://localhost:8080/index.html

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

## Future Improvements

- User authentication and login
- Role-based access for admin and users
- Improved dashboard and reports


GitHub: https://github.com/mehak796