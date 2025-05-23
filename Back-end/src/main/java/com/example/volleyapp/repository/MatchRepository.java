package com.example.volleyapp.repository;



import com.example.volleyapp.model.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    List<Match> findByDateHeureAfterOrderByDateHeureDesc(LocalDateTime dateHeure);

}
