package com.edusphere.presentation.controller;

import com.edusphere.application.dto.TimetableDto;
import com.edusphere.core.service.TimetableService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/timetable")
@RequiredArgsConstructor
public class TimetableController {

    private final TimetableService timetableService;

    @PostMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'HOD')")
    public ResponseEntity<TimetableDto> createTimetableEntry(@Valid @RequestBody TimetableDto dto) {
        return ResponseEntity.ok(timetableService.createTimetableEntry(dto));
    }

    @GetMapping
    public ResponseEntity<List<TimetableDto>> getTimetable(
            @RequestParam Long branchId,
            @RequestParam Integer semester,
            @RequestParam String section) {
        return ResponseEntity.ok(timetableService.getTimetable(branchId, semester, section));
    }

    @GetMapping("/faculty/{facultyId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'HOD', 'FACULTY')")
    public ResponseEntity<List<TimetableDto>> getFacultyTimetable(@PathVariable Long facultyId) {
        return ResponseEntity.ok(timetableService.getFacultyTimetable(facultyId));
    }
}
