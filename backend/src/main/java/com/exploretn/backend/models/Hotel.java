package com.exploretn.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@Document(collection = "hotels")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Hotel {
    @Id
    private String id;

    private String districtId;
    private String name;
    private String image;
    private Integer pricePerNight;
    private Double rating;
    private String amenities; // e.g. "WiFi, AC, Pool, Parking, Restaurant"
    private String description;
    private String contactNumber;
    private String mapsUrl;
}
