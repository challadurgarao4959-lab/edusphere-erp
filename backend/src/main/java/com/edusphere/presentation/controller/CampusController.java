package com.edusphere.presentation.controller;

import com.edusphere.application.dto.*;
import com.edusphere.core.service.CampusService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/campus")
@RequiredArgsConstructor
public class CampusController {

    private final CampusService campusService;

    // === LIBRARY OPERATIONS ===

    @PostMapping("/library/books")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'LIBRARIAN')")
    public ResponseEntity<BookDto> createBook(@Valid @RequestBody BookDto dto) {
        return ResponseEntity.ok(campusService.createBook(dto));
    }

    @GetMapping("/library/books/search")
    public ResponseEntity<List<BookDto>> searchBooks(@RequestParam String query) {
        return ResponseEntity.ok(campusService.searchBooks(query));
    }

    @PostMapping("/library/issue")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'LIBRARIAN')")
    public ResponseEntity<BookIssueDto> issueBook(@Valid @RequestBody BookIssueDto dto) {
        return ResponseEntity.ok(campusService.issueBook(dto));
    }

    @PostMapping("/library/return/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'LIBRARIAN')")
    public ResponseEntity<BookIssueDto> returnBook(@PathVariable Long id) {
        return ResponseEntity.ok(campusService.returnBook(id));
    }

    @GetMapping("/library/issued-books/{userId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN', 'LIBRARIAN', 'STUDENT')")
    public ResponseEntity<List<BookIssueDto>> getUserIssuedBooks(@PathVariable Long userId) {
        return ResponseEntity.ok(campusService.getUserIssuedBooks(userId));
    }

    // === HOSTEL OPERATIONS ===

    @PostMapping("/hostel/allocate")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN')")
    public ResponseEntity<HostelAllocationDto> allocateHostelRoom(@Valid @RequestBody HostelAllocationDto dto) {
        return ResponseEntity.ok(campusService.allocateHostelRoom(dto));
    }

    @PostMapping("/hostel/vacate/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN')")
    public ResponseEntity<Void> vacateHostelRoom(@PathVariable Long id) {
        campusService.vacateHostelRoom(id);
        return ResponseEntity.noContent().build();
    }

    // === TRANSPORT OPERATIONS ===

    @PostMapping("/transport/allocate")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN')")
    public ResponseEntity<RouteAllocationDto> allocateBusRoute(@Valid @RequestBody RouteAllocationDto dto) {
        return ResponseEntity.ok(campusService.allocateBusRoute(dto));
    }

    @PostMapping("/transport/cancel/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'COLLEGE_ADMIN')")
    public ResponseEntity<Void> cancelBusRoute(@PathVariable Long id) {
        campusService.cancelBusRoute(id);
        return ResponseEntity.noContent().build();
    }
}
