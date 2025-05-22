package com.example.volleyapp.controller;

import com.example.volleyapp.model.Match;
import com.example.volleyapp.model.StatutMatch;
import com.example.volleyapp.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
public class MatchController {

    @Autowired
    private MatchService matchService;

    @GetMapping
    public List<Match> getAllMatches() {
        return matchService.getAllMatches();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Match> getMatchById(@PathVariable Long id) {
        return matchService.getMatchById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Match> createMatch(
            @RequestParam("equipeA") String equipeA,
            @RequestParam("equipeB") String equipeB,
            @RequestParam("dateHeure") String dateHeure,
            @RequestParam("lieu") String lieu,
            @RequestParam("scoreA") int scoreA,
            @RequestParam("scoreB") int scoreB,
            @RequestParam("statut") String statut,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        Match match = matchService.createMatch(equipeA, equipeB, dateHeure, lieu, scoreA, scoreB, statut, image);
        return ResponseEntity.ok(match);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Match> updateMatch(@PathVariable Long id, @RequestBody Match matchDetails) {
        return matchService.updateMatch(id, matchDetails)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMatch(@PathVariable Long id) {
        matchService.deleteMatch(id);
        return ResponseEntity.noContent().build();
    }

    // get most recent matches first
    @GetMapping("/recents")
    public List<Match> getRecentMatches() {
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusDays(7);
        return matchService.getAllMatches().stream()
                .filter(m -> m.getDateHeure().isAfter(oneWeekAgo))
                .sorted((m1, m2) -> m2.getDateHeure().compareTo(m1.getDateHeure()))
                .toList();
    }




    @GetMapping("/statuts")
    public StatutMatch[] getAllStatuts() {
        return StatutMatch.values();
    }
}
