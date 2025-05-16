package com.example.volleyapp.repository;


import com.example.volleyapp.model.equipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EquipeRepository extends JpaRepository<equipe, Long> {

}
