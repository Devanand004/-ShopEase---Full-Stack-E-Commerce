package com.shopease.controller;

import com.shopease.model.Coupon;
import com.shopease.service.CouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/coupons")
@RequiredArgsConstructor
public class CouponController {

    private final CouponService couponService;

    @GetMapping
    public ResponseEntity<List<Coupon>> getCoupons() {
        return ResponseEntity.ok(couponService.getAllCoupons());
    }

    @PostMapping
    public ResponseEntity<Coupon> createCoupon(@RequestBody Coupon coupon) {
        return ResponseEntity.ok(couponService.createCoupon(coupon));
    }

    @PostMapping("/apply")
    public ResponseEntity<?> applyCoupon(@RequestBody Map<String, Object> request) {
        String code = request.get("code").toString();
        Double amount = Double.valueOf(request.get("amount").toString());
        if (couponService.validateCoupon(code, amount)) {
            return ResponseEntity.ok(couponService.findByCode(code).get());
        }
        return ResponseEntity.badRequest().body("Invalid or expired coupon");
    }
}
