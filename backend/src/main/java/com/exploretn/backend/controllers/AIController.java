package com.exploretn.backend.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/public")
public class AIController {

    // --- AI PLANNER ENDPOINT ---
    @PostMapping("/ai/plan")
    public ResponseEntity<?> generateItinerary(@RequestBody Map<String, Object> params) {
        String startingLocation = (String) params.getOrDefault("startingLocation", "Chennai");
        String preferredDistrict = (String) params.getOrDefault("preferredDistrict", "ooty");
        String budgetProfile = (String) params.getOrDefault("budget", "mid");
        int days = Integer.parseInt(params.getOrDefault("days", 3).toString());
        String interest = (String) params.getOrDefault("interest", "nature");

        double costMod = 1.0;
        if ("budget".equals(budgetProfile)) costMod = 0.5;
        else if ("luxury".equals(budgetProfile)) costMod = 2.5;

        String districtName = preferredDistrict.substring(0, 1).toUpperCase() + preferredDistrict.substring(1);
        
        List<Map<String, Object>> daysData = new ArrayList<>();
        int totalCost = 0;

        // Custom activities by category
        Map<String, List<String>> activitiesMap = new HashMap<>();
        activitiesMap.put("culture", Arrays.asList(
            "Visit the main historical temples, admire stone sculptures, and watch the temple car festival.",
            "Attend an evening classical Carnatic music performance or Bharatanatyam dance recital.",
            "Taste authentic Tamil Nadu filter coffee and traditional hand-made snacks.",
            "Explore the local handloom bazaar and purchase traditional Kanchipuram silk sarees.",
            "Take a guided heritage walk with a local guide through ancient gopurams."
        ));
        activitiesMap.put("nature", Arrays.asList(
            "Embark on an early morning nature trail hike through pine forests and misty valleys.",
            "Take a quiet boat ride in the central lake, enjoying the surrounding hills.",
            "Visit local cardamon, pepper, and tea estates to see harvesting operations.",
            "Picnic near a cascading mountain waterfall and stroll through rose gardens.",
            "Watch the scenic sunrise or sunset at a designated high-altitude mountain peak."
        ));
        activitiesMap.put("adventure", Arrays.asList(
            "Go off-roading in a 4x4 jeep through tea estate terrain.",
            "Embark on a forest trek looking for wild elephants, bisons, and rare deer.",
            "Participate in high-adrenaline activities like zip-lining and rock climbing.",
            "Go mountain biking along quiet trails through forest reserves.",
            "Hike up to the highest peak for panoramic ridge views."
        ));
        activitiesMap.put("beach", Arrays.asList(
            "Watch a spectacular shoreline sunrise where oceans merge.",
            "Take a scenic boat ride or catamaran cruise during sunset.",
            "Visit coastal historical forts and take seaside photos.",
            "Dine on fresh seafood curry at a seaside open-air cafe.",
            "Walk along the urban beaches and enjoy local street foods like fried fish."
        ));

        List<String> activities = activitiesMap.getOrDefault(interest, activitiesMap.get("culture"));
        Collections.shuffle(activities);

        for (int d = 1; d <= days; d++) {
            Map<String, Object> dayPlan = new HashMap<>();
            dayPlan.put("day", d);
            dayPlan.put("title", d == 1 ? "Arrival & Heritage Exploration" : d == days ? "Scenic Sightseeing & Departure" : "Deep Dive Local Tour Day " + d);

            List<Map<String, Object>> schedule = new ArrayList<>();
            
            // Morning
            Map<String, Object> morning = new HashMap<>();
            morning.put("time", "08:30 AM");
            morning.put("activity", activities.get((d * 2) % activities.size()));
            int morningCost = (int) ((200 + (Math.random() * 150)) * costMod);
            morning.put("cost", morningCost);
            totalCost += morningCost;
            schedule.add(morning);

            // Afternoon
            Map<String, Object> afternoon = new HashMap<>();
            afternoon.put("time", "01:00 PM");
            afternoon.put("activity", "Enjoy authentic regional lunch at local diners (try Biryani or traditional Meals on banana leaf).");
            int lunchCost = (int) ((150 + (Math.random() * 100)) * costMod);
            afternoon.put("cost", lunchCost);
            totalCost += lunchCost;
            schedule.add(afternoon);

            // Evening
            Map<String, Object> evening = new HashMap<>();
            evening.put("time", "04:30 PM");
            evening.put("activity", activities.get((d * 3) % activities.size()));
            int eveningCost = (int) ((250 + (Math.random() * 200)) * costMod);
            evening.put("cost", eveningCost);
            totalCost += eveningCost;
            schedule.add(evening);

            dayPlan.put("schedule", schedule);
            dayPlan.put("tips", "Stay hydrated, use local buses or rental bikes for cheap transportation, and carry small cash notes.");
            daysData.add(dayPlan);
        }

        // Add daily lodging cost
        totalCost += (int) (1200 * costMod * days);

        Map<String, Object> response = new HashMap<>();
        response.put("destinationName", districtName);
        response.put("days", days);
        response.put("budget", budgetProfile);
        response.put("interest", interest);
        response.put("totalCost", totalCost);
        response.put("highlights", Arrays.asList("Scenic Sightseeing", "Local Foods", "Heritage Walks"));
        response.put("daysData", daysData);

        // Packing tips
        List<String> packingTips = new ArrayList<>();
        if ("ooty".equalsIgnoreCase(preferredDistrict) || "kodaikanal".equalsIgnoreCase(preferredDistrict)) {
            packingTips.addAll(Arrays.asList("Warm woolens", "Light jacket", "Umbrella", "Comfortable trekking shoes"));
        } else {
            packingTips.addAll(Arrays.asList("Light cotton clothes", "Sunglasses", "Sunscreen (SPF 50+)", "Cap"));
        }
        response.put("packingTips", packingTips);
        response.put("localFoodToTry", Arrays.asList("Idli & Sambar", "Crispy Bun Parotta", "Filter Coffee", "Jigarthanda"));

        return ResponseEntity.ok(response);
    }

