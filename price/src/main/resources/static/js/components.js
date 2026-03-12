// Vue 组件定义
const { createApp, ref, computed, onMounted, watch } = Vue;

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
                    @input="handleInput">
                <button class="search-btn" @click="handleSearch">搜索</button>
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
        let searchTimer = null;

        const toggleTypeDropdown = () => {
            showTypeDropdown.value = !showTypeDropdown.value;
        };

        const selectType = (type) => {
            currentType.value = type;
            showTypeDropdown.value = false;
        };

        const handleSearch = () => {
            if (searchKeyword.value.trim()) {
                emit('search', {
                    keyword: searchKeyword.value,
                    type: currentType.value.value
                });
            }
        };

        const handleInput = () => {
            // 防抖处理
            if (searchTimer) {
                clearTimeout(searchTimer);
            }
            searchTimer = setTimeout(() => {
                // 可以在这里实现搜索建议
            }, 300);
        };

        return {
            currentType,
            searchKeyword,
            showTypeDropdown,
            toggleTypeDropdown,
            selectType,
            handleSearch,
            handleInput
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
        let chart = null;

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

            const option = {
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
                    boundaryGap: false,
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
                },
                series: [{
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
                }]
            };

            chart.setOption(option);
        };

        onMounted(() => {
            initChart();
            window.addEventListener('resize', () => {
                if (chart) {
                    chart.resize();
                }
            });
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
            trendColorClass,
            formatPrice,
            close
        };
    }
};
