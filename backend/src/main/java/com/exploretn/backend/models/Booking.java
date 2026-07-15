package com.exploretn.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@Document(collection = "bookings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {
    @Id
    private String id;

    private String userId;

    private String type; // "HOTEL" or "BUS"

    private String title;

    private String subtitle;
    
    private Integer cost;
    
    private String bookingDate; // e.g. "2026-07-10"
    private String status; // "CONFIRMED" or "CANCELLED"
}
