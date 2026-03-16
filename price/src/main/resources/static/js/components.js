// Vue 组件定义
const { ref, computed, onMounted, onUnmounted, watch } = Vue;

// 筛选和排序组件
const FilterSortBar = {
    template: `
        <div class="filter-sort-bar">
            <div class="filter-section">
                <span class="label">产地：</span>
                <div class="filter-dropdown" @click="toggleOriginDropdown">
                    <span>{{ selectedOrigin || '全部' }}</span>
                    <i class="arrow">▼</i>
                    <div class="dropdown-menu" v-if="showOriginDropdown">
                        <div 
                            class="dropdown-item" 
                            :class="{active: selectedOrigin === ''}"
                            @click.stop="selectOrigin('')">
                            全部
                        </div>
                        <div 
                            v-for="origin in origins" 
                            :key="origin"
                            class="dropdown-item"
                            :class="{active: selectedOrigin === origin}"
                            @click.stop="selectOrigin(origin)">
                            {{ origin }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="sort-section">
                <span class="label">排序：</span>
                <div class="sort-buttons">
                    <button 
                        v-for="item in sortOptions" 
                        :key="item.value"
                        :class="{active: sortBy === item.value}"
                        @click="handleSort(item.value)">
                        {{ item.label }}
                        <i v-if="sortBy === item.value" class="sort-icon">{{ sortOrder === 'asc' ? '↑' : '↓' }}</i>
                    </button>
                </div>
            </div>
            <div class="reset-btn" @click="resetFilters">重置</div>
        </div>
    `,
    props: {
        priceList: {
            type: Array,
            default: () => []
        }
    },
    emits: ['filter', 'sort'],
    setup(props, { emit }) {
        const selectedOrigin = ref('');
        const showOriginDropdown = ref(false);
        const sortBy = ref('time');
        const sortOrder = ref('desc');
        const sortOptions = [
            { label: '时间', value: 'time' },
            { label: '价格', value: 'price' },
            { label: '涨跌幅', value: 'trendValue' }
        ];
        const origins = ref(['山东烟台', '江西赣州', '海南', '新疆', '云南', '广西', '四川', '陕西', '湖南', '湖北']);

        const toggleOriginDropdown = () => {
            showOriginDropdown.value = !showOriginDropdown.value;
        };

        const selectOrigin = (origin) => {
            selectedOrigin.value = origin;
            showOriginDropdown.value = false;
            emit('filter', { origin });
        };

        const handleSort = (field) => {
            if (sortBy.value === field) {
                sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
            } else {
                sortBy.value = field;
                sortOrder.value = 'desc';
            }
            emit('sort', { field, order: sortOrder.value });
        };

        const resetFilters = () => {
            selectedOrigin.value = '';
            sortBy.value = 'time';
            sortOrder.value = 'desc';
            emit('filter', { origin: '' });
            emit('sort', { field: 'time', order: 'desc' });
        };

        return {
            selectedOrigin,
            showOriginDropdown,
            sortBy,
            sortOrder,
            sortOptions,
            origins,
            toggleOriginDropdown,
            selectOrigin,
            handleSort,
            resetFilters
        };
    }
};

// 骨架屏组件
const SkeletonLoader = {
    template: `
        <div class="skeleton-item" :style="{ height }">
            <div class="skeleton-animation"></div>
        </div>
    `,
    props: {
        height: {
            type: String,
            default: '42px'
        }
    }
};

// 搜索历史管理（本地存储）
const searchHistory = {
    key: 'price_search_history',
    maxCount: 8,

    get() {
        try {
            const history = localStorage.getItem(this.key);
            return history ? JSON.parse(history) : [];
        } catch {
            return [];
        }
    },

    add(keyword) {
        if (!keyword || !keyword.trim()) return;
        const history = this.get().filter(k => k !== keyword);
        history.unshift(keyword);
        const newHistory = history.slice(0, this.maxCount);
        localStorage.setItem(this.key, JSON.stringify(newHistory));
        return newHistory;
    },

    clear() {
        localStorage.removeItem(this.key);
        return [];
    }
};

