
package com.studentmanagement.student_api;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class StudentService {

	private final StudentRepository studentRepository;

	public StudentService(StudentRepository studentRepository) {
		this.studentRepository = studentRepository;
	}

	// Get all students
	public List<Student> getAllStudents() {
		return studentRepository.findAll();
	}

	// Get student by ID
	public Student getStudentById(Long id) {
		return studentRepository.findById(id).orElse(null);
	}

	// Save student
	public Student saveStudent(Student student) {
		return studentRepository.save(student);
	}

	// Delete student
	public void deleteStudent(Long id) {
		studentRepository.deleteById(id);
	}
}
