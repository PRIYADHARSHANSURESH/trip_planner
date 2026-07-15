package com.exploretn.backend.config;

import com.exploretn.backend.models.*;
import com.exploretn.backend.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DistrictRepository districtRepository;

    @Autowired
    private AttractionRepository attractionRepository;

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        // Clear old records to force fresh seeding of the entire 39-district schema
        districtRepository.deleteAll();
        attractionRepository.deleteAll();
        hotelRepository.deleteAll();
        seedAllDistrictsAndServices();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@exploretn.com")
                    .password(encoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .avatar("https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80")
                    .build();
            userRepository.save(admin);

            User user = User.builder()
                    .username("karthik")
                    .email("karthik@exploretn.com")
                    .password(encoder.encode("user123"))
                    .role(Role.USER)
                    .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
                    .build();
            userRepository.save(user);
        }
    }

    private void seedAllDistrictsAndServices() {
        List<District> districts = new ArrayList<>();
        List<Hotel> hotels = new ArrayList<>();

        // 1. NORTH REGION
        districts.add(createDistrict("chennai", "Chennai", 
            "/chennai.jpg",
            "Chennai, the capital of Tamil Nadu, is a historic city offering coastal views, Carnatic music traditions, and standard IT hubs.",
            "Bharatanatyam dance heritage, Carnatic music sabhas, local arts.", "Filter Coffee, Idli, Dosa, Madras Fish Curry", 
            "Margazhi Music Festival, Pongal", "Warm and humid year-round", "November to February", "Tamil, English", "044-25380583"));
        
        districts.add(createDistrict("chengalpattu", "Chengalpattu", 
            "https://images.unsplash.com/photo-1581012739827-a777c9bb7784?auto=format&fit=crop&w=1200&q=80",
            "Home to UNESCO Pallava heritage ports and beautiful beach enclaves.",
            "Stone carving craftsmanship, coastal fishing traditions.", "Chettinad meals, local seafood", 
            "Mahabalipuram Dance Festival", "Humid and tropical", "October to March", "Tamil, English", "044-27426224"));

        districts.add(createDistrict("kancheepuram", "Kancheepuram", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "The Temple City and ancient silk-weaving capital of the Pallava kingdom.",
            "Sari handlooms, Hindu theology, temple rituals.", "Kovil Idli, Traditional South Indian Meals", 
            "Kamakshi Amman Temple Chariot Festival", "Warm and dry", "October to March", "Tamil, Telugu", "044-27222333"));

        districts.add(createDistrict("tiruvallur", "Tiruvallur", 
            "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
            "Famous for its ancient Cooum river basins and Vaishnavism shrines.",
            "Traditional temple rituals and local weaving culture.", "Sweet Pongal, Vadai, Meals", 
            "Karthikai Deepam", "Tropical Savannah", "November to February", "Tamil", "044-27660250"));

        districts.add(createDistrict("vellore", "Vellore", 
            "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=1200&q=80",
            "Renowned for its massive Vijayanagara stone fort and Sripuram Golden Temple.",
            "Fortified architecture and advanced healthcare institutes.", "Vellore Dum Biryani, Sweet Semolina", 
            "Fort car festival, Eid", "Dry tropical", "October to March", "Tamil, Urdu", "0416-2253001"));

        districts.add(createDistrict("ranipet", "Ranipet", 
            "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=1200&q=80",
            "Industrial town famous for leather processing and hill shrines.",
            "Handicrafts, metal casting, local village markets.", "Kara Sev, Spicy snacks", 
            "Mariamman festival", "Warm", "November to February", "Tamil", "04172-230001"));

        districts.add(createDistrict("tirupathur", "Tirupathur", 
            "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
            "Highland valley area offering gateway entries to Yelagiri hills.",
            "Highland forest culture, local honey harvesting.", "Yelagiri Forest Honey, Jackfruit", 
            "Yelagiri Summer Festival", "Cool and temperate", "October to May", "Tamil", "04179-220002"));

        districts.add(createDistrict("tiruvannamalai", "Tiruvannamalai", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "World-renowned spiritual capital at the base of the sacred Annamalai hill.",
            "Siddha yogic ashrams, Girivalam walks, temple chanting.", "Kootanchoru, Murukku, Tea", 
            "Karthigai Deepam (Giant Beacon)", "Dry and warm", "October to March", "Tamil, English", "04175-233333"));

        // 2. EAST REGION
        districts.add(createDistrict("villupuram", "Villupuram", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "Historic battlegrounds featuring Gingee Fort and Auroville.",
            "Auroville global township, French-Tamil blend, rock forts.", "Chettinad chicken, spicy vadai", 
            "Auroville week, Pongal", "Dry tropical", "October to March", "Tamil, French", "04146-222456"));

        districts.add(createDistrict("kallakurichi", "Kallakurichi", 
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            "Lush forest and waterfall district inside Kalvarayan hills.",
            "Hill tribes lifestyle, agricultural farms, herbal trekking.", "Sugarcane sweets, local organic meals", 
            "Aadi festival", "Tropical Savannah", "November to February", "Tamil", "04151-223500"));

        districts.add(createDistrict("cuddalore", "Cuddalore", 
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "Historic port town famous for Pichavaram mangrove forests.",
            "Coastal fishing traditions, mangrove preservation boat routes.", "Sea Fish Curry, Cashew nut halwa", 
            "Chidambaram Natyanjali Dance Festival", "Tropical coastal", "October to March", "Tamil", "04142-220700"));

        districts.add(createDistrict("ariyalur", "Ariyalur", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "Rich in ancient fossils, Chola temples, and bird reserves.",
            "Chola sculpture, fossil excavations, agrarian lifestyles.", "Traditional Kara Sev, Parotta", 
            "Karthikai festival", "Dry Savannah", "October to March", "Tamil", "04329-223000"));

        districts.add(createDistrict("perambalur", "Perambalur", 
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            "Scenic rural district featuring the historic Ranjankudi fort.",
            "Cotton harvesting, local temple processions.", "Ulunthu Vadai, Rice meals", 
            "Panguni Uthiram", "Dry tropical", "November to February", "Tamil", "04328-225300"));

        districts.add(createDistrict("thanjavur", "Thanjavur", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "The rice bowl of Tamil Nadu and center of classical art.",
            "Tanjore gold paintings, bronze work, Bharatanatyam music.", "Tanjore Ashoka Sweet, Kadappa", 
            "Sathaya Vizha (Rajaraja Birthday)", "Tropical Savannah", "October to March", "Tamil, Marathi", "04362-230123"));

        districts.add(createDistrict("tiruvarur", "Tiruvarur", 
            "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
            "Holy birthplace of Carnatic music's golden trinity.",
            "Classic literature, delta farming, temple car crafts.", "Tiruvarur Halwa, Rice dishes", 
            "Tiruvarur Temple Car Festival", "Warm and humid", "November to February", "Tamil", "04366-223344"));

        districts.add(createDistrict("nagapattinam", "Nagapattinam", 
            "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
            "Multi-religious coastal hub featuring Velankanni and Nagore.",
            "Coastal fishing, multifaith pilgrim routes.", "Dry fish gravy, fresh seafood meals", 
            "Velankanni Feast, Nagore Kanduri", "Humid coastal", "October to March", "Tamil, English", "04365-252500"));

        districts.add(createDistrict("mayiladuthurai", "Mayiladuthurai", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "Famous for Chola ports and historic Navagraha temple routes.",
            "Agrarian delta rituals, temple art, handloom cottons.", "Kumbakonam degree coffee, local parotta", 
            "Mayura Natyanjali Festival", "Warm and tropical", "October to March", "Tamil", "04364-222220"));

        // 3. WEST REGION
        districts.add(createDistrict("salem", "Salem", 
            "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200&q=80",
            "Known as the Mango City, bordered by beautiful Shevaroy hills.",
            "Steel works, textiles, mango plantations.", "Salem Mangoes, Egg Set Dosa", 
            "Mariamman car festival", "Warm", "October to March", "Tamil, Telugu", "0427-2400600"));

        districts.add(createDistrict("namakkal", "Namakkal", 
            "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200&q=80",
            "Egg production hub home to Kolli Hills and rock fortresses.",
            "Egg poultry farming, mountain forests, trucking trade.", "Kolli hill honey, South Indian meals", 
            "Panguni Uthiram", "Dry tropical", "October to March", "Tamil", "04286-281100"));

        districts.add(createDistrict("dharmapuri", "Dharmapuri", 
            "https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=1200&q=80",
            "Beautiful forest valleys hosting the majestic Hogenakkal falls.",
            "River rafting, local farming festivals, honey collection.", "Mango pulp, spicy river fish curry", 
            "Aadi festival", "Dry Savannah", "November to February", "Tamil", "04342-230000"));

        districts.add(createDistrict("krishnagiri", "Krishnagiri", 
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            "Mango cultivation center home to black stone granite forts.",
            "Mango export industries, historic border fortifications.", "Sweet mangoes, local parotta", 
            "Krishnagiri Fort festival", "Warm", "November to February", "Tamil, Telugu", "04343-239500"));

        districts.add(createDistrict("erode", "Erode", 
            "https://images.unsplash.com/photo-1585121560737-17b17dde60f3?auto=format&fit=crop&w=1200&q=80",
            "The Turmeric City, famous for major textile handlooms.",
            "Turmeric farming auctions, handloom bedsheets.", "Erode Pallipalayam Chicken, Kambu Koozh", 
            "Bhavani Sangameshwarar car festival", "Warm and dry", "October to March", "Tamil", "0424-2260700"));

        districts.add(createDistrict("tiruppur", "Tiruppur", 
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
            "India's leading knitwear export capital, rich in cotton trade.",
            "Industrial design, cotton spinning mill culture.", "Kongu style parotta, Biryani", 
            "Tiruppur Kumaran Memorial festival", "Warm", "November to February", "Tamil", "0421-2971100"));

        districts.add(createDistrict("coimbatore", "Coimbatore", 
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "The Manchester of the South, nestled in Western Ghats valleys.",
            "Engineering, textiling, spiritual yoga academies.", "Coimbatore Annapoorna Sambar, Kaala Chana", 
            "Mariamman festival, Isha Shivaratri", "Highland tropical", "October to March", "Tamil, Malayalam", "0422-2300124"));

        districts.add(createDistrict("ooty", "Nilgiris (Ooty)", 
            "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
            "The premier hill station of South India, famous for toy trains.",
            "Colonial lifestyle, Toda tribal arts, tea gardens.", "Ooty Varkey, Home chocolates, Tea", 
            "Ooty Flower Show, Summer festival", "Cool highland", "October to June", "Tamil, Badaga, English", "0423-2443977"));

        // 4. CENTRAL REGION
        districts.add(createDistrict("karur", "Karur", 
            "https://images.unsplash.com/photo-1585121560737-17b17dde60f3?auto=format&fit=crop&w=1200&q=80",
            "Famous for home textile exports on the banks of Cauvery river.",
            "Home textiles weaving, historic gemstone trades.", "Karur sweet pongal, traditional meals", 
            "Pasupatheeswarar car festival", "Warm", "October to March", "Tamil", "04324-257500"));

        districts.add(createDistrict("tiruchirappalli", "Trichy", 
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
            "Historic fortress city home to Rockfort and Srirangam temples.",
            "Irrigation heritage, educational hubs, religious architecture.", "Trichy Bun Parotta, Filter Coffee", 
            "Vaikunda Ekadasi, Samayapuram festival", "Warm", "October to March", "Tamil, English", "0431-2418977"));

        districts.add(createDistrict("pudukkottai", "Pudukkottai", 
            "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
            "A rich former princely state housing ancient rock paintings and forts.",
            "Prehistoric dolmens, rock arts, classical temple carvings.", "Chettinad meals, spicy local parotta", 
            "Viralimalai Murugan peacock festival", "Warm", "October to March", "Tamil", "04322-221600"));

        // 5. SOUTH REGION
        districts.add(createDistrict("madurai", "Madurai", 
            "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
            "The historical heart of Tamil Nadu, built around Meenakshi temple.",
            "Sangam literature, jasmine flower markets, street foods.", "Jigarthanda, Bun Parotta, Kari Dosai", 
            "Chithirai Festival, Alagar festival", "Hot and semi-arid", "October to March", "Tamil, English", "0452-2344360"));

        districts.add(createDistrict("kodaikanal", "Kodaikanal", 
            "https://images.unsplash.com/photo-1626509653195-a8208f237197?auto=format&fit=crop&w=1200&q=80",
            "Princess of Hill Stations, featuring misty pine tree paths.",
            "Mist walks, eucalyptus oils, homemade chocolate stores.", "Kodai Cheese, Warm Chocolates, Tea", 
            "Kodaikanal Summer Show", "Temperate", "September to May", "Tamil, English", "04542-241252"));

        districts.add(createDistrict("dindigul", "Dindigul", 
            "https://images.unsplash.com/photo-1626509653195-a8208f237197?auto=format&fit=crop&w=1200&q=80",
            "The Biryani and lock-making hub, gateway to Palani hills.",
            "Lock metal works, leather tanneries, pilgrim paths.", "Dindigul Thalappakatti Biryani, Local snacks", 
            "Kavadi festival at Palani", "Dry Savannah", "October to March", "Tamil", "0451-2461100"));

        districts.add(createDistrict("theni", "Theni", 
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            "Mountain ranges rich in spices, tea estates, and Vaigai dam.",
            "Cardamom cultivation, plantation life, river valleys.", "Spiced cardamom tea, fresh bananas", 
            "Suruli festival", "Cool highland to warm plains", "October to May", "Tamil", "04546-252500"));

        districts.add(createDistrict("sivagangai", "Sivagangai", 
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
            "Center of Chettinad culture, famous for grand palatial homes.",
            "Chettinad architectural style, teak wood collections, clay tiles.", "Chettinad Kuzhambu, Parotta, Kuzhi Paniyaram", 
            "Pillayarpatti Ganesha festival", "Dry tropical", "October to March", "Tamil", "04575-241500"));

        districts.add(createDistrict("rameshwaram", "Rameshwaram", 
            "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1200&q=80",
            "Island pilgrimage site famous for holy sea waters and Dhanushkodi.",
            "Vaishnava pilgrim paths, holy sea baths, rocket science archives.", "Fresh fried fish, sea foods, filter coffee", 
            "Maha Shivaratri, Rama Navami", "Tropical coastal", "October to April", "Tamil, English", "04573-221223"));

        districts.add(createDistrict("ramanathapuram", "Ramanathapuram", 
            "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1200&q=80",
            "Historic kingdom seat of Sethupathis, leading to Rameshwaram.",
            "Palace architecture, maritime borders, coastal trading.", "Dry fish gravies, fresh seafood meals", 
            "Devipattinam Navagraha festival", "Tropical dry", "October to April", "Tamil, English", "04573-221223"));

        districts.add(createDistrict("virudhunagar", "Virudhunagar", 
            "https://images.unsplash.com/photo-1596422846543-75c6fc1f7f67?auto=format&fit=crop&w=1200&q=80",
            "Commercial center famous for Andal temple towers.",
            "Traditional oil mills, firework factories, spice markets.", "Virudhunagar Poricha Parotta, Halwa", 
            "Srivilliputhur Andal car festival", "Dry Savannah", "October to March", "Tamil", "04562-252501"));

        districts.add(createDistrict("tirunelveli", "Tirunelveli", 
            "https://images.unsplash.com/photo-1596422846543-75c6fc1f7f67?auto=format&fit=crop&w=1200&q=80",
            "Ancient bank city of Tamirabarani river, famous for Nellaiappar.",
            "Tamirabarani river culture, Western Ghats forests.", "Tirunelveli Halwa, Sodhi, Karupatti Coffee", 
            "Nellaiappar Temple Car Festival", "Warm and humid", "October to March", "Tamil", "0462-2500800"));

        districts.add(createDistrict("tenkasi", "Tenkasi", 
            "https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=1200&q=80",
            "Famed for Courtallam waterfalls, the natural spa of South India.",
            "Water cascades, forest herb farming, local hill streams.", "Courtallam border parotta, herbal tea", 
            "Courtallam Saaral festival", "Cool and wet", "July to March", "Tamil", "04633-280050"));

        districts.add(createDistrict("thoothukudi", "Thoothukudi", 
            "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
            "The Pearl City, leading Tamil Nadu in salt and sea trades.",
            "Pearl harvesting history, salt fields, bakery confections.", "Thoothukudi Macarons, Fried Fish", 
            "Tiruchendur Soorasamharam", "Hot and humid", "October to March", "Tamil", "0461-2325000"));

        districts.add(createDistrict("kanyakumari", "Kanyakumari", 
            "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
            "Southernmost mainland point of India, where three seas meet.",
            "Vivekananda rock memorials, coastal sunrises, seashell crafts.", "Nagercoil Fish Curry, Banana Chips, Kothu Parotta", 
            "Cape Festival", "Coastal tropical", "October to March", "Tamil, Malayalam", "04652-246276"));

        // Save Districts
        districtRepository.saveAll(districts);

        // Seed Hotels for all 39 regions using real data
        seedHotelsForDistrict("tirunelveli", "Regency Tirunelveli By GRT Hotels", "Copper Leaf Hotels", "Hotel Applettree", "Hotel BlueMoon", "Hotel Aryaas Junction");
        seedHotelsForDistrict("tirupathur", "Sterling Yelagiri", "Zeenath Taj Gardens", "Hotel Landmark", "AGS Holiday Resorts", "Kumararraja Palace");
        seedHotelsForDistrict("tiruppur", "Fortune Park Tiruppur", "Poppys Tower", "Velan Hotel Greenfields", "The Pebble Boutique Hotel", "SS Hotels");
        seedHotelsForDistrict("tiruvallur", "Hotel Crescent Crest", "Hotel Sree Residency", "GRT Temple Bay", "Hotel Royal Plaza", "Hotel MGM Inn");
        seedHotelsForDistrict("tiruvannamalai", "Athena Hotel", "Sparsa Resort", "Hotel Himalayaa", "Arunai Anantha Resort", "Ramana Towers");
        seedHotelsForDistrict("tiruvarur", "Hotel Selvies", "Hotel AK Residency", "Hotel Sri Kaliswari", "Hotel Sangeetha", "Hotel Amutham");
        seedHotelsForDistrict("vellore", "Benzz Park", "Regency Sameera", "Darling Residency", "Fortune Park Vellore", "Khanna Fiesta");
        seedHotelsForDistrict("viluppuram", "Hotel Krish Residency", "Hotel Golden Parrk", "M.G.R. Park Hotel", "Hotel Anandha Inn", "Hotel R.K. Residency");
        seedHotelsForDistrict("virudhunagar", "Bell Hotel Sivakasi", "Hotel Sriram JB Residency", "Hotel Nandha", "Hotel Amil", "Hotel Park Plaza");
        seedHotelsForDistrict("ariyalur", "MSR Residency", "Hotel Laya Inn", "Rolex Lodge", "Bergamont");
        seedHotelsForDistrict("chengalpattu", "Ranga Residency", "Akshays Inn", "New Akshay Grand", "Fairfield by Marriott Chennai Mahindra World City");
        seedHotelsForDistrict("chennai", "ITC Grand Chola", "The Leela Palace Chennai", "Hilton Chennai", "Grand Chennai by GRT Hotels", "The Park Chennai");
        seedHotelsForDistrict("coimbatore", "Radisson Blu Hotel Coimbatore", "Vivanta Coimbatore", "Welcomhotel by ITC Hotels, Race Course, Coimbatore", "The Residency Towers, Coimbatore", "ibis Coimbatore City Centre");
        seedHotelsForDistrict("cuddalore", "Arcot Woodlands Hotel (Chidambaram)", "Hotel Saradharam", "Lakshmi Vilas Hotel", "Hotel Sun Park", "Hotel SPDS", "Sri Valli Vilas Residency", "Fort St David by LuxUnlock");
        seedHotelsForDistrict("dharmapuri", "Hotel Adhiyamaan Palace", "Hotel Sivaraj Inn", "Hotel Sri Priya Lodge", "Hotel Jaya International", "Hotel Srirama", "Hotel PKP GRAND");
        seedHotelsForDistrict("dindigul", "JC Residency Kodaikanal", "Sterling Kodai Lake", "Villa Retreat", "Kodai Resort Hotel", "The Carlton Kodaikanal", "Hotel PVK Grand", "Vari Park", "Parsons Court");
        seedHotelsForDistrict("erode", "Lemon Tree Hotel, Erode", "Westland Hotel", "Hotel Regency Inn, Erode");
        seedHotelsForDistrict("kallakurichi", "Hotel SR Park", "SL Park", "Hotel Udhayam", "Hotel Green Palace");
        seedHotelsForDistrict("kancheepuram", "Regency Kanchipuram by GRT Hotels", "Hotel SSK Grand", "GRT Regency Kanchipuram");
        seedHotelsForDistrict("kanyakumari", "TTDC Hotel Tamil Nadu, Kanyakumari", "Hotel Sea View", "Sparsa Resort", "Annai Resorts");
        seedHotelsForDistrict("karur", "The Residency Karur", "Hotel The Royal Grand", "Hotel Hemala", "PLA Residency");
        seedHotelsForDistrict("krishnagiri", "Hotel Claresta", "Mango Hotels Hosur", "Hotel Anand Inn", "Grand Continent Hosur", "TGI Grand Fortuna");
        seedHotelsForDistrict("madurai", "Courtyard by Marriott Madurai", "Heritage Madurai", "Fortune Pandiyan Hotel", "Poppys Hotel Madurai", "Regency Madurai by GRT Hotels", "JC Residency Madurai");
        seedHotelsForDistrict("mayiladuthurai", "Million Day Hotel", "Hotel Grand Palace", "Hotel Sugam", "Hotel Pams", "Hotel Aishwariyam");
        seedHotelsForDistrict("nagapattinam", "MGM Vailankanni Residency", "Clinton Park Inn", "Hotel Seagate", "Hotel Picnic", "Hotel Queens Inn");
        seedHotelsForDistrict("namakkal", "DFRONT Golden Palace", "Hotel Coastal Residency", "Hotel Priya Towers", "Hotel Nala Residency", "Hotel Radha Prasad");
        seedHotelsForDistrict("ooty", "Savoy, Ooty - IHCL SeleQtions", "Sterling Ooty - Fern Hill", "Hotel Nahar Nilgiris", "Wallwood Garden - 19th Century", "Sandalo Castle Resort");
        seedHotelsForDistrict("perambalur", "Dhanalakshmi Srinivasan Hotels", "Hotel Guru Perambalur", "Hotel Vallalar", "BB Residency");
        seedHotelsForDistrict("pudukkottai", "Hotel MA Grand", "Hotel Saradha Grande", "Hotel ANS Pride", "SVS Shanthi Residency", "Elaa Resort");
        seedHotelsForDistrict("rameshwaram", "Hotel Coral Residency", "Hotel Starwin Residency", "SSK Malligai Residency", "FabHotel Prime Nestlay Rooms Ramnad", "RR Grand Hotel");
        seedHotelsForDistrict("ramanathapuram", "Hotel Coral Residency", "Hotel Starwin Residency", "SSK Malligai Residency", "FabHotel Prime Nestlay Rooms Ramnad", "RR Grand Hotel");
        seedHotelsForDistrict("salem", "Radisson Salem", "Grand Estancia", "CJ Pallazzio", "ZIBE Salem by GRT Hotels", "Hotel Windsor Castle");
        seedHotelsForDistrict("sivagangai", "Chidambara Vilas (Chettinad)", "Visalam Heritage Hotel", "Chettinadu Mansion", "The Bangala", "Hotel Nachiappa Palace");
        seedHotelsForDistrict("tenkasi", "Saaral Resorts", "Hotel Applettree Tenkasi", "Five Falls Resort", "Hotel Aryaas", "Hotel Srishty Garden Resort");
        seedHotelsForDistrict("thanjavur", "Sangam Hotel", "Great Trails River View Resort", "Hyders Park - The Business Hotel", "Ideal River View Resort", "Hotel Gnanam");
        seedHotelsForDistrict("theni", "Green Royale Resort", "Hotel Western Gatz", "Hotel Harvest Fresh Farms", "Hotel Silver Oak", "Le Shiv Executive Suite");
        seedHotelsForDistrict("tiruchirappalli", "Courtyard by Marriott Tiruchirappalli", "SRM Hotel Trichy", "Breeze Residency", "Femina Hotel", "Red Fox Hotel Trichy", "Grand Gardenia");


        // Seed Attractions Programmatically for all districts to guarantee exact data matches
        seedAttractionsForDistrict("ariyalur", "Gangaikonda Cholapuram Temple", "Karaivetti Bird Sanctuary", "Kallanai View");
        seedAttractionsForDistrict("chengalpattu", "Mahabalipuram Shore Temple", "Krishna's Butter Ball", "Covelong Beach");
        seedAttractionsForDistrict("chennai", "Marina Beach", "Fort St. George", "Government Museum", "Valluvar Kottam", "Guindy National Park");
        seedAttractionsForDistrict("coimbatore", "Adiyogi Statue", "Marudamalai Temple", "Valparai Hills", "Aliyar Dam", "Monkey Falls", "Siruvani Dam");
        seedAttractionsForDistrict("cuddalore", "Pichavaram Mangrove Forest", "Chidambaram Nataraja Temple", "Silver Beach");
        seedAttractionsForDistrict("dharmapuri", "Hogenakkal Falls", "Theerthamalai Temple");
        seedAttractionsForDistrict("dindigul", "Dindigul Fort", "Palani Murugan Temple", "Kodaikanal Lake", "Pillar Rocks", "Bryant Park");
        seedAttractionsForDistrict("kodaikanal", "Kodaikanal Lake", "Pillar Rocks", "Bryant Park", "Silver Cascade Falls");
        seedAttractionsForDistrict("erode", "Bhavanisagar Dam", "Kodiveri Dam", "Sathyamangalam Tiger Reserve", "Bhavani Sangameswarar Temple");
        seedAttractionsForDistrict("kallakurichi", "Kalvarayan Hills", "Gomuki Dam", "Megam Falls");
        seedAttractionsForDistrict("kancheepuram", "Ekambareswarar Temple", "Kailasanathar Temple", "Varadharaja Perumal Temple", "Kanchi Kamakshi Temple");
        seedAttractionsForDistrict("kanyakumari", "Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Kanyakumari Beach", "Padmanabhapuram Palace");
        seedAttractionsForDistrict("karur", "Pasupatheeswarar Temple", "Amaravathi Dam", "Mayanur Barrage");
        seedAttractionsForDistrict("krishnagiri", "Krishnagiri Dam", "Rayakottai Fort", "KRP Dam");
        seedAttractionsForDistrict("madurai", "Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Gandhi Museum", "Alagar Kovil");
        seedAttractionsForDistrict("mayiladuthurai", "Poompuhar Beach", "Tharangambadi Danish Fort");
        seedAttractionsForDistrict("nagapattinam", "Velankanni Basilica", "Nagore Dargah", "Kodiyakkarai Wildlife Sanctuary");
        seedAttractionsForDistrict("namakkal", "Namakkal Fort", "Anjaneyar Temple", "Kolli Hills");
        
        seedAttractionsForDistrict("ooty", "Ooty Lake", "Government Botanical Garden", "Government Rose Garden", "Doddabetta Peak", 
                                   "Avalanche Lake", "Pykara Falls", "Sim's Park", "Dolphin's Nose View Point", "Lamb's Rock", 
                                   "Catherine Falls", "Elk Falls", "Longwood Shola", "Kodanad View Point", "Needle Rock View Point", 
                                   "Mudumalai Tiger Reserve", "Theppakadu Elephant Camp");
        
        seedAttractionsForDistrict("perambalur", "Ranjankudi Fort", "Siruvachur Madhura Kaliamman Temple", "Perambalur Lake", "Government Park", "Pachamalai Hills");
        
        seedAttractionsForDistrict("pudukkottai", "Sittannavasal", "Thirumayam Fort", "Avudaiyar Temple", "Pudukkottai Palace", 
                                   "Government Museum", "Dakshinamurthy Temple", "Thirugokarnam Temple", "Sathyamoorthy Perumal Temple", 
                                   "Kudumiyanmalai Temple", "Viralimalai Murugan Temple", "Peacock Sanctuary", "Avur Church", 
                                   "Aranthangi Fort", "Guru Bhagavan Temple");
        
        seedAttractionsForDistrict("rameshwaram", "Ramanathaswamy Temple", "Agni Theertham", "Dhanushkodi", "Pamban Bridge", 
                                   "Abdul Kalam Memorial", "Ariyaman Beach", "Kothandaramaswamy Temple", "Villoondi Theertham", 
                                   "APJ Abdul Kalam House Museum", "Sea World Aquarium", "Ramalinga Vilasam Palace", 
                                   "Ramanathapuram Fort", "Devipattinam Navapashanam", "Uthirakosamangai Temple", "Gulf of Mannar");
        
        seedAttractionsForDistrict("ramanathapuram", "Ramanathaswamy Temple", "Agni Theertham", "Dhanushkodi", "Pamban Bridge", "Abdul Kalam Memorial");
        seedAttractionsForDistrict("ranipet", "Ratnagiri Murugan Temple", "Arcot Fort", "Jalakandeswarar Temple");
        
        seedAttractionsForDistrict("salem", "Yercaud Lake", "Kiliyur Falls", "1008 Lingam Temple", "Mettur Dam", "Sugavaneswarar Temple", 
                                   "Salem Government Museum", "Kurumbapatti Zoological Park", "Anna Park", "Kottai Mariamman Temple", 
                                   "ISKCON Salem", "Lady's Seat", "Gent's Seat", "Children's Seat", "Pagoda Point", "Bear's Cave", 
                                   "Silk Farm", "Deer Park", "Karadiyur View Point");
        
        seedAttractionsForDistrict("sivagangai", "Chettinad Palace", "Chettinad Heritage Mansions", "Antique Market", "Athangudi Tile Factory", 
                                   "Pillayarpatti Karpaga Vinayagar Temple", "Kundrakudi Murugan Temple", "Gowri Vilasam Palace", "Sevuga Perumal Temple");
        
        seedAttractionsForDistrict("tenkasi", "Courtallam Falls", "Manimuthar Falls", "Gundar Dam", "Kasi Viswanathar Temple", "Tenkasi Big Temple", 
                                   "Main Falls", "Five Falls", "Old Courtallam Falls", "Tiger Falls", "Shenbaga Devi Falls", "Honey Falls", 
                                   "Small Falls", "Mekkarai", "Krishnapuram Temple", "Gadananathi Dam");
        
        seedAttractionsForDistrict("thanjavur", "Brihadeeswarar Temple", "Thanjavur Palace", "Saraswathi Mahal Library", "Thanjavur Maratha Palace", 
                                   "Art Gallery", "Bell Tower", "Siva Ganga Park", "Adi Kumbeswarar Temple", "Sarangapani Temple", 
                                   "Mahamaham Tank", "Airavatesvara Temple (Darasuram)", "Ramaswamy Temple", "Papanasanathar Temple", 
                                   "Manora Fort", "Manora Beach");
        
        seedAttractionsForDistrict("theni", "Meghamalai", "Suruli Falls", "Vaigai Dam", "Top Station", "Kumbakkarai Falls", "Periyakulam Lake", 
                                   "Mango Orchards", "Bodi Hills", "Tea Gardens", "Cardamom Estates", "Suruli Velappar Temple", 
                                   "Cumbum Valley", "High Wavy Mountains", "Vellimalai");
        
        seedAttractionsForDistrict("thoothukudi", "Tiruchendur Murugan Temple", "Our Lady of Snows Basilica", "Manapad Beach");
        
        seedAttractionsForDistrict("tiruchirappalli", "Rockfort Temple", "Ucchi Pillayar Temple", "Teppakulam", "Government Museum", 
                                   "St. Joseph's Church", "Sri Ranganathaswamy Temple", "Amma Mandapam", "Anbil Temple", "Pachamalai Hills", 
                                   "Manapparai Murugan Temple", "Mukkombu (Upper Anaicut)", "Samayapuram Mariamman Temple");
        
        seedAttractionsForDistrict("tirunelveli", "Nellaiappar Temple", "Kanthimathi Amman Temple", "Tirunelveli Government Museum", 
                                   "District Science Centre", "Papanasam Dam", "Agasthiyar Falls", "Manimuthar Dam", "Manimuthar Falls", 
                                   "Karaiyar Dam", "Sorimuthu Ayyanar Temple", "Kalakkad–Mundanthurai Tiger Reserve (KMTR)", 
                                   "Karaiyar Boat House", "Kallidaikurichi Heritage Village", "Vanamamalai Perumal Temple", 
                                   "Koonthankulam Bird Sanctuary", "Uvari Suyambulinga Swamy Temple", "Vijayanarayanam Temple", 
                                   "Sivasailam Temple", "Idinthakarai Church");
        
        seedAttractionsForDistrict("tirupathur", "Yelagiri Nature Park", "Jalagamparai Falls", "Government Herbal Farm", "Punganoor Lake", 
                                   "Swamimalai Trek", "Telescope Observatory", "Adventure Camp", "Butterfly Park", "Nilavoor Lake", 
                                   "Masjid-e-Khizar", "Ambur Fort Remains");
        
        seedAttractionsForDistrict("tiruppur", "Tirumoorthy Dam", "Amaravathi Dam", "Amaravathi Crocodile Farm", "Tiruppur Kumaran Memorial", 
                                   "Tiruppur Corporation Park", "Thirumoorthy Hills", "Panchalinga Falls", "Avinashi Lingeswarar Temple", "Kangeyam Cattle Farms");
        
        seedAttractionsForDistrict("tiruvallur", "Pulicat Lake", "Poondi Reservoir", "Poondi Museum", "Pulicat Bird Sanctuary", 
                                   "Dutch Cemetery", "Pulicat Lighthouse", "Surutapalli Pallikondeswarar Temple", "Nagalapuram Hills");
        
        seedAttractionsForDistrict("tiruvannamalai", "Arunachaleswarar Temple", "Annamalai Hill", "Girivalam Path", "Ramana Ashram", 
                                   "Virupaksha Cave", "Skandashram", "Sathanur Dam", "Sathanur Crocodile Farm", "Javadu Hills", 
                                   "Beemanmadavu Waterfalls", "Parvathamalai", "Arani Silk Weaving Centres", "Vedapureeswarar Temple");
        
        seedAttractionsForDistrict("tiruvarur", "Thyagaraja Temple", "Kamalalayam Tank", "Temple Chariot", "Rajagopalaswamy Temple", 
                                   "Haridra Nadhi Tank", "Muthupet Mangrove Forest");
        
        seedAttractionsForDistrict("vellore", "Vellore Fort", "Golden Temple (Sripuram)", "Jalakandeswarar Temple", "Government Museum", 
                                   "St. John's Church", "VIT Campus", "Kavalur Observatory", "Amirthi Zoological Park", "Amirthi Waterfalls");
        
        seedAttractionsForDistrict("viluppuram", "Gingee Fort", "Kalyana Mahal", "Krishnagiri Fort Hill", "Rajagiri Fort", 
                                   "Senji Fort Museum", "Mailam Murugan Temple", "Marakkanam Beach", "Thiruvamathur Temple", "Auroville");
        
        seedAttractionsForDistrict("virudhunagar", "Srivilliputhur Andal Temple", "Srivilliputhur Grizzled Giant Squirrel Wildlife Sanctuary", 
                                   "Kasi Viswanathar Temple", "Ayyanar Falls", "Sanjeevi Hills", "Arulmigu Mariamman Temple");

        System.out.println("Tamil Nadu complete database seeded successfully: " + districts.size() + " districts.");
    }

    private void seedAttractionsForDistrict(String districtId, String... names) {
        for (String name : names) {
            String category = "Heritage";
            String fee = "Free";
            if (name.toLowerCase().contains("beach")) {
                category = "Beach";
            } else if (name.toLowerCase().contains("temple") || name.toLowerCase().contains("basilica") || name.toLowerCase().contains("dargah") || name.toLowerCase().contains("ashram") || name.toLowerCase().contains("church")) {
                category = "Temple";
                fee = "Free";
            } else if (name.toLowerCase().contains("falls") || name.toLowerCase().contains("waterfalls")) {
                category = "Waterfall";
                fee = "₹10";
            } else if (name.toLowerCase().contains("lake") || name.toLowerCase().contains("hills") || name.toLowerCase().contains("peak") || name.toLowerCase().contains("station") || name.toLowerCase().contains("park") || name.toLowerCase().contains("valley")) {
                category = "Hill Station";
                fee = "₹20";
            } else if (name.toLowerCase().contains("sanctuary") || name.toLowerCase().contains("reserve") || name.toLowerCase().contains("safari") || name.toLowerCase().contains("zoo")) {
                category = "Wildlife";
                fee = "₹50";
            }
            
            Attraction att = Attraction.builder()
                .districtId(districtId)
                .name(name)
                .image(getUnsplashUrlForAttraction(name, category))
                .description("Famous local site: " + name + ", offering rich insights into " + districtId + "'s history, regional culture, and scenic landscapes.")
                .openingTime("06:00 AM")
                .closingTime("06:00 PM")
                .entryFee(fee)
                .rating(4.2 + Math.random() * 0.7)
                .reviewsCount(500 + (int)(Math.random() * 3000))
                .travelTime("20-30 mins from town center")
                .parking(true)
                .familyFriendly(true)
                .wheelchairAccessible(true)
                .thingsToDo("Sightseeing, photography, walking around")
                .nearbyAttractions("Local restaurants, markets")
                .category(category)
                .build();
            attractionRepository.save(att);
        }
    }

    private String getUnsplashUrlForAttraction(String name, String category) {
        switch (category) {
            case "Beach": 
                return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
            case "Temple": 
                return "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80";
            case "Waterfall": 
                return "https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=800&q=80";
            case "Hill Station": 
                return "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80";
            case "Wildlife": 
                return "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80";
            default: // Heritage
                return "https://images.unsplash.com/photo-1581012739827-a777c9bb7784?auto=format&fit=crop&w=800&q=80";
        }
    }

    private void seedHotelsForDistrict(String districtId, String... names) {
        for (String name : names) {
            int price = 1500 + (int)(Math.random() * 6000);
            double rating = 4.1 + Math.random() * 0.8;
            String amenities = "WiFi, AC, Parking, Restaurant";
            if (price > 4500) {
                amenities += ", Pool, Gym, Spa";
            }
            Hotel h = Hotel.builder()
                .districtId(districtId)
                .name(name)
                .image(getUnsplashUrlForHotel(name))
                .pricePerNight(price)
                .rating(Math.round(rating * 10.0) / 10.0)
                .amenities(amenities)
                .description("Bespoke local lodging choice situated in " + districtId + ", featuring convenient access to famous sightseeing spots, local food centers, and regional hubs.")
                .contactNumber("044-" + (1000000 + (int)(Math.random() * 8000000)))
                .mapsUrl("https://maps.google.com/?q=" + name + "+" + districtId)
                .build();
            hotelRepository.save(h);
        }
    }

    private String getUnsplashUrlForHotel(String name) {
        String hn = name.toLowerCase();
        if (hn.contains("taj") || hn.contains("leela") || hn.contains("chola") || hn.contains("grand palace") || hn.contains("seleqtions")) {
            return "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80";
        }
        if (hn.contains("resort") || hn.contains("sterling") || hn.contains("retreat") || hn.contains("villa") || hn.contains("sparsa") || hn.contains("residency towers")) {
            return "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80";
        }
        if (hn.contains("hilton") || hn.contains("radisson") || hn.contains("vivanta") || hn.contains("marriott") || hn.contains("fortune") || hn.contains("regency") || hn.contains("park")) {
            return "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80";
        }
        return "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80";
    }

    private String getUnsplashUrlForDistrict(String id) {
        switch (id) {
            case "chennai": return "/chennai.jpg";
            case "chengalpattu": return "/chengalpattu.jpg";
            case "kancheepuram": return "/kancheepuram.jpg";
            case "tiruvallur": return "/tiruvallur.jpg";
            case "vellore": return "/vellore.jpg";
            case "ranipet": return "/ranipet.jpg";
            case "tirupathur": return "/tirupathur.jpg";
            case "tiruvannamalai": return "/tiruvannamalai.jpg";
            case "villupuram": return "/villupuram.jpg";
            case "kallakurichi": return "/kallakurichi.jpg";
            case "cuddalore": return "/cuddalore.jpg";
            case "ariyalur": return "/ariyalur.jpg";
            case "perambalur": return "/perambalur.jpg";
            case "thanjavur": return "/thanjavur.jpg";
            case "tiruvarur": return "/tiruvarur.jpg";
            case "nagapattinam": return "/nagapattinam.jpg";
            case "mayiladuthurai": return "/mayiladuthurai.jpg";
            case "salem": return "/salem.jpg";
            case "namakkal": return "/namakkal.jpg";
            case "dharmapuri": return "/dharmapuri.jpg";
            case "krishnagiri": return "/krishnagiri.png";
            case "erode": return "/erode.png";
            case "tiruppur": return "/tiruppur.png";
            case "coimbatore": return "/coimbatore.png";
            case "ooty": return "/ooty.png";
            case "karur": return "/karur.png";
            case "tiruchirappalli": return "/tiruchirappalli.png";
            case "pudukkottai": return "/pudukkottai.png";
            case "madurai": return "/madurai.png";
            case "kodaikanal": return "/kodaikanal.png";
            case "dindigul": return "/dindigul.png";
            case "theni": return "/theni.png";
            case "sivagangai": return "/sivagangai.png";
            case "rameshwaram": return "/rameshwaram.png";
            case "ramanathapuram": return "/ramanathapuram.png";
            case "virudhunagar": return "/virudhunagar.png";
            case "tirunelveli": return "/tirunelveli.png";
            case "tenkasi": return "/tenkasi.png";
            case "thoothukudi": return "/thoothukudi.png";
            case "kanyakumari": return "/kanyakumari.png";
            default: return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";
        }
    }

    private District createDistrict(String id, String name, String heroImage, String history, String culture, 
                                     String famousFoods, String festivals, String climate, String bestTime, 
                                     String localLanguage, String emergencyContacts) {
        return District.builder()
                .id(id)
                .name(name)
                .heroImage(getUnsplashUrlForDistrict(id))
                .history(history)
                .culture(culture)
                .famousFoods(famousFoods)
                .festivals(festivals)
                .climate(climate)
                .bestTime(bestTime)
                .localLanguage(localLanguage)
                .emergencyContacts(emergencyContacts)
                .build();
    }

    private Hotel createHotel(String districtId, String name, String image, int pricePerNight, double rating, String amenities) {
        return Hotel.builder()
                .districtId(districtId)
                .name(name)
                .image(image)
                .pricePerNight(pricePerNight)
                .rating(rating)
                .amenities(amenities)
                .description("Comfortable stay option located in the heart of " + districtId + ", close to public transport and famous places.")
                .contactNumber("044-12345678")
                .mapsUrl("https://maps.google.com/?q=" + name + "+" + districtId)
                .build();
    }
}