// 搜索框组件
const SearchBar = {
    template: `
        <div class="search-wrapper">
            <div class="search-type" @click="toggleTypeDropdown">
                {{ currentType.label }}
                <i>▼</i>
                <div class="type-dropdown" v-if="showTypeDropdown">
                    <div v-for="type in searchTypes" :key="type.value" @click.stop="selectType(type)">
                        {{ type.label }}
                    </div>
                </div>
            </div>
            <div class="search-input-wrapper">
                <input
                    type="text"
                    class="search-input"
                    v-model="searchKeyword"
                    :placeholder="currentType.placeholder"
                    @keyup.enter="handleSearch"
                    @input="handleInput"
                    @focus="showSuggestions = true"
                    @blur="hideSuggestions">
                <button class="search-btn" @click="handleSearch">搜索</button>
                <button 
                    class="clear-btn" 
                    v-if="searchKeyword" 
                    @click="clearKeyword"
                    title="清空">
                    ×
                </button>
            </div>
            <div class="search-suggestions" v-if="showSuggestions && (suggestions.length > 0 || searchHistory.length > 0)">
                <div class="suggestion-section" v-if="suggestions.length > 0">
                    <div class="suggestion-title">搜索建议</div>
                    <div 
                        class="suggestion-item" 
                        v-for="item in suggestions" 
                        :key="item"
                        @click="selectSuggestion(item)">
                        <i class="suggestion-icon">🔍</i>
                        <span>{{ item }}</span>
                    </div>
                </div>
                <div class="suggestion-section" v-if="searchHistory.length > 0">
                    <div class="suggestion-title">
                        <span>搜索历史</span>
                        <span class="clear-history" @click.stop="clearHistory">清空</span>
                    </div>
                    <div 
                        class="suggestion-item history" 
                        v-for="item in searchHistory" 
                        :key="item"
                        @click="selectSuggestion(item)">
                        <i class="suggestion-icon">🕐</i>
                        <span>{{ item }}</span>
                    </div>
                </div>
            </div>
            <div class="hot-cate-list" v-if="hotCategories && hotCategories.length > 0">
                <span class="hot-label">热门：</span>
                <span 
                    class="cate-items" 
                    v-for="item in hotCategories" 
                    :key="item"
                    @click="searchHotCategory(item)">
                    {{ item }}
                </span>
            </div>
        </div>
    `,
    props: {
        searchTypes: {
            type: Array,
            default: () => [
                { label: '产品', value: 'product', placeholder: '请输入产品名称' },
                { label: '供应', value: 'supply', placeholder: '请输入供应信息' },
                { label: '店铺', value: 'shop', placeholder: '请输入店铺名称' },
                { label: '资讯', value: 'news', placeholder: '请输入资讯关键词' }
            ]
        },
        hotCategories: {
            type: Array,
            default: () => ['苹果', '柑橘', '橙子', '蔬菜', '猪肉', '鸡蛋', '水产']
        }
    },
    emits: ['search'],
    setup(props, { emit }) {
        const currentType = ref(props.searchTypes[0]);
        const searchKeyword = ref('');
        const showTypeDropdown = ref(false);
        const showSuggestions = ref(false);
        const suggestions = ref([]);
        const searchHistory = ref([]);
        let searchTimer = null;

        const toggleTypeDropdown = () => {
            showTypeDropdown.value = !showTypeDropdown.value;
        };

        const selectType = (type) => {
            currentType.value = type;
            showTypeDropdown.value = false;
            showSuggestions.value = false;
        };

        const handleSearch = () => {
            if (searchKeyword.value.trim()) {
                searchHistory.value = searchHistory.add(searchKeyword.value.trim());
                emit('search', {
                    keyword: searchKeyword.value,
                    type: currentType.value.value
                });
                showSuggestions.value = false;
            }
        };

        const handleInput = () => {
            if (searchTimer) {
                clearTimeout(searchTimer);
            }
            searchTimer = setTimeout(() => {
                if (searchKeyword.value.trim()) {
                    generateSuggestions(searchKeyword.value);
                    showSuggestions.value = true;
                } else {
                    showSuggestions.value = false;
                }
            }, 300);
        };

        const generateSuggestions = (keyword) => {
            const products = ['红富士苹果', '脐橙', '橘子', '香蕉', '西瓜', '葡萄', '草莓', '樱桃', '梨', '桃子'];
            const origins = ['山东烟台', '江西赣州', '海南', '新疆', '云南', '广西', '四川', '陕西', '湖南', '湖北'];
            suggestions.value = [
                ...products.filter(p => p.includes(keyword)).map(p => `${p} 产品`),
                ...origins.filter(o => o.includes(keyword)).map(o => `${o} 产地`)
            ].slice(0, 5);
        };

        const selectSuggestion = (item) => {
            searchKeyword.value = item.replace(/ 产品| 产地/g, '');
            handleSearch();
        };

        const hideSuggestions = () => {
            setTimeout(() => {
                showSuggestions.value = false;
            }, 200);
        };

        const clearKeyword = () => {
            searchKeyword.value = '';
            showSuggestions.value = false;
        };

        const clearHistory = () => {
            searchHistory.value = searchHistory.clear();
        };

        const searchHotCategory = (category) => {
            searchKeyword.value = category;
            handleSearch();
        };

        const loadSearchHistory = () => {
            searchHistory.value = searchHistory.get();
        };

        return {
            currentType,
            searchKeyword,
            showTypeDropdown,
            showSuggestions,
            suggestions,
            searchHistory,
            toggleTypeDropdown,
            selectType,
            handleSearch,
            handleInput,
            selectSuggestion,
            hideSuggestions,
            clearKeyword,
            clearHistory,
            searchHotCategory,
            loadSearchHistory
        };
    }
};

