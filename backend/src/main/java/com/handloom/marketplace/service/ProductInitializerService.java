package com.handloom.marketplace.service;

import com.handloom.marketplace.model.Category;
import com.handloom.marketplace.model.Product;
import com.handloom.marketplace.repository.CategoryRepository;
import com.handloom.marketplace.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class ProductInitializerService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public void initializeProducts() {
        if (productRepository.count() > 0) {
            return;
        }

        List<Category> categories = new ArrayList<>();
        categories.add(new Category("Sarees", "Elegant handloom sarees"));
        categories.add(new Category("Women's Wear", "Traditional women's handloom apparel"));
        categories.add(new Category("Men's Wear", "Handloom shirts, kurtas and more"));
        categories.add(new Category("Kids' Wear", "Handloom clothing for children"));
        categories.add(new Category("Jewelry", "Handcrafted traditional jewelry"));
        categories.add(new Category("Bollywood Style", "Bollywood inspired handloom designs"));
        categories.add(new Category("New Arrivals", "Latest handloom collections"));
        categories.add(new Category("Wedding Wears", "Exclusive handloom wedding collection"));
        categories.add(new Category("Bollywood Replica", "Inspired by celebrity styles"));
        categories.add(new Category("Ready To Ship", "Products available for immediate shipping"));
        
        categoryRepository.saveAll(categories);

        String[] regions = {"Banaras", "Kanchipuram", "Chanderi", "Pochampally", "Sambalpur", "Paithan", "Maheshwar", "Lucknow"};
        String[] fabrics = {"Silk", "Cotton", "Linen", "Wool", "Tussar Silk", "Khadi"};
        
        Random random = new Random();
        List<Product> products = new ArrayList<>();

        for (int i = 1; i <= 60; i++) {
            String region = regions[random.nextInt(regions.length)];
            String fabric = fabrics[random.nextInt(fabrics.length)];
            Category category = categories.get(random.nextInt(categories.size()));
            
            Product product = new Product();
            product.setName(region + " " + fabric + " " + category.getName().substring(0, category.getName().length() - (category.getName().endsWith("s") ? 1 : 0)) + " " + i);
            product.setDescription("This beautiful " + product.getName() + " is hand-woven by skilled artisans using traditional " + region + " techniques. Made with premium " + fabric + ", it features intricate designs and superior craftsmanship.");
            product.setPrice(BigDecimal.valueOf(1500.0 + random.nextInt(8500)));
            product.setStockQuantity(5 + random.nextInt(45));
            product.setCategory(category);
            product.setImageUrl("https://picsum.photos/seed/handloom" + i + "/400/500");
            product.setVerified(true);
            
            products.add(product);
        }

        productRepository.saveAll(products);
    }
}
