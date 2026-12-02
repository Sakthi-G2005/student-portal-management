package com.studentportal.config;

import com.studentportal.entity.Student;
import com.studentportal.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository repo;

    public DataInitializer(StudentRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() == 0) {
            repo.saveAll(List.of(
                    new Student("Arun Kumar", "arun.kumar@psna.edu", "CSE", "IV"),
                    new Student("Divya Lakshmi", "divya.l@psna.edu", "ECE", "II"),
                    new Student("Karthik Raja", "karthik.r@psna.edu", "IT", "IV"),
                    new Student("Meena Priya", "meena.p@psna.edu", "CSE", "II"),
                    new Student("Sakthi G", "sakthi.g@psna.edu", "CSE", "IV")
            ));
        }
    }
}
