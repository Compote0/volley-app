package com.example.volleyapp.service;

import com.example.volleyapp.model.Match;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

public interface MatchService {
    List<Match> getAllMatches();
    List<Match> getRecentMatches();
    Optional<Match> getMatchById(Long id);
    Match createMatch(
            String equipeA,
            String equipeB,
            String dateHeure,
            String lieu,
            int scoreA,
            int scoreB,
            String statut,
            MultipartFile image
    );
    Optional<Match> updateMatch(Long id, Match matchDetails);
    void deleteMatch(Long id);
}
