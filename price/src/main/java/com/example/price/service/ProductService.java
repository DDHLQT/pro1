package com.example.price.service;

import com.example.price.dto.ProductDTO;
import java.util.List;
import java.util.Optional;

public interface ProductService {

    ProductDTO createProduct(ProductDTO productDTO);

    Optional<ProductDTO> getProductById(Integer id);

    Optional<ProductDTO> getProductByProductId(Integer productId);

    List<ProductDTO> getAllProducts();

    List<ProductDTO> getProductsByName(String name);

    List<ProductDTO> getProductsByNameContaining(String name);

    ProductDTO updateProduct(Integer id, ProductDTO productDTO);

    boolean deleteProduct(Integer id);

    boolean existsByProductId(Integer productId);
}
