package com.example.volleyapp.config;


import com.example.volleyapp.model.Utilisateur;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.example.volleyapp.repository.UserRepository;

@Component
public class DataInitializer {

    @Bean
    CommandLineRunner initUsers(UserRepository repo, BCryptPasswordEncoder encoder) {
        return args -> {
            if (repo.findByUsername("admin").isEmpty()) {
                Utilisateur admin = new Utilisateur();
                admin.setUsername("admin");
                admin.setPassword(encoder.encode("admin123"));
                admin.setRole("ADMIN");
                repo.save(admin);
                System.out.println("Utilisateur admin créé : admin / admin123");
            }
        };
    }
}
