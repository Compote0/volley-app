package com.example.volleyapp.service;

import com.example.volleyapp.model.Match;
import java.util.List;
import java.util.Optional;

public interface MatchService {
    List<Match> getAllMatches();
    Optional<Match> getMatchById(Long id);
    Match createMatch(Match match);
    Optional<Match> updateMatch(Long id, Match matchDetails);
    void deleteMatch(Long id);
}