    // --- AI CHATBOT ENDPOINT ---
    @PostMapping("/ai/chat")
    public ResponseEntity<?> chatbotResponse(@RequestBody Map<String, String> body) {
        String userQuery = body.getOrDefault("message", "").toLowerCase();
        String botReply = "";

        if (userQuery.contains("hello") || userQuery.contains("hi")) {
            botReply = "Vanakkam! I am your Tamil Nadu Travel Companion. Ask me anything about our 38 districts, heritage temples, hill stations, or local foods!";
        } else if (userQuery.contains("ooty") || userQuery.contains("nilgiri")) {
            botReply = "Ooty, the Queen of Hill Stations, is famous for its rolling tea gardens, the Nilgiri Mountain Toy Train (UNESCO site), Doddabetta Peak, and homemade chocolates! The best time to visit is October to June.";
        } else if (userQuery.contains("temple") || userQuery.contains("culture")) {
            botReply = "Tamil Nadu has a rich heritage of temple tourism. Don't miss the Meenakshi Amman Temple in Madurai, the UNESCO Big Temple (Brihadeeswarar) in Thanjavur, and the shore cut-stone temples of Mahabalipuram.";
        } else if (userQuery.contains("food") || userQuery.contains("eat")) {
            botReply = "Tamil Nadu is a food lover's paradise! Try the spicy Chettinad curry, soft Madurai Bun Parotta, Dindigul Biryani, coastal seafood, and the iconic sweet Jigarthanda drink!";
        } else if (userQuery.contains("kanyakumari")) {
            botReply = "Kanyakumari is the southern tip of India where the Bay of Bengal, Arabian Sea, and Indian Ocean merge. It is famous for Vivekananda Rock Memorial, the 133-ft Thiruvalluvar Statue, and sunset/sunrise views!";
        } else if (userQuery.contains("sos") || userQuery.contains("emergency") || userQuery.contains("safety")) {
            botReply = "Your safety is our top priority. For immediate help, press the red SOS emergency button on the sidebar to display police, hospital, and tourist assistance contacts. You can also dial 100 or 108 directly.";
        } else {
            botReply = "That sounds interesting! Tamil Nadu has 38 beautiful districts, including scenic hill stations like Kodaikanal and Yercaud, historical sites like Vellore Fort, and hidden gem mangrove forests like Pichavaram. Let me know if you want details on any specific destination!";
        }

        Map<String, String> response = new HashMap<>();
        response.put("reply", botReply);
        return ResponseEntity.ok(response);
    }

