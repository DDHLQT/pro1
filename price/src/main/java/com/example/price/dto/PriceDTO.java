package com.example.price.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PriceDTO {

    private Integer id;
    private Integer productId;
    private String productName;
    private String marketName;
    private BigDecimal price;
    private LocalDate recordDate;
    private LocalDate createdAt;
}
