package com.example.volleyapp.controller;


import com.example.volleyapp.model.Match;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.volleyapp.repository.MatchRepository;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "*")
public class MatchController {

    @Autowired
    private MatchRepository matchRepository;

    // 🔹 Obtenir tous les matchs
    @GetMapping
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }

    // 🔹 Obtenir un match par ID
    @GetMapping("/{id}")
    public Match getMatchById(@PathVariable Long id) {
        return matchRepository.findById(id).orElse(null);
    }

    // 🔹 Ajouter un nouveau match
    @PostMapping
    public Match createMatch(@RequestBody Match match) {
        return matchRepository.save(match);
    }

    // 🔹 Mettre à jour un match
    @PutMapping("/{id}")
    public Match updateMatch(@PathVariable Long id, @RequestBody Match matchDetails) {
        return matchRepository.findById(id).map(match -> {
            match.setEquipeA(matchDetails.getEquipeA());
            match.setEquipeB(matchDetails.getEquipeB());
            match.setDateHeure(matchDetails.getDateHeure());
            match.setLieu(matchDetails.getLieu());
            match.setScoreA(matchDetails.getScoreA());
            match.setScoreB(matchDetails.getScoreB());
            return matchRepository.save(match);
        }).orElse(null);
    }

    // 🔹 Supprimer un match
    @DeleteMapping("/{id}")
    public void deleteMatch(@PathVariable Long id) {
        matchRepository.deleteById(id);
    }
}
