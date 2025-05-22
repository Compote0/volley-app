package com.example.volleyapp.controller;

import com.example.volleyapp.model.Match;
import com.example.volleyapp.model.StatutMatch;
import com.example.volleyapp.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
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

    @PostMapping
    public Match createMatch(@RequestBody Match match) {
        return matchService.createMatch(match);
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

    // add image
    @PostMapping(value = "/upload", consumes = {"multipart/form-data"})
    public ResponseEntity<Match> createMatchWithImage(
            @RequestPart("match") Match match,
            @RequestPart("image") MultipartFile imageFile) {

        try {
            String fileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();

            // folder
            String uploadDir = "uploads/images/";
            File uploadPath = new File(uploadDir);
            if (!uploadPath.exists()) uploadPath.mkdirs();

            // save file
            File dest = new File(uploadDir + fileName);
            imageFile.transferTo(dest);

            // update imagePath
            match.setImagePath("/" + uploadDir + fileName);

            Match savedMatch = matchService.createMatch(match);
            return ResponseEntity.ok(savedMatch);

        } catch (IOException e) {
            return ResponseEntity.status(500).build();
        }
    }

    @GetMapping("/statuts")
    public StatutMatch[] getAllStatuts() {
        return StatutMatch.values();
    }
}
