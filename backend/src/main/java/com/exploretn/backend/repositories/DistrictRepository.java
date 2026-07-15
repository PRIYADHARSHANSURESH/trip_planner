package com.exploretn.backend.repositories;

import com.exploretn.backend.models.District;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DistrictRepository extends MongoRepository<District, String> {
}
