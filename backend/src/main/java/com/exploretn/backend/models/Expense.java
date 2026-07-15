package com.exploretn.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@Document(collection = "expenses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Expense {
    @Id
    private String id;

    private String userId;

    private String title;

    private Double amount;

    private String category; // e.g. "Food", "Transport", "Accommodation", "Leisure", "Shopping"

    private String date; // e.g. "2026-07-10"
}
