package com.example.volleyapp.service;

import com.example.volleyapp.model.Match;
import com.example.volleyapp.model.StatutMatch;
import com.example.volleyapp.repository.MatchRepository;
import com.example.volleyapp.websocket.MatchWebSocketHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class MatchServiceImpl implements MatchService {

    @Autowired
    private MatchRepository matchRepository;

    @Autowired
    private MatchWebSocketHandler webSocketHandler;

    @Override
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }

    @Override
    public Optional<Match> getMatchById(Long id) {
        return matchRepository.findById(id);
    }

    @Override
    public Match createMatch(
            String equipeA,
            String equipeB,
            String dateHeure,
            String lieu,
            int scoreA,
            int scoreB,
            String statut,
            MultipartFile image
    ) {
        Match match = new Match();
        match.setEquipeA(equipeA);
        match.setEquipeB(equipeB);
        match.setLieu(lieu);
        match.setScoreA(scoreA);
        match.setScoreB(scoreB);
        match.setDateHeure(LocalDateTime.parse(dateHeure));

        try {
            match.setStatut(StatutMatch.valueOf(statut));
        } catch (IllegalArgumentException e) {
            match.setStatut(StatutMatch.PLANIFIE);
        }

        if (image != null && !image.isEmpty()) {
            try {
                String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
                String uploadDir = "uploads/images/";
                File uploadPath = new File(uploadDir);
                if (!uploadPath.exists()) uploadPath.mkdirs();

                File dest = new File(uploadDir + fileName);
                image.transferTo(dest);

                match.setImagePath("/" + uploadDir + fileName);
            } catch (IOException e) {
                throw new RuntimeException("Erreur lors de l'enregistrement de l'image", e);
            }
        }

        Match savedMatch = matchRepository.save(match);

        webSocketHandler.broadcast("match_created", savedMatch);

        return savedMatch;
    }

    public List<Match> getRecentMatches() {
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusDays(7);
        return matchRepository.findByDateHeureAfterOrderByDateHeureDesc(oneWeekAgo);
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

            Match updated = matchRepository.save(match);

            webSocketHandler.broadcast("match_updated", updated);

            return updated;
        });
    }

    @Override
    public void deleteMatch(Long id) {
        matchRepository.findById(id).ifPresent(match -> {
            matchRepository.deleteById(id);

            webSocketHandler.broadcast("match_deleted", match);
        });
    }
}
