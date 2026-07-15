package com.edusphere.core.repository;

import com.edusphere.core.domain.Timetable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface TimetableRepository extends JpaRepository<Timetable, Long> {
    List<Timetable> findByBranchIdAndSemesterAndSection(Long branchId, Integer semester, String section);
    List<Timetable> findByFacultyId(Long facultyId);

    // Conflict detection queries
    @Query("SELECT t FROM Timetable t WHERE t.roomNumber = :roomNumber AND t.dayOfWeek = :dayOfWeek " +
           "AND ((t.startTime <= :startTime AND t.endTime > :startTime) OR (t.startTime < :endTime AND t.endTime >= :endTime))")
    List<Timetable> findRoomConflicts(@Param("roomNumber") String roomNumber, 
                                     @Param("dayOfWeek") String dayOfWeek, 
                                     @Param("startTime") LocalTime startTime, 
                                     @Param("endTime") LocalTime endTime);

    @Query("SELECT t FROM Timetable t WHERE t.faculty.id = :facultyId AND t.dayOfWeek = :dayOfWeek " +
           "AND ((t.startTime <= :startTime AND t.endTime > :startTime) OR (t.startTime < :endTime AND t.endTime >= :endTime))")
    List<Timetable> findFacultyConflicts(@Param("facultyId") Long facultyId, 
                                        @Param("dayOfWeek") String dayOfWeek, 
                                        @Param("startTime") LocalTime startTime, 
                                        @Param("endTime") LocalTime endTime);
}
