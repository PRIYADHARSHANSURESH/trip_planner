package com.exploretn.backend.controllers;

import com.exploretn.backend.models.Booking;
import com.exploretn.backend.repositories.BookingRepository;
import com.exploretn.backend.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    private String getLoggedInUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof UserDetailsImpl)) {
            throw new RuntimeException("User is not authenticated");
        }
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        return userDetails.getId();
    }

    @GetMapping
    public List<Booking> getMyBookings() {
        return bookingRepository.findByUserId(getLoggedInUserId());
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        booking.setUserId(getLoggedInUserId());
        booking.setStatus("CONFIRMED");
        return bookingRepository.save(booking);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable String id) {
        Booking booking = bookingRepository.findById(id).orElse(null);
        if (booking == null) {
            return ResponseEntity.notFound().build();
        }

        if (!booking.getUserId().equals(getLoggedInUserId())) {
            return ResponseEntity.badRequest().body("Unauthorized deletion");
        }

        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);
        return ResponseEntity.ok("Booking cancelled successfully");
    }
}
