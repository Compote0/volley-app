package com.example.volleyapp.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Equipe {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String categorie;

    private String ville;

    @OneToMany(mappedBy = "equipe", cascade = CascadeType.ALL)
    private List<Utilisateur> joueurs;

}
