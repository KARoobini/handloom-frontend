package com.handloom.marketplace.repository;

import com.handloom.marketplace.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryName(String categoryName);
    List<Product> findByArtisanId(Long artisanId);
    List<Product> findByNameContainingIgnoreCase(String name);
}
