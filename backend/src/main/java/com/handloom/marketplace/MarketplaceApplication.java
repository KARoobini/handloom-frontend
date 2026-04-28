package com.handloom.marketplace;

import com.handloom.marketplace.model.ERole;
import com.handloom.marketplace.model.Role;
import com.handloom.marketplace.repository.RoleRepository;
import com.handloom.marketplace.service.ProductInitializerService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MarketplaceApplication {
	public static void main(String[] args) {
		SpringApplication.run(MarketplaceApplication.class, args);
	}

	@Bean
	CommandLineRunner init(RoleRepository roleRepository, ProductInitializerService productInitializerService) {
		return args -> {
			if (roleRepository.findByName(ERole.ROLE_BUYER).isEmpty()) {
				roleRepository.save(new Role(ERole.ROLE_BUYER));
			}
			if (roleRepository.findByName(ERole.ROLE_ARTISAN).isEmpty()) {
				roleRepository.save(new Role(ERole.ROLE_ARTISAN));
			}
			if (roleRepository.findByName(ERole.ROLE_ADMIN).isEmpty()) {
				roleRepository.save(new Role(ERole.ROLE_ADMIN));
			}
			if (roleRepository.findByName(ERole.ROLE_MARKETING).isEmpty()) {
				roleRepository.save(new Role(ERole.ROLE_MARKETING));
			}

			productInitializerService.initializeProducts();
		};
	}
}
