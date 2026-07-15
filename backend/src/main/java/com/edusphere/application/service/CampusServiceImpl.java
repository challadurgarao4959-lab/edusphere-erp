package com.edusphere.application.service;

import com.edusphere.application.dto.*;
import com.edusphere.core.domain.*;
import com.edusphere.core.repository.*;
import com.edusphere.core.service.CampusService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CampusServiceImpl implements CampusService {

    private final BookRepository bookRepository;
    private final BookIssueRepository bookIssueRepository;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final RoomRepository roomRepository;
    private final HostelAllocationRepository hostelAllocationRepository;
    private final BusRouteRepository busRouteRepository;
    private final RouteAllocationRepository routeAllocationRepository;

    // === Library ===

    @Override
    @Transactional
    public BookDto createBook(BookDto dto) {
        Book book = Book.builder()
                .title(dto.getTitle())
                .author(dto.getAuthor())
                .isbn(dto.getIsbn())
                .category(dto.getCategory())
                .totalCopies(dto.getTotalCopies())
                .availableCopies(dto.getTotalCopies())
                .build();
        return mapToDto(bookRepository.save(book));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookDto> searchBooks(String query) {
        return bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(query, query)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public BookIssueDto issueBook(BookIssueDto dto) {
        Book book = bookRepository.findById(dto.getBookId())
                .orElseThrow(() -> new IllegalArgumentException("Book not found"));
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (book.getAvailableCopies() <= 0) {
            throw new IllegalArgumentException("No copies available for issue");
        }

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        BookIssue issue = BookIssue.builder()
                .book(book)
                .user(user)
                .dueDate(LocalDate.now().plusDays(14)) // 2 weeks duration
                .fineAmount(BigDecimal.ZERO)
                .build();

        return mapToDto(bookIssueRepository.save(issue));
    }

    @Override
    @Transactional
    public BookIssueDto returnBook(Long issueId) {
        BookIssue issue = bookIssueRepository.findById(issueId)
                .orElseThrow(() -> new IllegalArgumentException("Issue record not found"));

        if (issue.getReturnDate() != null) {
            throw new IllegalArgumentException("Book has already been returned");
        }

        LocalDate today = LocalDate.now();
        issue.setReturnDate(today);

        // Fine calculation ($1 per day overdue)
        if (today.isAfter(issue.getDueDate())) {
            long overdueDays = ChronoUnit.DAYS.between(issue.getDueDate(), today);
            issue.setFineAmount(BigDecimal.valueOf(overdueDays).multiply(BigDecimal.ONE));
        }

        Book book = issue.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);

        return mapToDto(bookIssueRepository.save(issue));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookIssueDto> getUserIssuedBooks(Long userId) {
        return bookIssueRepository.findByUserId(userId).stream().map(this::mapToDto).collect(Collectors.toList());
    }

    // === Hostel ===

    @Override
    @Transactional
    public HostelAllocationDto allocateHostelRoom(HostelAllocationDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        Room room = roomRepository.findById(dto.getRoomId())
                .orElseThrow(() -> new IllegalArgumentException("Room not found"));

        if (room.getOccupied() >= room.getCapacity()) {
            throw new IllegalArgumentException("Room capacity is full");
        }

        // Vacate previous allocations if exists
        hostelAllocationRepository.findByStudentId(student.getId()).ifPresent(allocation -> {
            if ("ALLOCATED".equals(allocation.getStatus())) {
                allocation.setStatus("VACATED");
                allocation.setVacatedDate(LocalDate.now());
                Room oldRoom = allocation.getRoom();
                oldRoom.setOccupied(Math.max(0, oldRoom.getOccupied() - 1));
                roomRepository.save(oldRoom);
                hostelAllocationRepository.save(allocation);
            }
        });

        room.setOccupied(room.getOccupied() + 1);
        roomRepository.save(room);

        HostelAllocation allocation = HostelAllocation.builder()
                .room(room)
                .student(student)
                .status("ALLOCATED")
                .build();

        return mapToDto(hostelAllocationRepository.save(allocation));
    }

    @Override
    @Transactional
    public void vacateHostelRoom(Long allocationId) {
        HostelAllocation allocation = hostelAllocationRepository.findById(allocationId)
                .orElseThrow(() -> new IllegalArgumentException("Allocation record not found"));

        if ("VACATED".equals(allocation.getStatus())) {
            throw new IllegalArgumentException("Already vacated");
        }

        allocation.setStatus("VACATED");
        allocation.setVacatedDate(LocalDate.now());

        Room room = allocation.getRoom();
        room.setOccupied(Math.max(0, room.getOccupied() - 1));
        
        roomRepository.save(room);
        hostelAllocationRepository.save(allocation);
    }

    // === Transport ===

    @Override
    @Transactional
    public RouteAllocationDto allocateBusRoute(RouteAllocationDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        BusRoute route = busRouteRepository.findById(dto.getRouteId())
                .orElseThrow(() -> new IllegalArgumentException("Bus Route not found"));

        // Cancel previous if active
        routeAllocationRepository.findByStudentId(student.getId()).ifPresent(allocation -> {
            allocation.setStatus("CANCELLED");
            routeAllocationRepository.save(allocation);
        });

        RouteAllocation allocation = RouteAllocation.builder()
                .route(route)
                .student(student)
                .pickupPoint(dto.getPickupPoint())
                .status("ACTIVE")
                .build();

        return mapToDto(routeAllocationRepository.save(allocation));
    }

    @Override
    @Transactional
    public void cancelBusRoute(Long allocationId) {
        RouteAllocation allocation = routeAllocationRepository.findById(allocationId)
                .orElseThrow(() -> new IllegalArgumentException("Allocation not found"));
        allocation.setStatus("CANCELLED");
        routeAllocationRepository.save(allocation);
    }

    // === Mappers ===

    private BookDto mapToDto(Book book) {
        return BookDto.builder()
                .id(book.getId())
                .title(book.getTitle())
                .author(book.getAuthor())
                .isbn(book.getIsbn())
                .category(book.getCategory())
                .totalCopies(book.getTotalCopies())
                .availableCopies(book.getAvailableCopies())
                .build();
    }

    private BookIssueDto mapToDto(BookIssue issue) {
        return BookIssueDto.builder()
                .id(issue.getId())
                .bookId(issue.getBook().getId())
                .bookTitle(issue.getBook().getTitle())
                .userId(issue.getUser().getId())
                .userName(issue.getUser().getFirstName() + " " + issue.getUser().getLastName())
                .issueDate(issue.getIssueDate())
                .dueDate(issue.getDueDate())
                .returnDate(issue.getReturnDate())
                .fineAmount(issue.getFineAmount())
                .build();
    }

    private HostelAllocationDto mapToDto(HostelAllocation ha) {
        return HostelAllocationDto.builder()
                .id(ha.getId())
                .hostelId(ha.getRoom().getHostel().getId())
                .hostelName(ha.getRoom().getHostel().getName())
                .roomId(ha.getRoom().getId())
                .roomNumber(ha.getRoom().getRoomNumber())
                .studentId(ha.getStudent().getId())
                .studentName(ha.getStudent().getUser().getFirstName() + " " + ha.getStudent().getUser().getLastName())
                .rollNumber(ha.getStudent().getRollNumber())
                .allocatedDate(ha.getAllocatedDate())
                .vacatedDate(ha.getVacatedDate())
                .status(ha.getStatus())
                .build();
    }

    private RouteAllocationDto mapToDto(RouteAllocation ra) {
        return RouteAllocationDto.builder()
                .id(ra.getId())
                .routeId(ra.getRoute().getId())
                .routeName(ra.getRoute().getName())
                .startPoint(ra.getRoute().getStartPoint())
                .endPoint(ra.getRoute().getEndPoint())
                .routeFee(ra.getRoute().getFee())
                .studentId(ra.getStudent().getId())
                .studentName(ra.getStudent().getUser().getFirstName() + " " + ra.getStudent().getUser().getLastName())
                .rollNumber(ra.getStudent().getRollNumber())
                .pickupPoint(ra.getPickupPoint())
                .allocatedDate(ra.getAllocatedDate())
                .status(ra.getStatus())
                .build();
    }
}
