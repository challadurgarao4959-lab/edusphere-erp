package com.edusphere.application.service;

import com.edusphere.application.dto.AttendanceDto;
import com.edusphere.application.dto.AttendanceReportDto;
import com.edusphere.core.domain.Attendance;
import com.edusphere.core.domain.Faculty;
import com.edusphere.core.domain.Student;
import com.edusphere.core.domain.Subject;
import com.edusphere.core.repository.AttendanceRepository;
import com.edusphere.core.repository.FacultyRepository;
import com.edusphere.core.repository.StudentRepository;
import com.edusphere.core.repository.SubjectRepository;
import com.edusphere.core.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final FacultyRepository facultyRepository;

    @Override
    @Transactional
    public AttendanceDto recordAttendance(AttendanceDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        Subject subject = subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("Subject not found"));
        Faculty faculty = dto.getFacultyId() != null ? facultyRepository.findById(dto.getFacultyId()).orElse(null) : null;

        Attendance attendance = Attendance.builder()
                .student(student)
                .subject(subject)
                .date(dto.getDate())
                .status(dto.getStatus())
                .period(dto.getPeriod())
                .faculty(faculty)
                .remarks(dto.getRemarks())
                .build();

        Attendance saved = attendanceRepository.save(attendance);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public List<AttendanceDto> recordBulkAttendance(List<AttendanceDto> dtos) {
        List<AttendanceDto> result = new ArrayList<>();
        for (AttendanceDto dto : dtos) {
            result.add(recordAttendance(dto));
        }
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public AttendanceReportDto getStudentAttendanceReport(Long studentId, LocalDate start, LocalDate end) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        
        List<Attendance> records = attendanceRepository.findByStudentIdAndDateBetween(studentId, start, end);
        
        long total = records.size();
        long present = records.stream().filter(r -> "PRESENT".equalsIgnoreCase(r.getStatus())).count();
        double percentage = total > 0 ? ((double) present / total) * 100.0 : 100.0;

        List<AttendanceDto> details = records.stream().map(this::mapToDto).collect(Collectors.toList());

        return AttendanceReportDto.builder()
                .studentId(student.getId())
                .studentName(student.getUser().getFirstName() + " " + student.getUser().getLastName())
                .rollNumber(student.getRollNumber())
                .totalClasses(total)
                .classesPresent(present)
                .attendancePercentage(Math.round(percentage * 100.0) / 100.0)
                .details(details)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceDto> getAttendanceByStudentAndSubject(Long studentId, Long subjectId) {
        return attendanceRepository.findByStudentIdAndSubjectId(studentId, subjectId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private AttendanceDto mapToDto(Attendance att) {
        return AttendanceDto.builder()
                .id(att.getId())
                .studentId(att.getStudent().getId())
                .studentName(att.getStudent().getUser().getFirstName() + " " + att.getStudent().getUser().getLastName())
                .rollNumber(att.getStudent().getRollNumber())
                .subjectId(att.getSubject().getId())
                .subjectName(att.getSubject().getName())
                .date(att.getDate())
                .status(att.getStatus())
                .period(att.getPeriod())
                .facultyId(att.getFaculty() != null ? att.getFaculty().getId() : null)
                .facultyName(att.getFaculty() != null ? att.getFaculty().getUser().getFirstName() + " " + att.getFaculty().getUser().getLastName() : null)
                .remarks(att.getRemarks())
                .build();
    }
}
