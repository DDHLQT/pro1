package com.example.price.entity;

import javax.persistence.*;
import lombok.*;
import java.io.Serializable;
import java.time.LocalDate;

/**
 * 产品表 - 存储产品基本信息
 */
@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product implements Serializable {
    private static final long serialVersionUID = 1L;

    /**
     * 主键ID
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    /**
     * 产品ID
     */
    @Column(name = "product_id", nullable = false)
    private Integer productId;

    /**
     * 产品名称
     */
    @Column(name = "product_name", nullable = false)
    private String name;

    /**
     * 创建日期
     */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDate createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDate.now();
    }
}
