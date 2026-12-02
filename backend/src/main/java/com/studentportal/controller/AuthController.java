package com.studentportal.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Value("${app.auth.username:admin}")
    private String validUsername;

    @Value("${app.auth.password:admin123}")
    private String validPassword;

    public record LoginRequest(String username, String password) {}

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
        String user = request.username() == null ? "" : request.username().trim();
        String pass = request.password() == null ? "" : request.password();

        if (validUsername.equals(user) && validPassword.equals(pass)) {
            return ResponseEntity.ok(Map.of(
                    "authenticated", true,
                    "username", validUsername,
                    "role", "Admin"
            ));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                "authenticated", false,
                "message", "Invalid username or password. Please try again."
        ));
    }
}
