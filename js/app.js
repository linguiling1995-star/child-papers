// 主应用程序
class PosterApp {
    constructor() {
        this.promptGenerator = new PromptGenerator();
        this.apiClient = null;
        this.currentTheme = '';
        this.currentTitle = '';

        this.init();
    }

    // 初始化
    init() {
        this.bindEvents();
        this.loadSettings();
        this.renderThemes();
        this.renderHistory();
        this.checkApiKey();
    }

    // 绑定事件
    bindEvents() {
        // 设置按钮
        document.getElementById('settingsBtn').addEventListener('click', () => this.showSettings());
        document.getElementById('closeSettings').addEventListener('click', () => this.hideSettings());
        document.getElementById('cancelSettings').addEventListener('click', () => this.hideSettings());
        document.getElementById('saveSettings').addEventListener('click', () => this.saveSettings());

        // 表单提交
        document.getElementById('createForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleGenerate();
        });

        // 预览按钮
        document.getElementById('previewBtn').addEventListener('click', () => this.handlePreview());

        // 复制提示词
        document.getElementById('copyPromptBtn').addEventListener('click', () => this.copyPrompt());

        // 下载按钮
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadImage());

        // 创建新小报
        document.getElementById('newPosterBtn').addEventListener('click', () => this.createNewPoster());

        // 点击模态框背景关闭
        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') {
                this.hideSettings();
            }
        });
    }

    // 检查API密钥
    checkApiKey() {
        const apiKey = storage.getApiKey();
        if (!apiKey) {
            document.getElementById('apiWarning').style.display = 'flex';
        } else {
            document.getElementById('apiWarning').style.display = 'none';
            this.apiClient = new NanoBananaClient(apiKey);
        }
    }

    // 显示设置弹窗
    showSettings() {
        const modal = document.getElementById('settingsModal');
        const apiKeyInput = document.getElementById('apiKey');
        const outputFormatSelect = document.getElementById('outputFormat');

        // 加载当前设置
        const settings = storage.getSettings();
        apiKeyInput.value = storage.getApiKey();
        outputFormatSelect.value = settings.outputFormat || 'png';

        modal.classList.add('show');
    }

    // 隐藏设置弹窗
    hideSettings() {
        const modal = document.getElementById('settingsModal');
        modal.classList.remove('show');
    }

    // 保存设置
    saveSettings() {
        const apiKey = document.getElementById('apiKey').value.trim();
        const outputFormat = document.getElementById('outputFormat').value;

        if (!apiKey) {
            alert('请输入API密钥');
            return;
        }

        // 保存API密钥
        storage.saveApiKey(apiKey);

        // 保存其他设置
        const settings = storage.getSettings();
        settings.outputFormat = outputFormat;
        storage.saveSettings(settings);

        // 更新API客户端
        this.apiClient = new NanoBananaClient(apiKey);

        // 隐藏警告
        document.getElementById('apiWarning').style.display = 'none';

        // 关闭弹窗
        this.hideSettings();

        // 显示成功提示
        this.showToast('设置已保存', 'success');
    }

    // 加载设置
    loadSettings() {
        const settings = storage.getSettings();
        const aspectRatioSelect = document.getElementById('aspectRatio');
        const resolutionSelect = document.getElementById('resolution');

        aspectRatioSelect.value = settings.aspectRatio || '3:4';
        resolutionSelect.value = settings.resolution || '4K';
    }

    // 渲染主题选择
    renderThemes() {
        const themeGrid = document.getElementById('themeGrid');
        const themes = this.promptGenerator.getAvailableThemes();

        themeGrid.innerHTML = themes.map(theme => {
            const themeInfo = this.promptGenerator.getThemeInfo(theme);
            return `
                <div class="theme-card" data-theme="${theme}">
                    <div class="theme-icon">${themeInfo.icon}</div>
                    <div class="theme-name">${theme}</div>
                </div>
            `;
        }).join('');

        // 绑定点击事件
        themeGrid.querySelectorAll('.theme-card').forEach(card => {
            card.addEventListener('click', () => {
                this.selectTheme(card.dataset.theme);
            });
        });
    }

    // 选择主题
    selectTheme(theme) {
        // 更新选中状态
        document.querySelectorAll('.theme-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.querySelector(`.theme-card[data-theme="${theme}"]`).classList.add('selected');

        // 保存选中的主题
        this.currentTheme = theme;
        document.getElementById('selectedTheme').value = theme;

        // 生成默认标题
        const defaultTitles = {
            '超市': '走进超市',
            '医院': '快乐医院',
            '公园': '美丽的公园',
            '学校': '我们的学校',
            '动物园': '动物世界',
            '家庭': '温馨的家',
            '餐厅': '美味餐厅',
            '交通工具': '交通大发现'
        };

        const titleInput = document.getElementById('posterTitle');
        if (!titleInput.value) {
            titleInput.value = defaultTitles[theme] || `有趣的${theme}`;
        }
    }

    // 预览提示词
    handlePreview() {
        const theme = this.currentTheme || document.querySelector('.theme-card.selected')?.dataset.theme;
        const title = document.getElementById('posterTitle').value.trim();

        if (!theme) {
            this.showToast('请选择主题', 'warning');
            return;
        }

        if (!title) {
            this.showToast('请输入标题', 'warning');
            return;
        }

        // 生成提示词
        const prompt = this.promptGenerator.generatePrompt(theme, title);

        // 显示预览
        document.getElementById('previewText').textContent = prompt;
        document.getElementById('previewSection').style.display = 'block';

        // 滚动到预览区域
        document.getElementById('previewSection').scrollIntoView({ behavior: 'smooth' });
    }

    // 复制提示词
    copyPrompt() {
        const promptText = document.getElementById('previewText').textContent;

        navigator.clipboard.writeText(promptText).then(() => {
            this.showToast('提示词已复制到剪贴板', 'success');
        }).catch(() => {
            // 降级方案
            const textarea = document.createElement('textarea');
            textarea.value = promptText;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast('提示词已复制到剪贴板', 'success');
        });
    }

    // 处理生成
    async handleGenerate() {
        const theme = this.currentTheme || document.querySelector('.theme-card.selected')?.dataset.theme;
        const title = document.getElementById('posterTitle').value.trim();

        if (!theme) {
            this.showToast('请选择主题', 'warning');
            return;
        }

        if (!title) {
            this.showToast('请输入标题', 'warning');
            return;
        }

        if (!this.apiClient) {
            this.showToast('请先设置API密钥', 'warning');
            this.showSettings();
            return;
        }

        // 获取参数
        const aspectRatio = document.getElementById('aspectRatio').value;
        const resolution = document.getElementById('resolution').value;
        const settings = storage.getSettings();

        // 生成提示词
        const prompt = this.promptGenerator.generatePrompt(theme, title);

        // 显示进度
        this.showProgress();

        try {
            // 调用API生成
            const result = await this.apiClient.generatePoster(prompt, {
                aspectRatio,
                resolution,
                outputFormat: settings.outputFormat,
                onProgress: (progress) => {
                    this.updateProgress(progress);
                }
            });

            // 显示结果
            this.showResult(result);

            // 保存到历史
            storage.addToHistory({
                theme,
                title,
                prompt,
                imageUrl: result.imageUrl,
                aspectRatio,
                resolution,
                outputFormat: settings.outputFormat
            });

            // 更新主题统计
            storage.incrementThemeUsage(theme);

            // 刷新历史记录
            this.renderHistory();

        } catch (error) {
            this.showToast(`生成失败: ${error.message}`, 'error');
            this.hideProgress();
        }
    }

    // 显示进度
    showProgress() {
        // 隐藏其他区域
        document.getElementById('previewSection').style.display = 'none';
        document.getElementById('resultSection').style.display = 'none';

        // 显示进度区域
        document.getElementById('progressSection').style.display = 'block';

        // 滚动到进度区域
        document.getElementById('progressSection').scrollIntoView({ behavior: 'smooth' });
    }

    // 更新进度
    updateProgress(progress) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        progressText.textContent = progress.message;

        if (progress.progress) {
            progressFill.style.width = `${progress.progress}%`;
        } else {
            // 动画效果
            progressFill.style.width = '50%';
        }
    }

    // 隐藏进度
    hideProgress() {
        document.getElementById('progressSection').style.display = 'none';
    }

    // 显示结果
    showResult(result) {
        // 隐藏进度
        this.hideProgress();

        // 设置图片
        document.getElementById('resultImage').src = result.imageUrl;

        // 显示结果区域
        document.getElementById('resultSection').style.display = 'block';

        // 滚动到结果区域
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    // 下载图片
    downloadImage() {
        const imageUrl = document.getElementById('resultImage').src;
        const title = document.getElementById('posterTitle').value.trim() || '识字小报';

        this.apiClient.downloadImage(imageUrl, `${title}.png`);
        this.showToast('图片已开始下载', 'success');
    }

    // 创建新小报
    createNewPoster() {
        // 重置表单
        document.getElementById('createForm').reset();
        document.querySelectorAll('.theme-card').forEach(card => {
            card.classList.remove('selected');
        });

        // 隐藏结果和预览
        document.getElementById('resultSection').style.display = 'none';
        document.getElementById('previewSection').style.display = 'none';

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // 重置当前选中的主题
        this.currentTheme = '';
    }

    // 渲染历史记录
    renderHistory() {
        const historyGrid = document.getElementById('historyGrid');
        const history = storage.getHistory();

        if (history.length === 0) {
            historyGrid.innerHTML = `
                <div class="history-empty" id="historyEmpty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                    <p>暂无生成历史</p>
                </div>
            `;
            return;
        }

        historyGrid.innerHTML = history.slice(0, 12).map(item => `
            <div class="history-item" data-id="${item.id}">
                <img src="${item.imageUrl}" alt="${item.title}" loading="lazy">
                <div class="history-info">
                    <div class="history-title">${item.title}</div>
                    <div class="history-date">${new Date(item.timestamp).toLocaleDateString()}</div>
                </div>
            </div>
        `).join('');

        // 绑定点击事件
        historyGrid.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.id);
                const historyItem = history.find(h => h.id === id);
                if (historyItem) {
                    this.showHistoryItem(historyItem);
                }
            });
        });
    }

    // 显示历史记录项
    showHistoryItem(item) {
        // 设置图片
        document.getElementById('resultImage').src = item.imageUrl;

        // 填充表单
        document.getElementById('posterTitle').value = item.title;
        this.selectTheme(item.theme);

        // 设置参数
        document.getElementById('aspectRatio').value = item.aspectRatio || '3:4';
        document.getElementById('resolution').value = item.resolution || '4K';

        // 隐藏其他区域
        document.getElementById('previewSection').style.display = 'none';
        document.getElementById('progressSection').style.display = 'none';

        // 显示结果区域
        document.getElementById('resultSection').style.display = 'block';

        // 滚动到结果区域
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    // 显示提示信息
    showToast(message, type = 'info') {
        // 创建提示元素
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;

        // 添加到页面
        document.body.appendChild(toast);

        // 显示动画
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // 自动隐藏
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
}

// 添加提示框样式
const toastStyles = `
    .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 24px;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    }

    .toast.show {
        transform: translateX(0);
    }

    .toast-success {
        background: #10b981;
    }

    .toast-warning {
        background: #f59e0b;
    }

    .toast-error {
        background: #ef4444;
    }

    .toast-info {
        background: #3b82f6;
    }
`;

// 添加样式到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = toastStyles;
document.head.appendChild(styleSheet);

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PosterApp();
});