package com.edusphere.application.service;

import com.edusphere.application.dto.StudentResponse;
import com.edusphere.core.domain.Student;
import com.edusphere.core.repository.StudentRepository;
import com.edusphere.core.service.ReportService;
import com.edusphere.infrastructure.reports.ExcelGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final StudentRepository studentRepository;

    @Override
    @Transactional(readOnly = true)
    public byte[] exportStudentDirectoryExcel() {
        List<Student> students = studentRepository.findAll();
        
        List<StudentResponse> responseList = students.stream().map(s -> 
            StudentResponse.builder()
                    .id(s.getId())
                    .rollNumber(s.getRollNumber())
                    .admissionNumber(s.getAdmissionNumber())
                    .firstName(s.getUser().getFirstName())
                    .lastName(s.getUser().getLastName())
                    .email(s.getUser().getEmail())
                    .branchName(s.getBranch().getName())
                    .semester(s.getSemester())
                    .section(s.getSection())
                    .build()
        ).collect(Collectors.toList());

        return ExcelGenerator.generateStudentsExcel(responseList);
    }
}
