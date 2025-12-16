// Nano Banana Pro API 客户端
class NanoBananaClient {
    constructor(apiKey) {
        this.baseURL = 'https://api.kie.ai/api/v1';
        this.apiKey = apiKey;
    }

    // 设置API密钥
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    // 获取请求头
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        };
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const {
            aspectRatio = '3:4',
            resolution = '4K',
            outputFormat = 'png'
        } = options;

        const response = await fetch(`${this.baseURL}/jobs/createTask`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify({
                model: 'nano-banana-pro',
                input: {
                    prompt: prompt,
                    image_input: [],
                    aspect_ratio: aspectRatio,
                    resolution: resolution,
                    output_format: outputFormat
                }
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.msg || '请求失败');
        }

        const result = await response.json();
        if (result.code !== 200) {
            throw new Error(result.msg || 'API返回错误');
        }

        return result.data.taskId;
    }

    // 查询任务状态
    async queryTask(taskId) {
        const response = await fetch(`${this.baseURL}/jobs/recordInfo?taskId=${taskId}`, {
            method: 'GET',
            headers: this.getHeaders()
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.msg || '请求失败');
        }

        const result = await response.json();
        if (result.code !== 200) {
            throw new Error(result.msg || 'API返回错误');
        }

        return result.data;
    }

    // 轮询任务直到完成
    async waitForCompletion(taskId, options = {}) {
        const {
            maxWaitTime = 300000, // 5分钟
            pollInterval = 3000,  // 3秒
            onProgress = null
        } = options;

        const startTime = Date.now();

        while (Date.now() - startTime < maxWaitTime) {
            const taskInfo = await this.queryTask(taskId);

            // 调用进度回调
            if (onProgress) {
                onProgress(taskInfo);
            }

            if (taskInfo.state === 'success') {
                return taskInfo;
            } else if (taskInfo.state === 'fail') {
                throw new Error(taskInfo.failMsg || '任务失败');
            }

            // 等待后继续轮询
            await new Promise(resolve => setTimeout(resolve, pollInterval));
        }

        throw new Error('任务超时');
    }

    // 下载图片
    async downloadImage(imageUrl, filename) {
        try {
            const response = await fetch(imageUrl);
            if (!response.ok) {
                throw new Error('下载失败');
            }

            const blob = await response.blob();

            // 创建下载链接
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename || `poster_${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);

            return true;
        } catch (error) {
            console.error('下载失败:', error);
            throw error;
        }
    }

    // 生成完整的识字小报
    async generatePoster(prompt, options = {}) {
        const {
            aspectRatio = '3:4',
            resolution = '4K',
            outputFormat = 'png',
            onProgress = null
        } = options;

        if (!this.apiKey) {
            throw new Error('API密钥未设置');
        }

        try {
            // 第一步：创建任务
            if (onProgress) {
                onProgress({ stage: 'create', message: '正在创建生成任务...' });
            }

            const taskId = await this.createTask(prompt, {
                aspectRatio,
                resolution,
                outputFormat
            });

            // 第二步：等待任务完成
            const taskInfo = await this.waitForCompletion(taskId, {
                onProgress: (info) => {
                    if (onProgress) {
                        let message = '正在生成中...';
                        if (info.state === 'waiting') {
                            message = '任务排队中，请稍候...';
                        } else if (info.state === 'processing') {
                            message = '正在生成图片，请耐心等待...';
                        }

                        onProgress({
                            stage: 'process',
                            state: info.state,
                            message,
                            progress: info.progress || 50
                        });
                    }
                }
            });

            // 解析结果
            const resultJson = JSON.parse(taskInfo.resultJson || '{}');
            const resultUrls = resultJson.resultUrls || [];

            if (resultUrls.length === 0) {
                throw new Error('未获取到生成的图片');
            }

            // 第三步：返回结果
            if (onProgress) {
                onProgress({
                    stage: 'complete',
                    message: '生成完成！',
                    imageUrl: resultUrls[0],
                    taskInfo
                });
            }

            return {
                success: true,
                imageUrl: resultUrls[0],
                taskId,
                taskInfo
            };

        } catch (error) {
            if (onProgress) {
                onProgress({
                    stage: 'error',
                    message: error.message || '生成失败'
                });
            }
            throw error;
        }
    }

    // 测试API连接
    async testConnection() {
        if (!this.apiKey) {
            throw new Error('API密钥未设置');
        }

        try {
            // 使用一个简单的测试请求
            const testPrompt = '测试：一个简单的苹果';
            const taskId = await this.createTask(testPrompt);

            // 立即查询（不需要等待完成）
            await this.queryTask(taskId);

            return { success: true, message: 'API连接正常' };
        } catch (error) {
            throw new Error(`API连接失败: ${error.message}`);
        }
    }
}

// 导出为全局变量
window.NanoBananaClient = NanoBananaClient;