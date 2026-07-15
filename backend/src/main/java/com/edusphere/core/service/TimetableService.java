package com.edusphere.core.service;

import com.edusphere.application.dto.TimetableDto;
import java.util.List;

public interface TimetableService {
    TimetableDto createTimetableEntry(TimetableDto dto);
    List<TimetableDto> getTimetable(Long branchId, Integer semester, String section);
    List<TimetableDto> getFacultyTimetable(Long facultyId);
}
