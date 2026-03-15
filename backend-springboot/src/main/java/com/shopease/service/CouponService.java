package com.shopease.service;

import com.shopease.model.Coupon;
import com.shopease.repository.CouponRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository couponRepository;

    public List<Coupon> getAllCoupons() {
        return couponRepository.findAll();
    }

    public Optional<Coupon> findByCode(String code) {
        return couponRepository.findByCode(code);
    }

    public Coupon createCoupon(Coupon coupon) {
        return couponRepository.save(coupon);
    }

    public boolean validateCoupon(String code, Double orderAmount) {
        return couponRepository.findByCode(code)
                .map(coupon -> {
                    boolean notExpired = coupon.getExpiryDate() == null || coupon.getExpiryDate().isAfter(LocalDate.now());
                    boolean minAmountMet = coupon.getMinOrderAmount() == null || orderAmount >= coupon.getMinOrderAmount();
                    return notExpired && minAmountMet;
                })
                .orElse(false);
    }
}
