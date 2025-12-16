// 本地存储管理
class StorageManager {
    constructor() {
        this.storagePrefix = 'kindergarten_poster_';
    }

    // 获取完整的存储键名
    getStorageKey(key) {
        return `${this.storagePrefix}${key}`;
    }

    // 保存数据
    set(key, value) {
        try {
            const data = JSON.stringify(value);
            localStorage.setItem(this.getStorageKey(key), data);
            return true;
        } catch (error) {
            console.error('保存数据失败:', error);
            return false;
        }
    }

    // 读取数据
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(this.getStorageKey(key));
            if (data === null) {
                return defaultValue;
            }
            return JSON.parse(data);
        } catch (error) {
            console.error('读取数据失败:', error);
            return defaultValue;
        }
    }

    // 删除数据
    remove(key) {
        try {
            localStorage.removeItem(this.getStorageKey(key));
            return true;
        } catch (error) {
            console.error('删除数据失败:', error);
            return false;
        }
    }

    // 清空所有数据
    clear() {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(this.storagePrefix)) {
                    localStorage.removeItem(key);
                }
            });
            return true;
        } catch (error) {
            console.error('清空数据失败:', error);
            return false;
        }
    }

    // API密钥相关
    saveApiKey(apiKey) {
        return this.set('api_key', apiKey);
    }

    getApiKey() {
        return this.get('api_key', '');
    }

    // 设置相关
    saveSettings(settings) {
        return this.set('settings', settings);
    }

    getSettings() {
        return this.get('settings', {
            outputFormat: 'png',
            aspectRatio: '3:4',
            resolution: '4K'
        });
    }

    // 生成历史相关
    addToHistory(item) {
        const history = this.getHistory();
        const newItem = {
            ...item,
            id: Date.now(),
            timestamp: new Date().toISOString()
        };

        // 添加到历史记录开头
        history.unshift(newItem);

        // 限制历史记录数量（最多保存50条）
        if (history.length > 50) {
            history.splice(50);
        }

        this.set('history', history);
        return newItem;
    }

    getHistory() {
        return this.get('history', []);
    }

    removeFromHistory(id) {
        const history = this.getHistory();
        const filtered = history.filter(item => item.id !== id);
        this.set('history', filtered);
        return filtered;
    }

    clearHistory() {
        return this.set('history', []);
    }

    // 收藏相关
    addToFavorites(item) {
        const favorites = this.getFavorites();
        const newItem = {
            ...item,
            id: Date.now(),
            timestamp: new Date().toISOString()
        };

        favorites.push(newItem);
        this.set('favorites', favorites);
        return newItem;
    }

    getFavorites() {
        return this.get('favorites', []);
    }

    removeFromFavorites(id) {
        const favorites = this.getFavorites();
        const filtered = favorites.filter(item => item.id !== id);
        this.set('favorites', filtered);
        return filtered;
    }

    // 主题使用统计
    incrementThemeUsage(theme) {
        const stats = this.getThemeStats();
        stats[theme] = (stats[theme] || 0) + 1;
        this.set('theme_stats', stats);
        return stats;
    }

    getThemeStats() {
        return this.get('theme_stats', {});
    }

    // 导出数据
    exportData() {
        try {
            const data = {
                settings: this.getSettings(),
                history: this.getHistory(),
                favorites: this.getFavorites(),
                themeStats: this.getThemeStats(),
                exportTime: new Date().toISOString()
            };

            // 不包含API密钥
            delete data.settings.apiKey;

            const json = JSON.stringify(data, null, 2);
            const blob = new Blob([json], { type: 'application/json' });

            // 创建下载链接
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `kindergarten_poster_data_${new Date().getTime()}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            return true;
        } catch (error) {
            console.error('导出数据失败:', error);
            return false;
        }
    }

    // 导入数据
    async importData(file) {
        return new Promise((resolve, reject) => {
            try {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);

                        // 导入各项数据
                        if (data.settings) {
                            // 保留原有的API密钥
                            const currentApiKey = this.getApiKey();
                            this.saveSettings({ ...data.settings, apiKey: currentApiKey });
                        }

                        if (data.history) {
                            this.set('history', data.history);
                        }

                        if (data.favorites) {
                            this.set('favorites', data.favorites);
                        }

                        if (data.themeStats) {
                            this.set('theme_stats', data.themeStats);
                        }

                        resolve(data);
                    } catch (error) {
                        reject(new Error('数据格式错误'));
                    }
                };

                reader.onerror = () => {
                    reject(new Error('文件读取失败'));
                };

                reader.readAsText(file);
            } catch (error) {
                reject(error);
            }
        });
    }

    // 获取存储使用情况
    getStorageUsage() {
        try {
            let totalSize = 0;
            let itemCount = 0;

            for (let key in localStorage) {
                if (key.startsWith(this.storagePrefix)) {
                    totalSize += localStorage[key].length;
                    itemCount++;
                }
            }

            return {
                totalSize,
                itemCount,
                formattedSize: this.formatBytes(totalSize)
            };
        } catch (error) {
            console.error('获取存储信息失败:', error);
            return { totalSize: 0, itemCount: 0, formattedSize: '0 B' };
        }
    }

    // 格式化字节大小
    formatBytes(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// 创建全局实例
window.storage = new StorageManager();