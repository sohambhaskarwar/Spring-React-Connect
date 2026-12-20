package com.spring_project.spring_start.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spring_project.spring_start.Entity.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {

    Users findByUsername(String username);

}