    // --- METEOROLOGICAL WEATHER API ---
    @GetMapping("/weather/{city}")
    public ResponseEntity<?> getCityWeather(@PathVariable String city) {
        String searchCity = city.toLowerCase().trim();
        Map<String, Object> weather = new HashMap<>();
        weather.put("location", city);
        
        // Custom values per district
        if (searchCity.contains("ooty") || searchCity.contains("nilgiri")) {
            weather.put("temp", 16);
            weather.put("condition", "Misty & Cold");
            weather.put("icon", "cloud");
            weather.put("humidity", 78);
            weather.put("wind", 9);
            weather.put("rainChance", 25);
            weather.put("airQuality", "Good (18 AQI)");
            weather.put("sunrise", "06:12 AM");
            weather.put("sunset", "06:40 PM");
            weather.put("forecast", Arrays.asList(15, 17, 16, 15, 14));
        } else if (searchCity.contains("kodai")) {
            weather.put("temp", 17);
            weather.put("condition", "Misty & Foggy");
            weather.put("icon", "cloud-sun");
            weather.put("humidity", 82);
            weather.put("wind", 8);
            weather.put("rainChance", 40);
            weather.put("airQuality", "Good (15 AQI)");
            weather.put("sunrise", "06:14 AM");
            weather.put("sunset", "06:38 PM");
            weather.put("forecast", Arrays.asList(17, 18, 16, 17, 15));
        } else if (searchCity.contains("madurai")) {
            weather.put("temp", 34);
            weather.put("condition", "Hot & Sunny");
            weather.put("icon", "sun");
            weather.put("humidity", 50);
            weather.put("wind", 11);
            weather.put("rainChance", 5);
            weather.put("airQuality", "Moderate (65 AQI)");
            weather.put("sunrise", "06:05 AM");
            weather.put("sunset", "06:29 PM");
            weather.put("forecast", Arrays.asList(34, 35, 36, 33, 35));
        } else if (searchCity.contains("rameshwaram")) {
            weather.put("temp", 32);
            weather.put("condition", "Windy & Sunny");
            weather.put("icon", "wind");
            weather.put("humidity", 68);
            weather.put("wind", 24);
            weather.put("rainChance", 10);
            weather.put("airQuality", "Excellent (20 AQI)");
            weather.put("sunrise", "06:01 AM");
            weather.put("sunset", "06:25 PM");
            weather.put("forecast", Arrays.asList(32, 33, 32, 31, 32));
        } else {
            // General Tamil Nadu weather default
            weather.put("temp", 30);
            weather.put("condition", "Warm & Breezy");
            weather.put("icon", "sun");
            weather.put("humidity", 60);
            weather.put("wind", 15);
            weather.put("rainChance", 15);
            weather.put("airQuality", "Fair (45 AQI)");
            weather.put("sunrise", "06:02 AM");
            weather.put("sunset", "06:32 PM");
            weather.put("forecast", Arrays.asList(30, 31, 30, 29, 31));
        }

        return ResponseEntity.ok(weather);
    }
}
