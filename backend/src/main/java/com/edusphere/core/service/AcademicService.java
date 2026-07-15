package com.edusphere.core.service;

import com.edusphere.application.dto.*;
import java.util.List;

public interface AcademicService {
    // Departments
    DepartmentDto createDepartment(DepartmentDto dto);
    DepartmentDto updateDepartment(Long id, DepartmentDto dto);
    List<DepartmentDto> getAllDepartments();
    DepartmentDto getDepartmentById(Long id);
    void deleteDepartment(Long id);

    // Courses
    CourseDto createCourse(CourseDto dto);
    CourseDto updateCourse(Long id, CourseDto dto);
    List<CourseDto> getAllCourses();
    CourseDto getCourseById(Long id);
    void deleteCourse(Long id);

    // Branches
    BranchDto createBranch(BranchDto dto);
    BranchDto updateBranch(Long id, BranchDto dto);
    List<BranchDto> getAllBranches();
    BranchDto getBranchById(Long id);
    void deleteBranch(Long id);

    // Subjects
    SubjectDto createSubject(SubjectDto dto);
    SubjectDto updateSubject(Long id, SubjectDto dto);
    List<SubjectDto> getAllSubjects();
    SubjectDto getSubjectById(Long id);
    void deleteSubject(Long id);
}
