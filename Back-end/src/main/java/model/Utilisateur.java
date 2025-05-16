package model;

import jakarta.persistence.*;

@Entity
public class Utilisateur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String prenom;

    private String email;

    private String role;

    @ManyToOne
    @JoinColumn(name = "equipe_id")
    private equipe equipe;

}
