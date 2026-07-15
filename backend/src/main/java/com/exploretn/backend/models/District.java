package com.exploretn.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@Document(collection = "districts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class District {
    @Id
    private String id; // e.g. "chennai", "ooty", "madurai"

    private String name;
    private String heroImage;
    private String history;
    private String culture;
    private String famousFoods;
    private String festivals;
    private String climate;
    private String bestTime;
    private String localLanguage;
    private String emergencyContacts;
}
