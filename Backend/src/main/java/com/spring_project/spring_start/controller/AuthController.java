package com.spring_project.spring_start.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.spring_project.spring_start.Entity.Users;
import com.spring_project.spring_start.Services.JwtService;
import com.spring_project.spring_start.Services.UserService;
import com.spring_project.spring_start.dto.LoginRequest;

@RestController
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserService userService;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtService jwtService,
                          UserService userService) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userService = userService;
    }

    // Public — anyone can register
    @PostMapping("/register")
    public Users register(@RequestBody LoginRequest req) {
        Users user = new Users();
        user.setPassword(req.getPassword());
        user.setRole(req.getRole());
        user.setUsername(req.getUsername());
        return userService.addUser(user);
    }

    // Public — returns JWT token on success
    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(), loginRequest.getPassword()));

        if (authentication.isAuthenticated()) {
            return jwtService.generateToken(loginRequest.getUsername());
        }
        return "Login failed";
    }
}
