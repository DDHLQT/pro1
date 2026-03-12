package com.example.price.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MarketPriceDTO {
    private Long id;
    private String time;
    private String product;
    private String origin;
    private Double price;
    private String unit;
    private String trend; // rise, fall, keep
    private String trendValue;
    private Long productId;
}
