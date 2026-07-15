package com.edusphere.application.service;

import com.edusphere.application.dto.MarkDto;
import com.edusphere.application.dto.StudentMarksReportDto;
import com.edusphere.core.domain.Exam;
import com.edusphere.core.domain.Mark;
import com.edusphere.core.domain.Student;
import com.edusphere.core.repository.ExamRepository;
import com.edusphere.core.repository.MarkRepository;
import com.edusphere.core.repository.StudentRepository;
import com.edusphere.core.service.MarksService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MarksServiceImpl implements MarksService {

    private final MarkRepository markRepository;
    private final StudentRepository studentRepository;
    private final ExamRepository examRepository;

    @Override
    @Transactional
    public MarkDto recordMarks(MarkDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        Exam exam = examRepository.findById(dto.getExamId())
                .orElseThrow(() -> new IllegalArgumentException("Exam not found"));

        if (dto.getMarksObtained().compareTo(BigDecimal.valueOf(exam.getMaxMarks())) > 0) {
            throw new IllegalArgumentException("Obtained marks cannot exceed maximum marks (" + exam.getMaxMarks() + ")");
        }

        // Calculate Grade
        BigDecimal pct = dto.getMarksObtained()
                .multiply(BigDecimal.valueOf(100))
                .divide(BigDecimal.valueOf(exam.getMaxMarks()), 2, RoundingMode.HALF_UP);
        String grade = calculateGrade(pct);

        Mark mark = markRepository.findByExamIdAndStudentId(exam.getId(), student.getId())
                .orElse(null);

        if (mark == null) {
            mark = Mark.builder()
                    .student(student)
                    .exam(exam)
                    .marksObtained(dto.getMarksObtained())
                    .grade(grade)
                    .remarks(dto.getRemarks())
                    .build();
        } else {
            mark.setMarksObtained(dto.getMarksObtained());
            mark.setGrade(grade);
            mark.setRemarks(dto.getRemarks());
        }

        Mark saved = markRepository.save(mark);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public List<MarkDto> recordBulkMarks(List<MarkDto> dtos) {
        List<MarkDto> result = new ArrayList<>();
        for (MarkDto dto : dtos) {
            result.add(recordMarks(dto));
        }
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public StudentMarksReportDto getStudentPerformance(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));

        List<Mark> marks = markRepository.findByStudentId(studentId);
        List<MarkDto> dtoList = marks.stream().map(this::mapToDto).collect(Collectors.toList());

        // Calculate SGPA/CGPA
        double sgpa = calculateGpaForMarks(marks);
        double cgpa = sgpa; // Simplify for now (equal to SGPA if all semesters combined, or calculate across all historical)

        return StudentMarksReportDto.builder()
                .studentId(student.getId())
                .studentName(student.getUser().getFirstName() + " " + student.getUser().getLastName())
                .rollNumber(student.getRollNumber())
                .sgpa(sgpa)
                .cgpa(cgpa)
                .marksList(dtoList)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MarkDto> getMarksByExam(Long examId) {
        return markRepository.findByExamId(examId).stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private String calculateGrade(BigDecimal percentage) {
        double pct = percentage.doubleValue();
        if (pct >= 90.0) return "O";
        if (pct >= 80.0) return "A+";
        if (pct >= 70.0) return "A";
        if (pct >= 60.0) return "B+";
        if (pct >= 50.0) return "B";
        if (pct >= 45.0) return "C";
        if (pct >= 40.0) return "P";
        return "F";
    }

    private int getGradePoints(String grade) {
        switch (grade == null ? "" : grade.toUpperCase()) {
            case "O": return 10;
            case "A+": return 9;
            case "A": return 8;
            case "B+": return 7;
            case "B": return 6;
            case "C": return 5;
            case "P": return 4;
            default: return 0;
        }
    }

    private double calculateGpaForMarks(List<Mark> marks) {
        int totalCredits = 0;
        int totalPoints = 0;
        for (Mark m : marks) {
            int credits = m.getExam().getSubject().getCredits();
            int gradePoints = getGradePoints(m.getGrade());
            totalCredits += credits;
            totalPoints += (credits * gradePoints);
        }
        if (totalCredits == 0) return 0.0;
        double gpa = (double) totalPoints / totalCredits;
        return Math.round(gpa * 100.0) / 100.0;
    }

    private MarkDto mapToDto(Mark mark) {
        return MarkDto.builder()
                .id(mark.getId())
                .examId(mark.getExam().getId())
                .examName(mark.getExam().getName())
                .examType(mark.getExam().getType())
                .studentId(mark.getStudent().getId())
                .studentName(mark.getStudent().getUser().getFirstName() + " " + mark.getStudent().getUser().getLastName())
                .rollNumber(mark.getStudent().getRollNumber())
                .subjectId(mark.getExam().getSubject().getId())
                .subjectName(mark.getExam().getSubject().getName())
                .subjectCredits(mark.getExam().getSubject().getCredits())
                .marksObtained(mark.getMarksObtained())
                .grade(mark.getGrade())
                .remarks(mark.getRemarks())
                .build();
    }
}
