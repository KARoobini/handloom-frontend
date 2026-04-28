package com.handloom.marketplace.controller;

import com.handloom.marketplace.model.Campaign;
import com.handloom.marketplace.repository.CampaignRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/campaigns")
public class CampaignController {
    @Autowired
    CampaignRepository campaignRepository;

    @GetMapping("/active")
    public List<Campaign> getActiveCampaigns() {
        return campaignRepository.findByActiveTrue();
    }

    @PostMapping
    @PreAuthorize("hasRole('MARKETING') or hasRole('ADMIN')")
    public Campaign createCampaign(@RequestBody Campaign campaign) {
        return campaignRepository.save(campaign);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MARKETING') or hasRole('ADMIN')")
    public ResponseEntity<Campaign> updateCampaign(@PathVariable Long id, @RequestBody Campaign campaignDetails) {
        return campaignRepository.findById(id).map(campaign -> {
            campaign.setTitle(campaignDetails.getTitle());
            campaign.setDescription(campaignDetails.getDescription());
            campaign.setImageUrl(campaignDetails.getImageUrl());
            campaign.setStartDate(campaignDetails.getStartDate());
            campaign.setEndDate(campaignDetails.getEndDate());
            campaign.setActive(campaignDetails.isActive());
            return ResponseEntity.ok(campaignRepository.save(campaign));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('MARKETING') or hasRole('ADMIN')")
    public ResponseEntity<?> deleteCampaign(@PathVariable Long id) {
        return campaignRepository.findById(id).map(campaign -> {
            campaignRepository.delete(campaign);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
