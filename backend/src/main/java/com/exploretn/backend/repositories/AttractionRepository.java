package com.exploretn.backend.repositories;

import com.exploretn.backend.models.Attraction;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttractionRepository extends MongoRepository<Attraction, String> {
    List<Attraction> findByDistrictId(String districtId);
    List<Attraction> findByCategory(String category);
}
