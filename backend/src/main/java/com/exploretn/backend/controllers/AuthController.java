package com.exploretn.backend.controllers;

import com.exploretn.backend.config.JwtUtils;
import com.exploretn.backend.dto.JwtResponse;
import com.exploretn.backend.dto.LoginRequest;
import com.exploretn.backend.dto.MessageResponse;
import com.exploretn.backend.dto.SignupRequest;
import com.exploretn.backend.models.Role;
import com.exploretn.backend.models.User;
import com.exploretn.backend.repositories.UserRepository;
import com.exploretn.backend.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Map<String, String> otpCache = new java.util.concurrent.ConcurrentHashMap<>();

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateToken(loginRequest.getUsername());

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(item -> item.getAuthority().replace("ROLE_", ""))
                .orElse("USER");

        User user = userRepository.findById(userDetails.getId()).orElse(null);
        String avatar = user != null ? user.getAvatar() : null;

        return ResponseEntity.ok(new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                role,
                avatar));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Username is already taken!"));
        }

        if (signUpRequest.getEmail() != null && userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        User user = User.builder()
                .username(signUpRequest.getUsername())
                .email(signUpRequest.getEmail() != null ? signUpRequest.getEmail() : signUpRequest.getUsername() + "@exploretn.com")
                .password(encoder.encode(signUpRequest.getPassword()))
                .role(Role.USER) // Default role
                .avatar(signUpRequest.getAvatar() != null ? signUpRequest.getAvatar() : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
                .build();

        userRepository.save(user);

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/google")
    public ResponseEntity<?> googleLogin(@RequestBody Map<String, String> googleData) {
        String email = googleData.get("email");
        String name = googleData.get("name");
        String picture = googleData.get("picture");

        if (email == null) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Google Email is empty"));
        }

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            // Register new user automatically
            String username = name.replaceAll("\\s+", "").toLowerCase() + (int)(Math.random() * 1000);
            user = User.builder()
                    .username(username)
                    .email(email)
                    .password(encoder.encode("google-oauth-oauth-secret-" + Math.random())) // Random secret pass
                    .role(Role.USER)
                    .avatar(picture != null ? picture : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
                    .build();
            userRepository.save(user);
        }

        String token = jwtUtils.generateToken(user.getUsername());
        return ResponseEntity.ok(new JwtResponse(token,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name(),
                user.getAvatar()));
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestHeader(value = "Authorization", required = false) String tokenHeader,
            @RequestBody Map<String, String> request) {
        
        if (tokenHeader == null || !tokenHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(new MessageResponse("Error: Unauthorized. Missing token."));
        }
        
        String token = tokenHeader.substring(7);
        if (!jwtUtils.validateToken(token)) {
            return ResponseEntity.status(401).body(new MessageResponse("Error: Invalid or expired token."));
        }
        
        String username = jwtUtils.getUsernameFromToken(token);
        User user = userRepository.findByUsername(username).orElse(null);
        if (user == null) {
            return ResponseEntity.status(404).body(new MessageResponse("Error: User not found."));
        }
        
        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");
        
        if (currentPassword == null || newPassword == null || currentPassword.isEmpty() || newPassword.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Passwords cannot be empty."));
        }
        
        if (!encoder.matches(currentPassword, user.getPassword())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Incorrect current password."));
        }
        
        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);
        
        return ResponseEntity.ok(new MessageResponse("Password updated successfully!"));
    }

    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is required."));
        }
        
        // Generate a 6-digit random verification code
        String otp = String.valueOf(100000 + new java.util.Random().nextInt(900000));
        otpCache.put(email.toLowerCase(), otp);
        
        System.out.println("====================================================");
        System.out.println("[EMAIL SERVICE] Generated OTP code for " + email + ": " + otp);
        System.out.println("====================================================");
        
        return ResponseEntity.ok(new MessageResponse("OTP code sent successfully to " + email));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String otp = request.get("otp");
        
        if (email == null || otp == null || email.trim().isEmpty() || otp.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email and OTP code are required."));
        }
        
        String cachedOtp = otpCache.get(email.toLowerCase());
        if (cachedOtp == null || !cachedOtp.equals(otp)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid or expired OTP code."));
        }
        
        // Clear cached verification code
        otpCache.remove(email.toLowerCase());
        
        // Look up or auto-register user on first passwordless login
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            String username = email.split("@")[0] + "_" + (int)(Math.random() * 1000);
            user = User.builder()
                    .username(username)
                    .email(email)
                    .password(encoder.encode("passwordless-secret-auth-" + Math.random()))
                    .role(Role.USER)
                    .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
                    .build();
            userRepository.save(user);
        }
        
        String token = jwtUtils.generateToken(user.getUsername());
        return ResponseEntity.ok(new JwtResponse(token,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name(),
                user.getAvatar()));
    }

    @PostMapping("/register-verify")
    public ResponseEntity<?> registerVerify(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String email = request.get("email");
        String password = request.get("password");
        String otp = request.get("otp");

        if (username == null || email == null || password == null || otp == null ||
            username.trim().isEmpty() || email.trim().isEmpty() || password.trim().isEmpty() || otp.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: All fields and OTP code are required."));
        }

        String cachedOtp = otpCache.get(email.toLowerCase());
        if (cachedOtp == null || !cachedOtp.equals(otp)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid or expired OTP code."));
        }

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        // Clear OTP cache
        otpCache.remove(email.toLowerCase());

        // Create and save new user's account
        User user = User.builder()
                .username(username)
                .email(email)
                .password(encoder.encode(password))
                .role(Role.USER)
                .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
                .build();

        userRepository.save(user);

        String token = jwtUtils.generateToken(user.getUsername());
        return ResponseEntity.ok(new JwtResponse(token,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name(),
                user.getAvatar()));
    }
}
