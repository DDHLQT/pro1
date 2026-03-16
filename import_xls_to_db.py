#!/usr/bin/env python3
"""
将8.1-8.31目录下的xls文件数据导入到PostgreSQL数据库
"""

import os
import glob
import psycopg2
from psycopg2.extras import execute_values
import pandas as pd
from datetime import datetime, date
import re

# 数据库配置
DB_CONFIG = {
    'host': 'localhost',
    'port': 5432,
    'database': 'price',
    'user': 'postgres',
    'password': '13698580542dlt'
}

# 市场名称映射（Excel列名 -> 数据库市场名）
MARKET_COLUMNS = {
    '岳各庄': '岳各庄',
    '新发地': '新发地',
    '大洋路市场': '大洋路市场',
    '东郊市场': '东郊市场',
    '水屯': '水屯'
}

def parse_date_from_filename(filename):
    """从文件名解析日期，如 8.1.xls -> 2025-08-01"""
    basename = os.path.basename(filename)
    match = re.match(r'(\d+)\.(\d+)\.xls', basename)
    if match:
        month = int(match.group(1))
        day = int(match.group(2))
        return date(2025, month, day)
    return None

def connect_db():
    """连接数据库"""
    return psycopg2.connect(**DB_CONFIG)

def ensure_product_exists(cur, product_id, product_name):
    """确保产品存在，不存在则创建"""
    cur.execute(
        "SELECT id FROM products WHERE product_id = %s",
        (product_id,)
    )
    result = cur.fetchone()
    if result:
        return result[0]
    
    # 创建新产品
    cur.execute(
        "INSERT INTO products (product_id, product_name, created_at) VALUES (%s, %s, %s) RETURNING id",
        (product_id, product_name, date.today())
    )
    return cur.fetchone()[0]

def clear_existing_data(cur, record_date):
    """清除指定日期的已有数据"""
    cur.execute(
        "DELETE FROM price_records WHERE date = %s",
        (record_date,)
    )

def import_xls_file(filepath, conn):
    """导入单个xls文件"""
    filename = os.path.basename(filepath)
    record_date = parse_date_from_filename(filepath)
    
    if not record_date:
        print(f"  跳过 {filename}：无法解析日期")
        return 0
    
    print(f"  处理 {filename} -> {record_date}")
    
    # 读取Excel文件
    df = pd.read_excel(filepath, header=None)
    
    # 找到标题行（包含"编号"的行）
    header_row = None
    for idx, row in df.iterrows():
        if '编号' in str(row.values):
            header_row = idx
            break
    
    if header_row is None:
        print(f"  跳过 {filename}：未找到标题行")
        return 0
    
    # 设置正确的列名
    df.columns = df.iloc[header_row].tolist()
    df = df.iloc[header_row + 1:].reset_index(drop=True)
    
    # 过滤有效数据行（必须有产品ID和产品名称）
    df = df[df['产品ID'].notna() & df['产品名称'].notna()].copy()
    
    cur = conn.cursor()
    count = 0
    
    # 清除该日期的已有数据
    clear_existing_data(cur, record_date)
    
    for _, row in df.iterrows():
        try:
            product_id = int(row['产品ID'])
            product_name = str(row['产品名称']).strip()
            
            if not product_name or product_name == 'nan':
                continue
            
            # 确保产品存在
            ensure_product_exists(cur, product_id, product_name)
            
            # 插入各市场价格
            for col_name, market_name in MARKET_COLUMNS.items():
                if col_name in row:
                    price_val = row[col_name]
                    if pd.notna(price_val):
                        try:
                            price = float(price_val)
                            cur.execute(
                                """INSERT INTO price_records 
                                   (product_id, market_name, price, date, created_at) 
                                   VALUES (%s, %s, %s, %s, %s)""",
                                (product_id, market_name, price, record_date, date.today())
                            )
                            count += 1
                        except (ValueError, TypeError):
                            pass
        except Exception as e:
            print(f"    警告: 行处理失败 - {e}")
            continue
    
    conn.commit()
    return count

def main():
    xls_dir = '/home/dhq/pro1/8.1-8.31'
    xls_files = sorted(glob.glob(os.path.join(xls_dir, '*.xls')))
    
    print(f"找到 {len(xls_files)} 个xls文件")
    
    conn = connect_db()
    total_count = 0
    
    try:
        for filepath in xls_files:
            count = import_xls_file(filepath, conn)
            total_count += count
            print(f"    导入 {count} 条价格记录")
        
        print(f"\n完成！共导入 {total_count} 条价格记录")
        
        # 统计结果
        cur = conn.cursor()
        cur.execute("SELECT COUNT(*) FROM products")
        product_count = cur.fetchone()[0]
        cur.execute("SELECT COUNT(*) FROM price_records")
        price_count = cur.fetchone()[0]
        cur.execute("SELECT COUNT(DISTINCT date) FROM price_records")
        date_count = cur.fetchone()[0]
        
        print(f"\n数据库统计:")
        print(f"  产品数: {product_count}")
        print(f"  价格记录数: {price_count}")
        print(f"  日期数: {date_count}")
        
    finally:
        conn.close()

if __name__ == '__main__':
    main()