// 价格列表项组件
const PriceListItem = {
    template: `
        <div class="market-list-item" :class="{ odd: isOdd }">
            <span class="item-time">{{ formatTime(data.time) }}</span>
            <span class="item-product" :title="data.product">{{ data.product }}</span>
            <span class="item-place" :title="data.origin">{{ data.origin }}</span>
            <span class="item-price" :class="trendColorClass">
                ¥{{ formatPrice(data.price) }}
            </span>
            <span class="trend-icon" :class="data.trend">
                {{ trendIcon }}
            </span>
            <span class="item-chart" @click="showChart">
                查看走势
            </span>
        </div>
    `,
    props: {
        data: {
            type: Object,
            required: true
        },
        index: {
            type: Number,
            required: true
        }
    },
    emits: ['show-trend'],
    setup(props, { emit }) {
        const isOdd = computed(() => props.index % 2 === 1);

        const trendColorClass = computed(() => {
            return {
                'risecolor': props.data.trend === 'rise',
                'fallcolor': props.data.trend === 'fall',
                'keepcolor': props.data.trend === 'keep'
            };
        });

        const trendIcon = computed(() => {
            switch (props.data.trend) {
                case 'rise':
                    return '↑';
                case 'fall':
                    return '↓';
                case 'keep':
                    return '→';
                default:
                    return '-';
            }
        });

        const formatTime = (time) => {
            if (!time) return '';
            // 格式化时间显示
            const date = new Date(time);
            return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        };

        const formatPrice = (price) => {
            if (!price) return '0.00';
            return parseFloat(price).toFixed(2);
        };

        const showChart = () => {
            emit('show-trend', props.data);
        };

        return {
            isOdd,
            trendColorClass,
            trendIcon,
            formatTime,
            formatPrice,
            showChart
        };
    }
};

// 分页组件
const Pagination = {
    template: `
        <div class="pagination">
            <button :disabled="current === 1" @click="handlePageChange(current - 1)">上一页</button>

            <template v-for="page in displayPages" :key="page">
                <button v-if="page === '...'" disabled>...</button>
                <button v-else :class="{ active: page === current }" @click="handlePageChange(page)">
                    {{ page }}
                </button>
            </template>

            <button :disabled="current === totalPages" @click="handlePageChange(current + 1)">下一页</button>

            <div class="page-jump">
                <span>跳至</span>
                <input type="number" v-model.number="jumpPage" :max="totalPages" min="1" @keyup.enter="handleJump">
                <span>页</span>
                <button @click="handleJump">跳转</button>
            </div>

            <div class="page-info">
                共 {{ total }} 条，第 {{ current }} / {{ totalPages }} 页
            </div>
        </div>
    `,
    props: {
        current: {
            type: Number,
            default: 1
        },
        pageSize: {
            type: Number,
            default: 15
        },
        total: {
            type: Number,
            default: 0
        }
    },
    emits: ['change'],
    setup(props, { emit }) {
        const jumpPage = ref(props.current);

        const totalPages = computed(() => {
            return Math.ceil(props.total / props.pageSize);
        });

        const displayPages = computed(() => {
            const pages = [];
            const current = props.current;
            const total = totalPages.value;
            const delta = 2;

            pages.push(1);

            let start = Math.max(2, current - delta);
            let end = Math.min(total - 1, current + delta);

            if (start > 2) {
                pages.push('...');
            }

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (end < total - 1) {
                pages.push('...');
            }

            if (total > 1) {
                pages.push(total);
            }

            return pages;
        });

        const handlePageChange = (page) => {
            if (page < 1 || page > totalPages.value || page === props.current) {
                return;
            }
            emit('change', page);
        };

        const handleJump = () => {
            const page = Math.min(Math.max(jumpPage.value, 1), totalPages.value);
            handlePageChange(page);
            jumpPage.value = page;
        };

        watch(() => props.current, (newVal) => {
            jumpPage.value = newVal;
        });

        return {
            jumpPage,
            totalPages,
            displayPages,
            handlePageChange,
            handleJump
        };
    }
};

