package com.example.volleyapp.config;

import com.example.volleyapp.model.Utilisateur;
import com.example.volleyapp.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer {

    @Bean
    CommandLineRunner initUsers(UserRepository repo, PasswordEncoder encoder) {
        return args -> {
            if (repo.findByUsername("admin").isEmpty()) {
                Utilisateur admin = new Utilisateur();
                admin.setUsername("admin");
                admin.setPassword(encoder.encode("admin"));
                admin.setRole("ADMIN");
                repo.save(admin);
                System.out.println("Utilisateur admin créé : admin / admin");
            }

            if (repo.findByUsername("user").isEmpty()) {
                Utilisateur user = new Utilisateur();
                user.setUsername("user");
                user.setPassword(encoder.encode("user"));
                user.setRole("USER");
                repo.save(user);
                System.out.println("Utilisateur USER créé : user / user");
            }

            if (repo.findByUsername("apiuser").isEmpty()) {
                Utilisateur apiUser = new Utilisateur();
                apiUser.setUsername("apiuser");
                apiUser.setPassword(encoder.encode("secret"));
                apiUser.setRole("API");
                repo.save(apiUser);
                System.out.println("Utilisateur API créé : apiuser / secret");
            }
        };
    }
}
