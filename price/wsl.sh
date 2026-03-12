#!/bin/bash

# WSL 环境快速启动脚本

set -e

echo "=================================="
echo "  农产品价格行情系统 WSL 启动脚本"
echo "=================================="
echo ""

# 检查是否在WSL环境中
if ! grep -qi microsoft /proc/version; then
    echo "⚠️  警告: 检测到不在WSL环境中运行"
    echo "   如需在WSL环境下使用，请确保在WSL终端中执行此脚本"
    echo ""
fi

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装"
    echo ""
    echo "在 WSL 环境下使用 Docker 需要安装 Docker Desktop 并启用 WSL 2 集成："
    echo ""
    echo "1. 下载 Docker Desktop for Windows: https://www.docker.com/products/docker-desktop"
    echo "2. 安装后打开 Docker Desktop"
    echo "3. 进入 Settings → Resources → WSL Integration"
    echo "4. 启用 'Enable integration with my default WSL distro'"
    echo "5. 或者启用特定的 WSL 发行版"
    echo "6. 点击 'Apply & Restart'"
    echo ""
    echo "详细文档: https://docs.docker.com/desktop/wsl/"
    exit 1
fi

# 检查 Docker 守护进程是否运行
if ! docker info &> /dev/null; then
    echo "❌ Docker 守护进程未运行"
    echo ""
    echo "请确保 Docker Desktop 正在运行，并且 WSL 集成已启用"
    echo ""
    echo "检查步骤："
    echo "1. 在 Windows 中打开 Docker Desktop"
    echo "2. 查看右下角 Docker 图标是否显示为绿色"
    echo "3. 检查 Settings → Resources → WSL Integration"
    exit 1
fi

echo "✅ Docker 环境检查通过"
echo ""

# 获取命令
COMMAND=${1:-"help"}

case $COMMAND in
    start)
        echo "🚀 启动服务..."
        docker-compose up -d
        echo ""
        echo "✅ 服务已启动"
        echo ""
        echo "📌 访问地址:"
        echo "   前端: http://localhost:8080/index.html"
        echo "   API:  http://localhost:8080/api"
        echo ""
        echo "📋 查看日志: ./wsl.sh logs"
        echo "🛑 停止服务: ./wsl.sh stop"
        echo ""
        echo "💡 提示: 在 Windows 浏览器中访问 localhost:8080 即可"
        ;;

    stop)
        echo "🛑 停止服务..."
        docker-compose down
        echo "✅ 服务已停止"
        ;;

    restart)
        echo "🔄 重启服务..."
        docker-compose restart
        echo "✅ 服务已重启"
        ;;

    logs)
        echo "📋 查看应用日志 (Ctrl+C 退出)..."
        docker-compose logs -f app
        ;;

    ps)
        echo "📊 服务状态:"
        docker-compose ps
        ;;

    build)
        echo "🔨 构建镜像..."
        docker-compose build
        echo "✅ 镜像构建完成"
        ;;

    rebuild)
        echo "🔨 重新构建并启动..."
        docker-compose up -d --build
        echo "✅ 服务已更新"
        ;;

    dev)
        echo "🚀 启动开发环境..."
        docker-compose -f docker-compose.dev.yml up -d
        echo ""
        echo "✅ 开发环境已启动"
        echo ""
        echo "📌 开发模式特点:"
        echo "   - 源代码热重载"
        echo "   - Spring DevTools 启用"
        echo "   - 数据持久化"
        echo ""
        echo "📋 查看日志: ./wsl.sh logs-dev"
        ;;

    logs-dev)
        echo "📋 查看开发环境日志 (Ctrl+C 退出)..."
        docker-compose -f docker-compose.dev.yml logs -f app
        ;;

    stop-dev)
        echo "🛑 停止开发环境..."
        docker-compose -f docker-compose.dev.yml down
        echo "✅ 开发环境已停止"
        ;;

    status)
        echo "📊 详细状态:"
        docker-compose ps
        echo ""
        echo "💾 数据卷:"
        docker volume ls | grep price || echo "  无"
        echo ""
        echo "🌐 网络:"
        docker network ls | grep price || echo "  无"
        ;;

    db)
        echo "🔌 连接到 PostgreSQL..."
        docker-compose exec postgres psql -U postgres -d price
        ;;

    redis)
        echo "🔌 连接到 Redis..."
        docker-compose exec redis redis-cli
        ;;

    shell)
        echo "🐚 进入应用容器..."
        docker-compose exec app sh
        ;;

    backup)
        BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"
        echo "💾 备份数据库到 $BACKUP_FILE..."
        docker-compose exec postgres pg_dump -U postgres price > "$BACKUP_FILE"
        echo "✅ 备份完成: $BACKUP_FILE"
        ;;

    restore)
        if [ -z "$2" ]; then
            echo "❌ 请指定备份文件"
            echo "用法: ./wsl.sh restore <backup-file.sql>"
            exit 1
        fi
        echo "📥 从 $2 恢复数据库..."
        docker-compose exec -T postgres psql -U postgres price < "$2"
        echo "✅ 恢复完成"
        ;;

    health)
        echo "🏥 健康检查:"
        echo ""
        echo "应用:"
        curl -s http://localhost:8080/actuator/health 2>/dev/null && echo "✅ 健康" || echo "❌ 不健康"
        echo ""
        echo "PostgreSQL:"
        docker-compose exec postgres pg_isready -U postgres 2>/dev/null && echo "✅ 就绪" || echo "❌ 未就绪"
        echo ""
        echo "Redis:"
        docker-compose exec redis redis-cli ping 2>/dev/null && echo "✅ 就绪" || echo "❌ 未就绪"
        ;;

    stats)
        echo "📊 资源使用情况:"
        docker stats --no-stream price-app price-postgres price-redis 2>/dev/null || docker stats --no-stream
        ;;

    clean)
        echo "🧹 清理容器和数据卷..."
        docker-compose down -v
        docker system prune -f
        echo "✅ 清理完成"
        ;;

    help|*)
        echo "📖 WSL 环境帮助信息"
        echo ""
        echo "用法: ./wsl.sh <command>"
        echo ""
        echo "常用命令:"
        echo "  start      启动所有服务"
        echo "  stop       停止所有服务"
        echo "  restart    重启所有服务"
        echo "  logs       查看应用日志"
        echo "  ps         查看服务状态"
        echo "  status     查看详细状态"
        echo ""
        echo "开发命令:"
        echo "  dev        启动开发环境"
        echo "  logs-dev   查看开发环境日志"
        echo "  stop-dev   停止开发环境"
        echo ""
        echo "构建命令:"
        echo "  build      构建镜像"
        echo "  rebuild    重新构建并启动"
        echo ""
        echo "数据库命令:"
        echo "  db         连接到 PostgreSQL"
        echo "  redis      连接到 Redis"
        echo "  backup     备份数据库"
        echo "  restore    恢复数据库"
        echo ""
        echo "管理命令:"
        echo "  shell      进入应用容器"
        echo "  health     健康检查"
        echo "  stats      查看资源使用"
        echo "  clean      清理容器和数据卷"
        echo ""
        echo "示例:"
        echo "  ./wsl.sh start"
        echo "  ./wsl.sh dev"
        echo "  ./wsl.sh logs"
        echo "  ./wsl.sh backup"
        echo ""
        echo "💡 WSL 特定说明:"
        echo "  - 使用前请确保已安装 Docker Desktop 并启用 WSL 2 集成"
        echo "  - 在 Windows 浏览器中访问 http://localhost:8080"
        echo "  - 文件在 Windows 和 WSL 之间自动同步"
        ;;
esac