// 趋势图弹窗组件
const TrendModal = {
    template: `
        <div class="modal-overlay" @click.self="close">
            <div class="modal">
                <div class="modal-header">
                    <h3>{{ productData.product }} - 价格走势</h3>
                    <div class="chart-type-switch">
                        <button 
                            v-for="type in chartTypes" 
                            :key="type.value"
                            :class="{active: chartType === type.value}"
                            @click="switchChartType(type.value)">
                            {{ type.label }}
                        </button>
                    </div>
                    <div class="modal-close" @click="close">×</div>
                </div>
                <div class="modal-body">
                    <div class="product-info">
                        <h4>{{ productData.product }}</h4>
                        <p><strong>产地：</strong>{{ productData.origin }}</p>
                        <p><strong>当前价格：</strong>¥{{ formatPrice(productData.price) }} / {{ productData.unit || '斤' }}</p>
                        <p><strong>涨跌幅：</strong><span :class="trendColorClass">{{ productData.trendValue || '0%' }}</span></p>
                    </div>
                    <div class="chart-container" ref="chartRef"></div>
                </div>
            </div>
        </div>
    `,
    props: {
        productData: {
            type: Object,
            required: true
        }
    },
    emits: ['close'],
    setup(props, { emit }) {
        const chartRef = ref(null);
        const chartType = ref('line');
        let chart = null;

        const chartTypes = [
            { label: '折线图', value: 'line' },
            { label: '柱状图', value: 'bar' },
            { label: '面积图', value: 'area' }
        ];

        const trendColorClass = computed(() => {
            if (!props.productData.trend) return 'keepcolor';
            return props.productData.trend + 'color';
        });

        const formatPrice = (price) => {
            if (!price) return '0.00';
            return parseFloat(price).toFixed(2);
        };

        const initChart = () => {
            if (!chartRef.value) return;

            if (chart) {
                chart.dispose();
                chart = null;
            }

            chart = echarts.init(chartRef.value);

            // 模拟走势数据（实际应从API获取）
            const dates = [];
            const prices = [];
            const basePrice = parseFloat(props.productData.price) || 5;
            const now = new Date();

            for (let i = 29; i >= 0; i--) {
                const date = new Date(now);
                date.setDate(date.getDate() - i);
                dates.push(date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }));

                // 模拟价格波动
                const change = (Math.random() - 0.5) * 0.5;
                const price = basePrice + change;
                prices.push(parseFloat(price.toFixed(2)));
            }

            const commonOption = {
                title: {
                    text: '30天价格走势',
                    left: 'center',
                    textStyle: {
                        fontSize: 14,
                        color: '#666'
                    }
                },
                tooltip: {
                    trigger: 'axis',
                    formatter: function(params) {
                        const date = params[0].axisValue;
                        const price = params[0].value;
                        return `${date}<br/>价格: ¥${price}`;
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    top: '60px',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: chartType.value === 'bar',
                    data: dates,
                    axisLabel: {
                        fontSize: 11,
                        color: '#666'
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        formatter: '¥{value}',
                        color: '#666'
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#f0f0f0'
                        }
                    }
                }
            };

            let seriesOption = {};

            switch (chartType.value) {
                case 'line':
                    seriesOption = {
                        name: '价格',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 6,
                        data: prices,
                        lineStyle: {
                            color: '#39bf3e',
                            width: 2
                        },
                        itemStyle: {
                            color: '#39bf3e'
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(57, 191, 62, 0.3)' },
                                { offset: 1, color: 'rgba(57, 191, 62, 0.05)' }
                            ])
                        }
                    };
                    break;
                case 'bar':
                    seriesOption = {
                        name: '价格',
                        type: 'bar',
                        data: prices,
                        itemStyle: {
                            color: '#39bf3e',
                            borderRadius: [3, 3, 0, 0]
                        },
                        barWidth: '40%'
                    };
                    break;
                case 'area':
                    seriesOption = {
                        name: '价格',
                        type: 'line',
                        smooth: true,
                        symbol: 'none',
                        data: prices,
                        lineStyle: {
                            color: '#39bf3e',
                            width: 2
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(57, 191, 62, 0.5)' },
                                { offset: 1, color: 'rgba(57, 191, 62, 0.1)' }
                            ])
                        }
                    };
                    break;
            }

            const option = {
                ...commonOption,
                series: [seriesOption]
            };

            chart.setOption(option);
        };

        const switchChartType = (type) => {
            chartType.value = type;
            if (chart) {
                chart.dispose();
                chart = null;
                initChart();
            }
        };

        onMounted(() => {
            initChart();
            window.addEventListener('resize', handleResize);
        });

        const handleResize = () => {
            if (chart) {
                chart.resize();
            }
        };

        onUnmounted(() => {
            if (chart) {
                chart.dispose();
                chart = null;
            }
            window.removeEventListener('resize', handleResize);
        });

        const close = () => {
            if (chart) {
                chart.dispose();
                chart = null;
            }
            emit('close');
        };

        return {
            chartRef,
            chartType,
            chartTypes,
            trendColorClass,
            formatPrice,
            switchChartType,
            close
        };
    }
};
