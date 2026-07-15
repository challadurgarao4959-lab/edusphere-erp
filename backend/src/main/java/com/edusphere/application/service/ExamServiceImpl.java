package com.edusphere.application.service;

import com.edusphere.application.dto.ExamDto;
import com.edusphere.core.domain.Exam;
import com.edusphere.core.domain.Subject;
import com.edusphere.core.repository.ExamRepository;
import com.edusphere.core.repository.SubjectRepository;
import com.edusphere.core.service.ExamService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExamServiceImpl implements ExamService {

    private final ExamRepository examRepository;
    private final SubjectRepository subjectRepository;

    @Override
    @Transactional
    public ExamDto createExam(ExamDto dto) {
        Subject subject = subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("Subject not found"));

        Exam exam = Exam.builder()
                .name(dto.getName())
                .type(dto.getType())
                .subject(subject)
                .examDate(dto.getExamDate())
                .maxMarks(dto.getMaxMarks())
                .passingMarks(dto.getPassingMarks())
                .build();

        Exam saved = examRepository.save(exam);
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExamDto> getAllExams() {
        return examRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExamDto> getExamsBySubject(Long subjectId) {
        return examRepository.findBySubjectId(subjectId).stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ExamDto getExamById(Long id) {
        return examRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new IllegalArgumentException("Exam not found"));
    }

    private ExamDto mapToDto(Exam exam) {
        return ExamDto.builder()
                .id(exam.getId())
                .name(exam.getName())
                .type(exam.getType())
                .subjectId(exam.getSubject().getId())
                .subjectName(exam.getSubject().getName())
                .examDate(exam.getExamDate())
                .maxMarks(exam.getMaxMarks())
                .passingMarks(exam.getPassingMarks())
                .build();
    }
}
