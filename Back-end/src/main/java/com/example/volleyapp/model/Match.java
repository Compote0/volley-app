package com.example.volleyapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Match {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String equipeA;
    private String equipeB;
    private LocalDateTime dateHeure;
    private String lieu;
    private int scoreA;
    private int scoreB;

    // Getters et Setters (ou utilise @Data de Lombok)
    public Long getId() { return id; }

    public String getEquipeA() { return equipeA; }
    public void setEquipeA(String equipeA) { this.equipeA = equipeA; }

    public String getEquipeB() { return equipeB; }
    public void setEquipeB(String equipeB) { this.equipeB = equipeB; }

    public LocalDateTime getDateHeure() { return dateHeure; }
    public void setDateHeure(LocalDateTime dateHeure) { this.dateHeure = dateHeure; }

    public String getLieu() { return lieu; }
    public void setLieu(String lieu) { this.lieu = lieu; }

    public int getScoreA() { return scoreA; }
    public void setScoreA(int scoreA) { this.scoreA = scoreA; }

    public int getScoreB() { return scoreB; }
    public void setScoreB(int scoreB) { this.scoreB = scoreB; }
}
