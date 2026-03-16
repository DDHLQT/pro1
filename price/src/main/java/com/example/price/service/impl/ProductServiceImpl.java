package com.example.price.service.impl;

import com.example.price.dto.ProductDTO;
import com.example.price.entity.Product;
import com.example.price.repository.ProductRepository;
import com.example.price.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final EntityMapper entityMapper;

    @Override
    @CacheEvict(value = "products", allEntries = true)
    public ProductDTO createProduct(ProductDTO productDTO) {
        Product product = entityMapper.toProductEntity(productDTO);
        Product savedProduct = productRepository.save(product);
        return entityMapper.toProductDTO(savedProduct);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'id:' + #id")
    public Optional<ProductDTO> getProductById(Integer id) {
        return productRepository.findById(id)
                .map(entityMapper::toProductDTO);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'productId:' + #productId")
    public Optional<ProductDTO> getProductByProductId(Integer productId) {
        return productRepository.findByProductId(productId)
                .map(entityMapper::toProductDTO);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'all'")
    public List<ProductDTO> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return entityMapper.toProductDTOList(products);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'name:' + #name")
    public List<ProductDTO> getProductsByName(String name) {
        List<Product> products = productRepository.findByName(name);
        return entityMapper.toProductDTOList(products);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'nameContains:' + #name")
    public List<ProductDTO> getProductsByNameContaining(String name) {
        List<Product> products = productRepository.findByNameContaining(name);
        return entityMapper.toProductDTOList(products);
    }

    @Override
    @CacheEvict(value = "products", allEntries = true)
    public ProductDTO updateProduct(Integer id, ProductDTO productDTO) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        existingProduct.setProductId(productDTO.getProductId());
        existingProduct.setName(productDTO.getName());
        Product updatedProduct = productRepository.save(existingProduct);
        return entityMapper.toProductDTO(updatedProduct);
    }

    @Override
    @CacheEvict(value = "products", allEntries = true)
    public boolean deleteProduct(Integer id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "'exists:' + #productId")
    public boolean existsByProductId(Integer productId) {
        return productRepository.existsByProductId(productId);
    }
}
