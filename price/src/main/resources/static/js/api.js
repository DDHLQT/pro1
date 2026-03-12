// API 服务层
class ApiService {
    constructor() {
        this.baseURL = '/api';
    }

    // 通用请求方法
    async request(url, options = {}) {
        try {
            const response = await fetch(this.baseURL + url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API请求错误:', error);
            // 返回模拟数据用于开发
            return this.getMockData(url, options);
        }
    }

    // 获取行情列表
    async getMarketPrices(params = {}) {
        const { page = 1, pageSize = 15, category = '', keyword = '', sortField = '', sortOrder = 'desc' } = params;
        const queryParams = new URLSearchParams({
            page,
            pageSize,
            ...(category && { category }),
            ...(keyword && { keyword }),
            ...(sortField && { sortField }),
            sortOrder
        });

        return this.request(`/market/prices?${queryParams}`, {
            method: 'GET'
        });
    }

    // 获取价格走势数据
    async getPriceTrend(productId, days = 30) {
        return this.request(`/market/trend/${productId}?days=${days}`, {
            method: 'GET'
        });
    }

    // 获取行情资讯
    async getMarketNews(params = {}) {
        const { limit = 5, type = 'consultation' } = params;
        return this.request(`/market/news?limit=${limit}&type=${type}`, {
            method: 'GET'
        });
    }

    // 获取热门分类
    async getHotCategories() {
        return this.request('/market/hot-categories', {
            method: 'GET'
        });
    }

    // 搜索
    async search(params) {
        const { keyword, type = 'product' } = params;
        return this.request(`/search?keyword=${encodeURIComponent(keyword)}&type=${type}`, {
            method: 'GET'
        });
    }

    // 获取产品详情
    async getProductDetail(productId) {
        return this.request(`/product/${productId}`, {
            method: 'GET'
        });
    }

    // 模拟数据 - 用于开发阶段
    getMockData(url, options) {
        console.log('使用模拟数据:', url);

        // 模拟行情列表数据
        if (url.includes('/market/prices')) {
            return {
                code: 200,
                data: {
                    list: this.generateMockPriceList(),
                    total: 100,
                    page: 1,
                    pageSize: 15
                }
            };
        }

        // 模拟资讯数据
        if (url.includes('/market/news')) {
            return {
                code: 200,
                data: this.generateMockNews()
            };
        }

        // 模拟热门分类
        if (url.includes('/market/hot-categories')) {
            return {
                code: 200,
                data: [
                    { name: '水果', url: '/category/fruits' },
                    { name: '蔬菜', url: '/category/vegetables' },
                    { name: '粮油米面', url: '/category/grains' },
                    { name: '畜牧水产', url: '/category/livestock' },
                    { name: '农资农机', url: '/category/supplies' }
                ]
            };
        }

        return {
            code: 404,
            message: '未找到数据'
        };
    }

    // 生成模拟价格列表
    generateMockPriceList() {
        const products = ['红富士苹果', '脐橙', '橘子', '香蕉', '西瓜', '葡萄', '草莓', '樱桃', '梨', '桃子'];
        const origins = ['山东烟台', '江西赣州', '海南', '新疆', '云南', '广西', '四川', '陕西', '湖南', '湖北'];
        const trends = ['rise', 'fall', 'keep'];
        const units = ['斤', '公斤', '箱'];

        return Array.from({ length: 15 }, (_, i) => {
            const trend = trends[Math.floor(Math.random() * trends.length)];
            const basePrice = (Math.random() * 10 + 2).toFixed(2);
            const trendValue = (Math.random() * 10 - 5).toFixed(2);

            return {
                id: `price_${Date.now()}_${i}`,
                time: new Date(Date.now() - i * 3600000).toISOString(),
                product: products[i % products.length] + (Math.random() > 0.5 ? '（一级品）' : ''),
                origin: origins[i % origins.length],
                price: basePrice,
                unit: units[Math.floor(Math.random() * units.length)],
                trend: trend,
                trendValue: `${trendValue > 0 ? '+' : ''}${trendValue}%`,
                productId: `prod_${i}`
            };
        });
    }

    // 生成模拟资讯
    generateMockNews() {
        const titles = [
            '今日全国苹果价格走势分析',
            '春节前蔬菜供应充足，价格平稳',
            '橙子市场价格持续上涨',
            '海南香蕉大量上市',
            '云南葡萄抢鲜上市',
            '草莓价格小幅回落'
        ];

        return Array.from({ length: 6 }, (_, i) => ({
            id: `news_${i}`,
            title: titles[i % titles.length],
            imageUrl: `background-color: hsl(${i * 60}, 70%, 80%);`,
            summary: '这里是新闻摘要，详细介绍价格走势和市场分析...',
            publishTime: new Date(Date.now() - i * 86400000).toISOString(),
            link: `/news/${i}`
        }));
    }
}

// 创建全局API实例
const api = new ApiService();
