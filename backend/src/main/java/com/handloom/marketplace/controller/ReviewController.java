package com.handloom.marketplace.controller;

import com.handloom.marketplace.model.Review;
import com.handloom.marketplace.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    @Autowired
    ReviewRepository reviewRepository;

    @GetMapping("/product/{productId}")
    public List<Review> getProductReviews(@PathVariable Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    @PostMapping
    @PreAuthorize("hasRole('BUYER')")
    public Review addReview(@RequestBody Review review) {
        return reviewRepository.save(review);
    }
}
