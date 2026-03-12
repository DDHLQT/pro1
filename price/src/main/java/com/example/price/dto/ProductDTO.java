package com.example.price.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {

    private Integer id;
    private Integer productId;
    private String name;
    private LocalDate createdAt;
}
