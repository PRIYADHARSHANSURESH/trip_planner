package com.exploretn.backend.controllers;

import com.exploretn.backend.models.Hotel;
import com.exploretn.backend.repositories.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/public/hotels")
public class HotelController {

    @Autowired
    private HotelRepository hotelRepository;

    @GetMapping
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    @GetMapping("/district/{districtId}")
    public List<Hotel> getHotelsByDistrict(@PathVariable String districtId) {
        return hotelRepository.findByDistrictId(districtId.toLowerCase());
    }
}
