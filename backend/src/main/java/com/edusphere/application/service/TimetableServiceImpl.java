package com.edusphere.application.service;

import com.edusphere.application.dto.TimetableDto;
import com.edusphere.core.domain.*;
import com.edusphere.core.repository.*;
import com.edusphere.core.service.TimetableService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TimetableServiceImpl implements TimetableService {

    private final TimetableRepository timetableRepository;
    private final BranchRepository branchRepository;
    private final SubjectRepository subjectRepository;
    private final FacultyRepository facultyRepository;

    @Override
    @Transactional
    public TimetableDto createTimetableEntry(TimetableDto dto) {
        // Conflict Detection
        List<Timetable> roomConflicts = timetableRepository.findRoomConflicts(
                dto.getRoomNumber(), dto.getDayOfWeek(), dto.getStartTime(), dto.getEndTime()
        );
        if (!roomConflicts.isEmpty()) {
            throw new IllegalArgumentException("Conflict: Room " + dto.getRoomNumber() + 
                    " is already occupied on " + dto.getDayOfWeek() + " at this time slot.");
        }

        List<Timetable> facultyConflicts = timetableRepository.findFacultyConflicts(
                dto.getFacultyId(), dto.getDayOfWeek(), dto.getStartTime(), dto.getEndTime()
        );
        if (!facultyConflicts.isEmpty()) {
            throw new IllegalArgumentException("Conflict: Faculty is already assigned to a class on " +
                    dto.getDayOfWeek() + " at this time slot.");
        }

        Branch branch = branchRepository.findById(dto.getBranchId())
                .orElseThrow(() -> new IllegalArgumentException("Branch not found"));
        Subject subject = subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("Subject not found"));
        Faculty faculty = facultyRepository.findById(dto.getFacultyId())
                .orElseThrow(() -> new IllegalArgumentException("Faculty not found"));

        Timetable entry = Timetable.builder()
                .branch(branch)
                .semester(dto.getSemester())
                .section(dto.getSection())
                .dayOfWeek(dto.getDayOfWeek())
                .startTime(dto.getStartTime())
                .endTime(dto.getEndTime())
                .subject(subject)
                .faculty(faculty)
                .roomNumber(dto.getRoomNumber())
                .build();

        Timetable saved = timetableRepository.save(entry);
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TimetableDto> getTimetable(Long branchId, Integer semester, String section) {
        return timetableRepository.findByBranchIdAndSemesterAndSection(branchId, semester, section)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TimetableDto> getFacultyTimetable(Long facultyId) {
        return timetableRepository.findByFacultyId(facultyId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private TimetableDto mapToDto(Timetable t) {
        return TimetableDto.builder()
                .id(t.getId())
                .branchId(t.getBranch().getId())
                .branchName(t.getBranch().getName())
                .semester(t.getSemester())
                .section(t.getSection())
                .dayOfWeek(t.getDayOfWeek())
                .startTime(t.getStartTime())
                .endTime(t.getEndTime())
                .subjectId(t.getSubject().getId())
                .subjectName(t.getSubject().getName())
                .facultyId(t.getFaculty().getId())
                .facultyName(t.getFaculty().getUser().getFirstName() + " " + t.getFaculty().getUser().getLastName())
                .roomNumber(t.getRoomNumber())
                .build();
    }
}
