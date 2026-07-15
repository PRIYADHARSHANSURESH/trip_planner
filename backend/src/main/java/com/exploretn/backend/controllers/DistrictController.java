package com.exploretn.backend.controllers;

import com.exploretn.backend.models.Attraction;
import com.exploretn.backend.models.District;
import com.exploretn.backend.repositories.AttractionRepository;
import com.exploretn.backend.repositories.DistrictRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/public/districts")
public class DistrictController {

    @Autowired
    private DistrictRepository districtRepository;

    @Autowired
    private AttractionRepository attractionRepository;

    @GetMapping
    public List<District> getAllDistricts() {
        return districtRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getDistrictById(@PathVariable String id) {
        District district = districtRepository.findById(id.toLowerCase()).orElse(null);
        if (district == null) {
            return ResponseEntity.notFound().build();
        }

        List<Attraction> attractions = attractionRepository.findByDistrictId(district.getId());
        
        Map<String, Object> response = new HashMap<>();
        response.put("district", district);
        response.put("attractions", attractions);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/attractions")
    public List<Attraction> getAttractionsByDistrict(@PathVariable String id) {
        return attractionRepository.findByDistrictId(id.toLowerCase());
    }
}
