package com.spring_project.spring_start.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.spring_project.spring_start.Entity.Users;
import com.spring_project.spring_start.Services.UserService;

@RequestMapping("/users")
@RestController
public class UserController {

    UserService userService;

    UserController(UserService userService) {
        this.userService = userService;
    }

    // @PreAuthorize("hasRole('USER')")      
    @GetMapping
    public List<Users> getUsers() {
        return userService.getAllUsers();
    }

    // @PreAuthorize("hasRole('USER')")
    @GetMapping("/{id}")
    public Users getUsersById(@PathVariable int id) {
        return userService.getUsersById(id);
    }

    @PreAuthorize("hasRole('ADMIN')")      
    @PutMapping("/{id}")
    public Users updateUser(@RequestBody Users user, @PathVariable int id) {
        return userService.updateUser(id, user);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public Users deleteUser(@PathVariable int id) {
        return userService.deleteUser(id);
    }


    @PreAuthorize("hasRole('USER')")      
    @GetMapping("/pagination")
    public List<Users> getUsersByPage(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "2") int size,
        @RequestParam(defaultValue = "id") String sortBy
    ) {
        return userService.getUserByPage(page, size, sortBy).getContent();
    }
}
