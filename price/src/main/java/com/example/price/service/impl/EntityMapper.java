package com.example.price.service.impl;

import com.example.price.dto.PriceDTO;
import com.example.price.dto.ProductDTO;
import com.example.price.entity.Price;
import com.example.price.entity.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EntityMapper {

    public ProductDTO toProductDTO(Product product) {
        if (product == null) {
            return null;
        }
        return ProductDTO.builder()
                .id(product.getId())
                .productId(product.getProductId())
                .name(product.getName())
                .createdAt(product.getCreatedAt())
                .build();
    }

    public List<ProductDTO> toProductDTOList(List<Product> products) {
        if (products == null) {
            return Collections.emptyList();
        }
        return products.stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    public Product toProductEntity(ProductDTO productDTO) {
        if (productDTO == null) {
            return null;
        }
        return Product.builder()
                .id(productDTO.getId())
                .productId(productDTO.getProductId())
                .name(productDTO.getName())
                .createdAt(productDTO.getCreatedAt())
                .build();
    }

    public PriceDTO toPriceDTO(Price price) {
        if (price == null) {
            return null;
        }
        return PriceDTO.builder()
                .id(price.getId())
                .productId(price.getProduct() != null ? price.getProduct().getProductId() : null)
                .productName(price.getProduct() != null ? price.getProduct().getName() : null)
                .marketName(price.getMarketName())
                .price(price.getPrice())
                .recordDate(price.getRecordDate())
                .createdAt(price.getCreatedAt())
                .build();
    }

    public List<PriceDTO> toPriceDTOList(List<Price> prices) {
        if (prices == null) {
            return Collections.emptyList();
        }
        return prices.stream()
                .map(this::toPriceDTO)
                .collect(Collectors.toList());
    }

    public Price toPriceEntity(PriceDTO priceDTO, Product product) {
        if (priceDTO == null) {
            return null;
        }
        return Price.builder()
                .id(priceDTO.getId())
                .product(product)
                .marketName(priceDTO.getMarketName())
                .price(priceDTO.getPrice())
                .recordDate(priceDTO.getRecordDate())
                .createdAt(priceDTO.getCreatedAt())
                .build();
    }
}
