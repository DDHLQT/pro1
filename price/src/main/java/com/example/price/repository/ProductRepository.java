package com.example.price.repository;

import com.example.price.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 产品数据访问接口
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    /**
     * 根据产品ID查询
     */
    Optional<Product> findByProductId(Integer productId);

    /**
     * 根据产品名称查询
     */
    List<Product> findByName(String name);

    /**
     * 根据产品名称模糊查询
     */
    List<Product> findByNameContaining(String name);

    /**
     * 检查产品ID是否存在
     */
    boolean existsByProductId(Integer productId);
}
