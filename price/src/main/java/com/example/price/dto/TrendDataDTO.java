package com.example.price.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TrendDataDTO {
    private String[] dates;
    private Double[] prices;
    private Double minPrice;
    private Double maxPrice;
    private Double avgPrice;
}
