/**
 * UI 互動邏輯模組
 */

const UI = {
    elements: {
        searchInput: null,
        searchBtn: null,
        categories: null,
        results: null,
        loading: null,
        loadMoreBtn: null
    },

    /**
     * 初始化 UI 元素參考
     */
    init() {
        this.elements.searchInput = document.getElementById('searchInput');
        this.elements.searchBtn = document.getElementById('searchBtn');
        this.elements.categories = document.getElementById('categories');
        this.elements.results = document.getElementById('results');
        this.elements.loading = document.getElementById('loading');
        this.elements.loadMoreBtn = document.getElementById('loadMoreBtn');
    },

    /**
     * 顯示載入中狀態
     */
    showLoading() {
        this.elements.loading.classList.remove('hidden');
    },

    /**
     * 隱藏載入中狀態
     */
    hideLoading() {
        this.elements.loading.classList.add('hidden');
    },

    /**
     * 顯示載入更多按鈕
     */
    showLoadMore() {
        this.elements.loadMoreBtn.classList.remove('hidden');
    },

    /**
     * 隱藏載入更多按鈕
     */
    hideLoadMore() {
        this.elements.loadMoreBtn.classList.add('hidden');
    },

    /**
     * 清空結果區域
     */
    clearResults() {
        this.elements.results.innerHTML = '';
    },

    /**
     * 渲染分類按鈕
     * @param {Array} categories - 分類列表
     * @param {Function} onClick - 點擊回調
     */
    renderCategories(categories, onClick) {
        // 預設分類
        const defaultCategories = [
            { name: 'trending', name_encoded: 'trending', displayName: '🔥 熱門' },
            { name: 'reactions', name_encoded: 'reactions', displayName: '😂 反應' },
            { name: 'animals', name_encoded: 'animals', displayName: '🐱 動物' },
            { name: 'anime', name_encoded: 'anime', displayName: '📺 動漫' },
            { name: 'memes', name_encoded: 'memes', displayName: '🎭 迷因' },
            { name: 'gaming', name_encoded: 'gaming', displayName: '🎮 遊戲' },
            { name: 'sports', name_encoded: 'sports', displayName: '⚽ 運動' },
            { name: 'entertainment', name_encoded: 'entertainment', displayName: '🎬 娛樂' }
        ];

        this.elements.categories.innerHTML = '';

        defaultCategories.forEach((category, index) => {
            const btn = document.createElement('button');
            btn.className = `category-btn ${index === 0 ? 'active' : ''}`;
            btn.textContent = category.displayName;
            btn.dataset.category = category.name_encoded;

            btn.addEventListener('click', () => {
                // 移除所有 active 狀態
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                onClick(category.name_encoded);
            });

            this.elements.categories.appendChild(btn);
        });
    },

    /**
     * 渲染 GIF 卡片
     * @param {Array} gifs - GIF 資料列表
     * @param {boolean} append - 是否附加到現有結果
     */
    renderGifs(gifs, append = false) {
        if (!append) {
            this.clearResults();
        }

        if (gifs.length === 0 && !append) {
            this.elements.results.innerHTML = `
                <div class="empty-state col-span-full">
                    <div class="empty-state-icon">🔍</div>
                    <p>找不到相關的 GIF，試試其他關鍵字吧！</p>
                </div>
            `;
            return;
        }

        gifs.forEach(gif => {
            const card = this.createGifCard(gif);
            this.elements.results.appendChild(card);
        });
    },

    /**
     * 建立單個 GIF 卡片
     * @param {Object} gif - GIF 資料
     * @returns {HTMLElement}
     */
    createGifCard(gif) {
        const card = document.createElement('div');
        card.className = 'gif-card';

        const imageUrl = gif.images.fixed_height.url;
        const originalUrl = gif.images.original.url;
        const title = gif.title || 'Untitled';

        card.innerHTML = `
            <img src="${imageUrl}" alt="${title}" loading="lazy">
            <div class="overlay">
                <button class="download-btn" data-url="${originalUrl}" title="開新分頁下載">
                    📥 下載
                </button>
            </div>
        `;

        // 下載按鈕事件
        const downloadBtn = card.querySelector('.download-btn');
        downloadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const url = downloadBtn.dataset.url;
            window.open(url, '_blank');
        });

        return card;
    },

    /**
     * 顯示錯誤訊息
     * @param {string} message - 錯誤訊息
     */
    showError(message) {
        this.elements.results.innerHTML = `
            <div class="empty-state col-span-full">
                <div class="empty-state-icon">⚠️</div>
                <p>${message}</p>
            </div>
        `;
    },

    /**
     * 顯示 API Key 未設定提示
     */
    showApiKeyWarning() {
        this.elements.results.innerHTML = `
            <div class="empty-state col-span-full">
                <div class="empty-state-icon">🔑</div>
                <p>請先設定 Giphy API Key</p>
                <p class="mt-2 text-sm">編輯 js/api.js 檔案，將 YOUR_API_KEY_HERE 替換成你的 API Key</p>
            </div>
        `;
    }
};
