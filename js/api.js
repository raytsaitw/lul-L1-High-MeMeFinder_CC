/**
 * Giphy API 串接模組
 */

const GiphyAPI = {
    // ⚠️ 請在這裡填入你的 Giphy API Key
    API_KEY: 'GtXvKZp7VhFCplRaxbejlE7R2b3APbdu',

    BASE_URL: 'https://api.giphy.com/v1/gifs',
    LIMIT: 20,

    /**
     * 搜尋 GIF
     * @param {string} query - 搜尋關鍵字
     * @param {number} offset - 分頁偏移量
     * @returns {Promise<Object>} - API 回傳結果
     */
    async search(query, offset = 0) {
        const url = `${this.BASE_URL}/search?api_key=${this.API_KEY}&q=${encodeURIComponent(query)}&limit=${this.LIMIT}&offset=${offset}&rating=g&lang=zh-TW`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('搜尋 GIF 失敗:', error);
            throw error;
        }
    },

    /**
     * 取得熱門 GIF
     * @param {number} offset - 分頁偏移量
     * @returns {Promise<Object>} - API 回傳結果
     */
    async getTrending(offset = 0) {
        const url = `${this.BASE_URL}/trending?api_key=${this.API_KEY}&limit=${this.LIMIT}&offset=${offset}&rating=g`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('取得熱門 GIF 失敗:', error);
            throw error;
        }
    },

    /**
     * 取得分類列表
     * @returns {Promise<Object>} - API 回傳結果
     */
    async getCategories() {
        const url = `https://api.giphy.com/v1/gifs/categories?api_key=${this.API_KEY}`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('取得分類失敗:', error);
            throw error;
        }
    },

    /**
     * 根據分類取得 GIF
     * @param {string} category - 分類名稱
     * @param {number} offset - 分頁偏移量
     * @returns {Promise<Object>} - API 回傳結果
     */
    async getByCategory(category, offset = 0) {
        // 使用搜尋 API 搭配分類關鍵字
        return this.search(category, offset);
    },

    /**
     * 檢查 API Key 是否已設定
     * @returns {boolean}
     */
    isConfigured() {
        return this.API_KEY && this.API_KEY !== 'YOUR_API_KEY_HERE';
    }
};
