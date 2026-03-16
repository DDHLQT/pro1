// 主应用入口
const { createApp } = Vue;

const app = createApp({
    components: {
        'search-bar': SearchBar,
        'price-list-item': PriceListItem,
        'pagination': Pagination,
        'trend-modal': TrendModal,
        'filter-sort-bar': FilterSortBar,
        'skeleton-loader': SkeletonLoader
    },
    setup() {
        // 状态管理
        const isLoggedIn = ref(false);
        const loading = ref(false);
        const useSkeleton = ref(true);
        const priceList = ref([]);
        const filteredPriceList = ref([]);
        const consultationNews = ref([]);
        const recommendItems = ref([]);
        const showTrendModal = ref(false);
        const currentProduct = ref({});
        const activeTab = ref('行情');
        const filterOrigin = ref('');
        const sortField = ref('time');
        const sortOrder = ref('desc');

        // 导航标签
        const tabs = [
            { name: '首页', label: '首页', url: '#' },
            { name: '供应', label: '供应', url: '#' },
            { name: '采购', label: '采购', url: '#' },
            { name: '行情', label: '行情', url: '#' },
            { name: '店铺', label: '店铺', url: '#' },
            { name: '资讯', label: '资讯', url: '#' },
            { name: '学堂', label: '学堂', url: '#' }
        ];

        // 搜索类型
        const searchTypes = [
            { label: '产品', value: 'product', placeholder: '请输入产品名称' },
            { label: '供应', value: 'supply', placeholder: '请输入供应信息' },
            { label: '店铺', value: 'shop', placeholder: '请输入店铺名称' },
            { label: '资讯', value: 'news', placeholder: '请输入资讯关键词' }
        ];

        // 热门分类
        const hotCategories = ref(['苹果', '柑橘', '橙子', '蔬菜', '猪肉', '鸡蛋', '水产']);

        // 分页
        const pagination = ref({
            current: 1,
            pageSize: 15,
            total: 0
        });

        // 获取行情列表
        const fetchPriceList = async (page = 1) => {
            loading.value = true;
            useSkeleton.value = true;
            try {
                const result = await api.getMarketPrices({
                    page,
                    pageSize: pagination.value.pageSize
                });

                if (result.code === 200 && result.data) {
                    priceList.value = result.data.list || [];
                    pagination.value.total = result.data.total || 0;
                    pagination.value.current = result.data.page || 1;
                    applyFilters();
                }
            } catch (error) {
                console.error('获取行情列表失败:', error);
            } finally {
                loading.value = false;
                setTimeout(() => {
                    useSkeleton.value = false;
                }, 500);
            }
        };

        // 获取行情资讯
        const fetchNews = async () => {
            try {
                const result = await api.getMarketNews({
                    limit: 5,
                    type: 'consultation'
                });

                if (result.code === 200 && result.data) {
                    consultationNews.value = result.data;
                    recommendItems.value = result.data.slice(0, 4);
                }
            } catch (error) {
                console.error('获取资讯失败:', error);
            }
        };

        // 获取热门分类
        const fetchHotCategories = async () => {
            try {
                const result = await api.getHotCategories();

                if (result.code === 200 && result.data) {
                    hotCategories.value = result.data.map(item => item.name);
                }
            } catch (error) {
                console.error('获取热门分类失败:', error);
            }
        };

        // 应用筛选和排序
        const applyFilters = () => {
            filteredPriceList.value = [...priceList.value];

            // 产地筛选
            if (filterOrigin.value) {
                filteredPriceList.value = filteredPriceList.value.filter(
                    item => item.origin === filterOrigin.value
                );
            }

            // 排序
            filteredPriceList.value.sort((a, b) => {
                let aVal, bVal;

                if (sortField.value === 'price') {
                    aVal = a.price || 0;
                    bVal = b.price || 0;
                } else if (sortField.value === 'trendValue') {
                    aVal = parseFloat(a.trendValue) || 0;
                    bVal = parseFloat(b.trendValue) || 0;
                } else {
                    aVal = new Date(a.time || 0);
                    bVal = new Date(b.time || 0);
                }

                if (sortOrder.value === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
        };

        // 筛选变化
        const handleFilter = ({ origin }) => {
            filterOrigin.value = origin;
            applyFilters();
        };

        // 排序变化
        const handleSort = ({ field, order }) => {
            sortField.value = field;
            sortOrder.value = order;
            applyFilters();
        };
        const handlePageChange = (page) => {
            pagination.value.current = page;
            fetchPriceList(page);
            // 滚动到列表顶部
            window.scrollTo({
                top: 300,
                behavior: 'smooth'
            });
        };

        // 搜索处理
        const handleSearch = async (params) => {
            console.log('搜索:', params);
            loading.value = true;

            try {
                const result = await api.search(params);

                if (result.code === 200 && result.data) {
                    priceList.value = result.data.list || [];
                    pagination.value.total = result.data.total || 0;
                    pagination.value.current = 1;
                }
            } catch (error) {
                console.error('搜索失败:', error);
            } finally {
                loading.value = false;
            }
        };

        // 显示趋势图
        const showTrendChart = (productData) => {
            currentProduct.value = productData;
            showTrendModal.value = true;
            // 禁止背景滚动
            document.body.style.overflow = 'hidden';
        };

        // 关闭趋势图
        const closeTrendModal = () => {
            showTrendModal.value = false;
            currentProduct.value = {};
            // 恢复背景滚动
            document.body.style.overflow = '';
        };

        // 登录
        const handleLogin = () => {
            console.log('点击登录');
            // TODO: 实现登录逻辑
            alert('登录功能待实现');
        };

        // 注册
        const handleRegister = () => {
            console.log('点击注册');
            // TODO: 实现注册逻辑
            alert('注册功能待实现');
        };

        // 退出
        const handleLogout = () => {
            isLoggedIn.value = false;
            console.log('已退出登录');
        };

        // 初始化
        onMounted(() => {
            // 加载数据
            fetchPriceList();
            fetchNews();
            fetchHotCategories();

            // 检查登录状态（添加错误处理）
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    isLoggedIn.value = true;
                }
            } catch (error) {
                console.warn('localStorage访问受限，无法读取登录状态:', error);
                // 可以在这里使用其他存储方式，如sessionStorage
            }
        });

        return {
            // 状态
            isLoggedIn,
            loading,
            useSkeleton,
            priceList,
            filteredPriceList,
            consultationNews,
            recommendItems,
            showTrendModal,
            currentProduct,
            activeTab,
            tabs,
            searchTypes,
            hotCategories,
            pagination,

            // 方法
            handlePageChange,
            handleSearch,
            showTrendChart,
            closeTrendModal,
            handleLogin,
            handleRegister,
            handleLogout,
            handleFilter,
            handleSort,
            applyFilters
        };
    }
});

// 挂载应用
app.mount('#app');
