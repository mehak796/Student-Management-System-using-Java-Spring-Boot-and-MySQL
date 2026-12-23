
package com.studentmanagement.student_api;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/students")
public class StudentController {

	private final StudentService studentService;

	public StudentController(StudentService studentService) {
		this.studentService = studentService;
	}

	// Get all students
	@GetMapping
	public List<Student> getAllStudents() {
		return studentService.getAllStudents();
	}

	// Add a new student
	@PostMapping
	public Student addStudent(@RequestBody Student student) {
		return studentService.saveStudent(student);
	}

	// Update student
	@PutMapping("/{id}")
	public Student updateStudent(@PathVariable Long id, @RequestBody Student student) {

		Student existingStudent = studentService.getStudentById(id);

		if (existingStudent == null) {
			throw new RuntimeException("Student not found");
		}

		existingStudent.setRoll(student.getRoll());
		existingStudent.setName(student.getName());
		existingStudent.setEmail(student.getEmail());
		existingStudent.setCourse(student.getCourse());
		existingStudent.setPhone(student.getPhone());

		return studentService.saveStudent(existingStudent);
	}

	// Delete student
	@DeleteMapping("/{id}")
	public String deleteStudent(@PathVariable Long id) {

		Student existingStudent = studentService.getStudentById(id);

		if (existingStudent == null) {
			throw new RuntimeException("Student not found");
		}

		studentService.deleteStudent(id);

		return "Student deleted successfully!";
	}
}
