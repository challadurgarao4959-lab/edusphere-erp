package com.edusphere.application.service;

import com.edusphere.application.dto.*;
import com.edusphere.core.domain.*;
import com.edusphere.core.repository.*;
import com.edusphere.core.service.AcademicService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AcademicServiceImpl implements AcademicService {

    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;
    private final BranchRepository branchRepository;
    private final SubjectRepository subjectRepository;

    // --- Departments ---
    @Override
    @Transactional
    public DepartmentDto createDepartment(DepartmentDto dto) {
        Department dept = Department.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .description(dto.getDescription())
                .build();
        Department saved = departmentRepository.save(dept);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public DepartmentDto updateDepartment(Long id, DepartmentDto dto) {
        Department dept = departmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Department not found with ID: " + id));
        dept.setName(dto.getName());
        dept.setCode(dto.getCode());
        dept.setDescription(dto.getDescription());
        return mapToDto(departmentRepository.save(dept));
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentDto> getAllDepartments() {
        return departmentRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentDto getDepartmentById(Long id) {
        return departmentRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new IllegalArgumentException("Department not found."));
    }

    @Override
    @Transactional
    public void deleteDepartment(Long id) {
        departmentRepository.deleteById(id);
    }

    // --- Courses ---
    @Override
    @Transactional
    public CourseDto createCourse(CourseDto dto) {
        Department dept = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found."));
        Course course = Course.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .department(dept)
                .durationSemesters(dto.getDurationSemesters())
                .build();
        return mapToDto(courseRepository.save(course));
    }

    @Override
    @Transactional
    public CourseDto updateCourse(Long id, CourseDto dto) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));
        Department dept = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found."));
        course.setName(dto.getName());
        course.setCode(dto.getCode());
        course.setDepartment(dept);
        course.setDurationSemesters(dto.getDurationSemesters());
        return mapToDto(courseRepository.save(course));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseDto> getAllCourses() {
        return courseRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CourseDto getCourseById(Long id) {
        return courseRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));
    }

    @Override
    @Transactional
    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }

    // --- Branches ---
    @Override
    @Transactional
    public BranchDto createBranch(BranchDto dto) {
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));
        Branch branch = Branch.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .course(course)
                .build();
        return mapToDto(branchRepository.save(branch));
    }

    @Override
    @Transactional
    public BranchDto updateBranch(Long id, BranchDto dto) {
        Branch branch = branchRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Branch not found."));
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new IllegalArgumentException("Course not found."));
        branch.setName(dto.getName());
        branch.setCode(dto.getCode());
        branch.setCourse(course);
        return mapToDto(branchRepository.save(branch));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BranchDto> getAllBranches() {
        return branchRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public BranchDto getBranchById(Long id) {
        return branchRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new IllegalArgumentException("Branch not found."));
    }

    @Override
    @Transactional
    public void deleteBranch(Long id) {
        branchRepository.deleteById(id);
    }

    // --- Subjects ---
    @Override
    @Transactional
    public SubjectDto createSubject(SubjectDto dto) {
        Department dept = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found."));
        Subject subject = Subject.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .credits(dto.getCredits())
                .department(dept)
                .build();
        return mapToDto(subjectRepository.save(subject));
    }

    @Override
    @Transactional
    public SubjectDto updateSubject(Long id, SubjectDto dto) {
        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Subject not found."));
        Department dept = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found."));
        subject.setName(dto.getName());
        subject.setCode(dto.getCode());
        subject.setCredits(dto.getCredits());
        subject.setDepartment(dept);
        return mapToDto(subjectRepository.save(subject));
    }

    @Override
    @Transactional(readOnly = true)
    public List<SubjectDto> getAllSubjects() {
        return subjectRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public SubjectDto getSubjectById(Long id) {
        return subjectRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new IllegalArgumentException("Subject not found."));
    }

    @Override
    @Transactional
    public void deleteSubject(Long id) {
        subjectRepository.deleteById(id);
    }

    // --- Mappers ---
    private DepartmentDto mapToDto(Department dept) {
        return DepartmentDto.builder()
                .id(dept.getId())
                .name(dept.getName())
                .code(dept.getCode())
                .description(dept.getDescription())
                .build();
    }

    private CourseDto mapToDto(Course course) {
        return CourseDto.builder()
                .id(course.getId())
                .name(course.getName())
                .code(course.getCode())
                .departmentId(course.getDepartment().getId())
                .departmentName(course.getDepartment().getName())
                .durationSemesters(course.getDurationSemesters())
                .build();
    }

    private BranchDto mapToDto(Branch branch) {
        return BranchDto.builder()
                .id(branch.getId())
                .name(branch.getName())
                .code(branch.getCode())
                .courseId(branch.getCourse().getId())
                .courseName(branch.getCourse().getName())
                .build();
    }

    private SubjectDto mapToDto(Subject subject) {
        return SubjectDto.builder()
                .id(subject.getId())
                .name(subject.getName())
                .code(subject.getCode())
                .credits(subject.getCredits())
                .departmentId(subject.getDepartment().getId())
                .departmentName(subject.getDepartment().getName())
                .build();
    }
}
