package com.studentportal.service;

import com.studentportal.entity.Student;
import com.studentportal.repository.StudentRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() {
        return repo.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public Optional<Student> getStudentById(Long id) {
        return repo.findById(id);
    }

    public Student createStudent(Student student) {
        student.setId(null);
        return repo.save(normalize(student));
    }

    public Optional<Student> updateStudent(Long id, Student updated) {
        return repo.findById(id).map(existing -> {
            Student clean = normalize(updated);
            existing.setName(clean.getName());
            existing.setEmail(clean.getEmail());
            existing.setDepartment(clean.getDepartment());
            existing.setYear(clean.getYear());
            return repo.save(existing);
        });
    }

    public boolean deleteStudent(Long id) {
        if (!repo.existsById(id)) {
            return false;
        }
        repo.deleteById(id);
        return true;
    }

    private Student normalize(Student s) {
        if (s.getName() != null) s.setName(s.getName().trim());
        if (s.getEmail() != null) s.setEmail(s.getEmail().trim());
        if (s.getDepartment() != null) s.setDepartment(s.getDepartment().trim());
        if (s.getYear() != null) s.setYear(s.getYear().trim());
        return s;
    }
}
