/**
 * Meme Finder 主程式
 */

const App = {
    state: {
        currentQuery: '',
        currentCategory: 'trending',
        offset: 0,
        isLoading: false,
        hasMore: true
    },

    /**
     * 初始化應用程式
     */
    async init() {
        // 初始化 UI
        UI.init();

        // 檢查 API Key
        if (!GiphyAPI.isConfigured()) {
            UI.showApiKeyWarning();
            UI.elements.categories.innerHTML = '<div class="text-gray-500">請先設定 API Key</div>';
            return;
        }

        // 綁定事件
        this.bindEvents();

        // 載入分類
        UI.renderCategories([], this.handleCategoryClick.bind(this));

        // 載入熱門 GIF
        await this.loadTrending();
    },

    /**
     * 綁定事件處理
     */
    bindEvents() {
        // 搜尋按鈕
        UI.elements.searchBtn.addEventListener('click', () => {
            this.handleSearch();
        });

        // Enter 鍵搜尋
        UI.elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // 載入更多
        UI.elements.loadMoreBtn.addEventListener('click', () => {
            this.loadMore();
        });
    },

    /**
     * 處理搜尋
     */
    async handleSearch() {
        const query = UI.elements.searchInput.value.trim();

        if (!query) {
            return;
        }

        // 重置狀態
        this.state.currentQuery = query;
        this.state.currentCategory = '';
        this.state.offset = 0;
        this.state.hasMore = true;

        // 移除分類 active 狀態
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));

        await this.search(query);
    },

    /**
     * 處理分類點擊
     * @param {string} category - 分類名稱
     */
    async handleCategoryClick(category) {
        // 重置狀態
        this.state.currentQuery = '';
        this.state.currentCategory = category;
        this.state.offset = 0;
        this.state.hasMore = true;

        // 清空搜尋欄
        UI.elements.searchInput.value = '';

        if (category === 'trending') {
            await this.loadTrending();
        } else {
            await this.search(category);
        }
    },

    /**
     * 執行搜尋
     * @param {string} query - 搜尋關鍵字
     */
    async search(query) {
        if (this.state.isLoading) return;

        this.state.isLoading = true;
        UI.showLoading();
        UI.hideLoadMore();

        try {
            const result = await GiphyAPI.search(query, this.state.offset);
            const gifs = result.data;

            UI.renderGifs(gifs, this.state.offset > 0);

            // 更新分頁狀態
            this.state.offset += gifs.length;
            this.state.hasMore = gifs.length === GiphyAPI.LIMIT;

            if (this.state.hasMore) {
                UI.showLoadMore();
            }
        } catch (error) {
            UI.showError('載入失敗，請稍後再試');
        } finally {
            this.state.isLoading = false;
            UI.hideLoading();
        }
    },

    /**
     * 載入熱門 GIF
     */
    async loadTrending() {
        if (this.state.isLoading) return;

        this.state.isLoading = true;
        UI.showLoading();
        UI.hideLoadMore();

        try {
            const result = await GiphyAPI.getTrending(this.state.offset);
            const gifs = result.data;

            UI.renderGifs(gifs, this.state.offset > 0);

            // 更新分頁狀態
            this.state.offset += gifs.length;
            this.state.hasMore = gifs.length === GiphyAPI.LIMIT;

            if (this.state.hasMore) {
                UI.showLoadMore();
            }
        } catch (error) {
            UI.showError('載入失敗，請稍後再試');
        } finally {
            this.state.isLoading = false;
            UI.hideLoading();
        }
    },

    /**
     * 載入更多
     */
    async loadMore() {
        if (this.state.currentCategory === 'trending') {
            await this.loadTrending();
        } else if (this.state.currentQuery) {
            await this.search(this.state.currentQuery);
        } else if (this.state.currentCategory) {
            await this.search(this.state.currentCategory);
        }
    }
};

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
