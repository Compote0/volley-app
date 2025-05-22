package com.example.volleyapp.service;

import com.example.volleyapp.model.Match;
import com.example.volleyapp.model.StatutMatch;
import com.example.volleyapp.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MatchServiceImpl implements MatchService {

    @Autowired
    private MatchRepository matchRepository;

    @Override
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }

    @Override
    public Optional<Match> getMatchById(Long id) {
        return matchRepository.findById(id);
    }

    @Override
    public Match createMatch(Match match) {
        if (match.getStatut() == null) {
            match.setStatut(StatutMatch.PLANIFIE);
        }
        return matchRepository.save(match);
    }

    @Override
    public Optional<Match> updateMatch(Long id, Match matchDetails) {
        return matchRepository.findById(id).map(match -> {
            match.setEquipeA(matchDetails.getEquipeA());
            match.setEquipeB(matchDetails.getEquipeB());
            match.setDateHeure(matchDetails.getDateHeure());
            match.setLieu(matchDetails.getLieu());
            match.setScoreA(matchDetails.getScoreA());
            match.setScoreB(matchDetails.getScoreB());
            match.setStatut(matchDetails.getStatut());
            match.setImagePath(matchDetails.getImagePath());
            return matchRepository.save(match);
        });
    }


    @Override
    public void deleteMatch(Long id) {
        matchRepository.deleteById(id);
    }
}
