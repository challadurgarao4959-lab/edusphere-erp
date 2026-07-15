package com.edusphere;

import com.edusphere.core.domain.Role;
import com.edusphere.core.domain.User;
import com.edusphere.core.domain.Department;
import com.edusphere.core.domain.Course;
import com.edusphere.core.repository.RoleRepository;
import com.edusphere.core.repository.UserRepository;
import com.edusphere.core.repository.DepartmentRepository;
import com.edusphere.core.repository.CourseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.List;

@SpringBootApplication
public class EduSphereApplication {

    public static void main(String[] args) {
        SpringApplication.run(EduSphereApplication.class, args);
    }

    @Bean
    public CommandLineRunner databaseInitializer(RoleRepository roleRepository, 
                                                 UserRepository userRepository, 
                                                 PasswordEncoder passwordEncoder,
                                                 DepartmentRepository departmentRepository,
                                                 CourseRepository courseRepository) {
        return args -> {
            // Seed Roles
            List<String> defaultRoles = List.of(
                    "SUPER_ADMIN", "COLLEGE_ADMIN", "PRINCIPAL", 
                    "HOD", "FACULTY", "STUDENT", "PARENT", 
                    "ACCOUNTANT", "LIBRARIAN", "EXAM_CELL"
            );

            for (String roleName : defaultRoles) {
                if (roleRepository.findByName(roleName).isEmpty()) {
                    Role role = Role.builder()
                            .name(roleName)
                            .description("Default system role for " + roleName)
                            .build();
                    roleRepository.save(role);
                }
            }

            // Seed Super Admin
            String adminEmail = "admin@edusphere.com";
            if (!userRepository.existsByEmail(adminEmail)) {
                Role superAdminRole = roleRepository.findByName("SUPER_ADMIN")
                        .orElseThrow(() -> new IllegalStateException("SUPER_ADMIN role not seeded"));

                User admin = User.builder()
                        .email(adminEmail)
                        .password(passwordEncoder.encode("adminpassword"))
                        .firstName("System")
                        .lastName("Admin")
                        .phone("0000000000")
                        .role(superAdminRole)
                        .isActive(true)
                        .emailVerified(true)
                        .build();

                userRepository.save(admin);
                System.out.println("--------------------------------------------------");
                System.out.println("SEED DATA: Super Admin User created successfully!");
                System.out.println("Email: " + adminEmail);
                System.out.println("Password: adminpassword");
                System.out.println("--------------------------------------------------");
            }

            // Seed Departments & Courses
            if (departmentRepository.count() == 0) {
                Department cse = Department.builder()
                        .name("Computer Science & Engineering")
                        .code("CSE")
                        .description("Department of Computer Science & Engineering")
                        .build();

                Department ece = Department.builder()
                        .name("Electronics & Communication Engineering")
                        .code("ECE")
                        .description("Department of Electronics & Communication Engineering")
                        .build();

                departmentRepository.save(cse);
                departmentRepository.save(ece);
                System.out.println("SEED DATA: Departments (CSE, ECE) created successfully!");

                if (courseRepository.count() == 0) {
                    Course btechCse = Course.builder()
                            .name("B.Tech Computer Science")
                            .code("BTECH-CSE")
                            .department(cse)
                            .durationSemesters(8)
                            .build();

                    Course btechEce = Course.builder()
                            .name("B.Tech Electronics & Communication")
                            .code("BTECH-ECE")
                            .department(ece)
                            .durationSemesters(8)
                            .build();

                    courseRepository.save(btechCse);
                    courseRepository.save(btechEce);
                    System.out.println("SEED DATA: Courses (BTECH-CSE, BTECH-ECE) created successfully!");
                }
            }
        };
    }
}
