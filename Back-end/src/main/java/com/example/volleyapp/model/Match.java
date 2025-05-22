package com.example.volleyapp.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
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

    private String imagePath;

    @Enumerated(EnumType.STRING)
    private StatutMatch statut;

}
