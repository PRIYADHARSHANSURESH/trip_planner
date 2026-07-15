package com.exploretn.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@Document(collection = "attractions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Attraction {
    @Id
    private String id;

    private String districtId;
    private String name;
    private String image;
    private String description;
    private String openingTime;
    private String closingTime;
    private String entryFee; // e.g. "₹50", "Free"
    
    private String mapsUrl;
    private Double rating;
    private Integer reviewsCount;
    private String travelTime; // e.g. "30 mins from town center"
    
    private Boolean parking;
    private Boolean familyFriendly;
    private Boolean wheelchairAccessible;
    
    private String thingsToDo; // comma-separated or text
    private String nearbyAttractions; // comma-separated or text

    private String category; // e.g. "Beach", "Temple", "Hill Station", "Wildlife", "Waterfall", "Historical"
}
