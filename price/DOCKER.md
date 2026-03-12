# Docker 部署指南

本文档介绍如何使用 Docker 和 Docker Compose 部署农产品价格行情系统。

## 目录结构

```
price/
├── Dockerfile                    # 应用镜像构建文件
├── docker-compose.yml           # 生产环境编排
├── docker-compose.dev.yml       # 开发环境编排
├── .dockerignore               # Docker 构建忽略文件
└── src/
    └── main/
        ├── java/              # 后端代码
        └── resources/
            └── static/       # 前端静态资源
```

## 前置要求

- Docker 20.10+
- Docker Compose 2.0+

检查安装：
```bash
docker --version
docker-compose --version
```

## 快速开始

### 1. 构建并启动所有服务

```bash
# 进入项目目录
cd price

# 构建并启动（生产环境）
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f app
```

### 2. 访问应用

- **前端页面**: http://localhost:8080/index.html
- **后端API**: http://localhost:8080/api
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

### 3. 停止服务

```bash
# 停止所有服务
docker-compose down

# 停止并删除数据卷
docker-compose down -v
```

## 开发模式

使用开发环境配置，支持热重载和挂载源代码：

```bash
# 启动开发环境
docker-compose -f docker-compose.dev.yml up -d

# 查看日志
docker-compose -f docker-compose.dev.yml logs -f app
```

### 开发模式特点

- 源代码挂载，修改代码自动重载
- Spring DevTools 启用
- 数据持久化
- 详细的日志输出

## 构建镜像

单独构建应用镜像：

```bash
# 构建镜像
docker build -t price-app:latest .

# 查看镜像
docker images | grep price-app

# 运行容器
docker run -d -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://host.docker.internal:5432/price \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=13698580542dlt \
  price-app:latest
```

## 服务说明

### 应用服务 (app)

- **镜像**: 从 Dockerfile 构建的 Spring Boot 应用
- **端口**: 8080
- **环境变量**:
  - `SPRING_DATASOURCE_URL`: PostgreSQL 数据库地址
  - `SPRING_DATASOURCE_USERNAME`: 数据库用户名
  - `SPRING_DATASOURCE_PASSWORD`: 数据库密码
  - `SPRING_REDIS_HOST`: Redis 地址
  - `SPRING_REDIS_PORT`: Redis 端口
  - `TZ`: 时区设置（默认 Asia/Shanghai）

### PostgreSQL 服务

- **镜像**: postgres:16-alpine
- **端口**: 5432
- **数据卷**: postgres-data
- **环境变量**:
  - `POSTGRES_DB`: 数据库名
  - `POSTGRES_USER**: 用户名
  - `POSTGRES_PASSWORD`: 密码

### Redis 服务

- **镜像**: redis:7-alpine
- **端口**: 6379
- **数据卷**: redis-data

## 常用命令

### 查看服务状态

```bash
docker-compose ps
```

### 查看日志

```bash
# 查看所有服务日志
docker-compose logs

# 查看特定服务日志
docker-compose logs app
docker-compose logs postgres
docker-compose logs redis

# 实时查看日志
docker-compose logs -f app
```

### 重启服务

```bash
# 重启所有服务
docker-compose restart

# 重启特定服务
docker-compose restart app
```

### 进入容器

```bash
# 进入应用容器
docker-compose exec app sh

# 进入 PostgreSQL
docker-compose exec postgres psql -U postgres -d price

# 进入 Redis
docker-compose exec redis redis-cli
```

### 更新服务

```bash
# 重新构建并启动
docker-compose up -d --build

# 仅更新应用
docker-compose up -d --build app
```

## 数据管理

### 备份数据库

```bash
# 导出数据库
docker-compose exec postgres pg_dump -U postgres price > backup.sql

# 恢复数据库
docker-compose exec -T postgres psql -U postgres price < backup.sql
```

### 备份 Redis

```bash
# 保存 Redis 数据
docker-compose exec redis redis-cli SAVE

# 复制 RDB 文件
docker cp price-redis:/data/dump.rdb ./redis-backup.rdb
```

## 环境变量配置

创建 `.env` 文件自定义配置：

```env
# 应用配置
SERVER_PORT=8080
JAVA_OPTS=-Xms512m -Xmx1024m

# 数据库配置
POSTGRES_DB=price
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_PORT=5432

# Redis 配置
REDIS_HOST=redis
REDIS_PORT=6379

# 时区
TZ=Asia/Shanghai
```

在 `docker-compose.yml` 中引用：

```yaml
services:
  postgres:
    environment:
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
```

## 性能优化

### JVM 参数调整

根据服务器配置调整 JVM 参数：

```yaml
services:
  app:
    environment:
      - JAVA_OPTS=-Xms512m -Xmx2048m -XX:+UseG1GC
```

### 资源限制

设置容器资源限制：

```yaml
services:
  app:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
        reservations:
          cpus: '1'
          memory: 1G
```

## 健康检查

应用容器包含健康检查，可通过以下方式查看：

```bash
# 查看健康状态
docker inspect --format='{{json .State.Health}}' price-app

# 直接访问健康检查端点
curl http://localhost:8080/actuator/health
```

## 故障排查

### 应用无法启动

1. 查看日志：
```bash
docker-compose logs app
```

2. 检查数据库连接：
```bash
docker-compose exec postgres pg_isready -U postgres
```

3. 检查网络：
```bash
docker network inspect price_price-network
```

### 端口冲突

修改 `docker-compose.yml` 中的端口映射：

```yaml
services:
  app:
    ports:
      - "8081:8080"  # 使用其他端口
```

### 数据库连接失败

确保应用服务名正确：
```yaml
environment:
  - SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/price
  # 注意：使用服务名 'postgres' 而不是 localhost
```

## 安全建议

1. **修改默认密码**
   - 更改数据库和 Redis 的默认密码

2. **使用 secrets** (Docker Swarm)
   ```yaml
   secrets:
     db_password:
       file: ./secrets/db_password.txt
   ```

3. **限制网络访问**
   - 不要暴露数据库和 Redis 端口到公网
   - 使用内部网络

4. **定期更新镜像**
   ```bash
   docker pull postgres:16-alpine
   docker pull redis:7-alpine
   ```

## 监控和日志

### 查看资源使用

```bash
# 查看容器资源使用
docker stats

# 查看特定服务
docker stats price-app
```

### 日志管理

```bash
# 限制日志大小
docker-compose up -d --log-opt max-size=10m --log-opt max-file=3
```

## 生产部署建议

1. **使用外部数据库**
   - 使用云数据库服务（如 AWS RDS、阿里云 RDS）
   - 更新数据库连接字符串

2. **配置 HTTPS**
   - 使用 Nginx 反向代理
   - 配置 SSL 证书

3. **设置自动重启**
   ```yaml
   services:
     app:
       restart: always
   ```

4. **配置日志收集**
   - 使用 ELK Stack 或 Loki 收集日志
   - 集成监控系统（如 Prometheus + Grafana）

5. **数据备份**
   - 定期备份 PostgreSQL 数据
   - 备份 Redis 数据

## 多环境部署

### 测试环境

```bash
docker-compose -f docker-compose.yml -f docker-compose.test.yml up -d
```

### 预发布环境

```bash
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up -d
```

### 生产环境

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 技术支持

如遇到问题，请检查：

1. Docker 和 Docker Compose 版本
2. 端口是否被占用
3. 磁盘空间是否充足
4. 网络连接是否正常

## 许可证

MIT License
