package com.edusphere.core.service;

import com.edusphere.application.dto.*;
import java.util.List;

public interface CampusService {
    // Library
    BookDto createBook(BookDto dto);
    List<BookDto> searchBooks(String query);
    BookIssueDto issueBook(BookIssueDto dto);
    BookIssueDto returnBook(Long issueId);
    List<BookIssueDto> getUserIssuedBooks(Long userId);

    // Hostel
    HostelAllocationDto allocateHostelRoom(HostelAllocationDto dto);
    void vacateHostelRoom(Long allocationId);

    // Transport
    RouteAllocationDto allocateBusRoute(RouteAllocationDto dto);
    void cancelBusRoute(Long allocationId);
}
