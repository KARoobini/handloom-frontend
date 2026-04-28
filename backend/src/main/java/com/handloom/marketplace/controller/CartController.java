package com.handloom.marketplace.controller;

import com.handloom.marketplace.model.Cart;
import com.handloom.marketplace.repository.CartRepository;
import com.handloom.marketplace.repository.ProductRepository;
import com.handloom.marketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired
    CartRepository cartRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ProductRepository productRepository;

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('BUYER')")
    public List<Cart> getUserCart(@PathVariable Long userId) {
        return cartRepository.findByUserId(userId);
    }

    @PostMapping
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<?> addToCart(@RequestBody Cart cart) {
        return cartRepository.findByUserIdAndProductId(cart.getUser().getId(), cart.getProduct().getId())
                .map(existingCart -> {
                    existingCart.setQuantity(existingCart.getQuantity() + cart.getQuantity());
                    return ResponseEntity.ok(cartRepository.save(existingCart));
                })
                .orElseGet(() -> ResponseEntity.ok(cartRepository.save(cart)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<?> removeFromCart(@PathVariable Long id) {
        cartRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/user/{userId}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<?> clearCart(@PathVariable Long userId) {
        cartRepository.deleteByUserId(userId);
        return ResponseEntity.ok().build();
    }
}
