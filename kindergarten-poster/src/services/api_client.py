# -*- coding: utf-8 -*-
"""
Nano Banana Pro API 客户端
用于调用API生成儿童识字小报图片
"""

import json
import time
import requests
import os
from typing import Dict, Optional, List


class NanoBananaClient:
    def __init__(self, api_key: str = None, config_path: str = None):
        """
        初始化API客户端

        Args:
            api_key: API密钥
            config_path: 配置文件路径
        """
        self.base_url = "https://api.kie.ai/api/v1"
        self.headers = {}

        # 获取API密钥
        if api_key:
            self.api_key = api_key
        elif config_path:
            self.load_config(config_path)
        else:
            # 尝试从环境变量获取
            self.api_key = os.getenv('NANO_BANANA_API_KEY')
            if not self.api_key:
                # 从默认配置文件获取
                current_dir = os.path.dirname(os.path.abspath(__file__))
                default_config = os.path.join(current_dir, '..', '..', 'config', 'settings.json')
                if os.path.exists(default_config):
                    self.load_config(default_config)

        if self.api_key:
            self.headers['Authorization'] = f'Bearer {self.api_key}'
        else:
            raise ValueError("API密钥未设置。请通过参数、配置文件或环境变量NANO_BANANA_API_KEY提供。")

    def load_config(self, config_path: str):
        """
        从配置文件加载设置

        Args:
            config_path: 配置文件路径
        """
        with open(config_path, 'r', encoding='utf-8') as f:
            config = json.load(f)
            self.api_key = config.get('api_key')

    def create_task(self,
                   prompt: str,
                   aspect_ratio: str = "3:4",
                   resolution: str = "4K",
                   output_format: str = "png",
                   callback_url: str = None) -> str:
        """
        创建图片生成任务

        Args:
            prompt: 提示词
            aspect_ratio: 宽高比 (1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, auto)
            resolution: 分辨率 (1K, 2K, 4K)
            output_format: 输出格式 (png, jpg)
            callback_url: 回调URL（可选）

        Returns:
            任务ID
        """
        url = f"{self.base_url}/jobs/createTask"

        data = {
            "model": "nano-banana-pro",
            "input": {
                "prompt": prompt,
                "image_input": [],
                "aspect_ratio": aspect_ratio,
                "resolution": resolution,
                "output_format": output_format
            }
        }

        # 添加回调URL（如果提供）
        if callback_url:
            data["callBackUrl"] = callback_url

        try:
            response = requests.post(url, headers=self.headers, json=data)
            response.raise_for_status()

            result = response.json()
            if result.get('code') == 200:
                return result.get('data', {}).get('taskId')
            else:
                raise Exception(f"API错误: {result.get('msg', '未知错误')}")
        except requests.exceptions.RequestException as e:
            raise Exception(f"请求失败: {str(e)}")

    def query_task(self, task_id: str) -> Dict:
        """
        查询任务状态

        Args:
            task_id: 任务ID

        Returns:
            任务信息字典
        """
        url = f"{self.base_url}/jobs/recordInfo"
        params = {"taskId": task_id}

        try:
            response = requests.get(url, headers=self.headers, params=params)
            response.raise_for_status()

            result = response.json()
            if result.get('code') == 200:
                return result.get('data', {})
            else:
                raise Exception(f"API错误: {result.get('msg', '未知错误')}")
        except requests.exceptions.RequestException as e:
            raise Exception(f"请求失败: {str(e)}")

    def wait_for_completion(self,
                           task_id: str,
                           max_wait_time: int = 300,
                           poll_interval: int = 5) -> Dict:
        """
        等待任务完成

        Args:
            task_id: 任务ID
            max_wait_time: 最大等待时间（秒）
            poll_interval: 轮询间隔（秒）

        Returns:
            完成的任务信息
        """
        start_time = time.time()

        while time.time() - start_time < max_wait_time:
            task_info = self.query_task(task_id)
            state = task_info.get('state', 'waiting')

            if state == 'success':
                return task_info
            elif state == 'fail':
                raise Exception(f"任务失败: {task_info.get('failMsg', '未知错误')}")

            # 显示进度
            print(f"任务状态: {state}, 等待中...")
            time.sleep(poll_interval)

        raise TimeoutError(f"任务超时，已等待 {max_wait_time} 秒")

    def download_image(self, image_url: str, output_path: str) -> str:
        """
        下载生成的图片

        Args:
            image_url: 图片URL
            output_path: 输出路径（文件或目录）

        Returns:
            保存的文件路径
        """
        # 如果是目录，生成文件名
        if os.path.isdir(output_path):
            # 从URL提取文件扩展名
            ext = os.path.splitext(image_url.split('?')[0])[-1]
            if not ext:
                ext = '.png'  # 默认扩展名
            filename = f"poster_{int(time.time())}{ext}"
            output_path = os.path.join(output_path, filename)

        try:
            response = requests.get(image_url, stream=True)
            response.raise_for_status()

            with open(output_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)

            return output_path
        except requests.exceptions.RequestException as e:
            raise Exception(f"下载失败: {str(e)}")

    def generate_poster(self,
                       prompt: str,
                       output_dir: str = None,
                       aspect_ratio: str = "3:4",
                       resolution: str = "4K",
                       wait_for_completion: bool = True) -> str:
        """
        生成完整的识字小报

        Args:
            prompt: 提示词
            output_dir: 输出目录
            aspect_ratio: 宽高比
            resolution: 分辨率
            wait_for_completion: 是否等待完成

        Returns:
            图片文件路径或任务ID
        """
        # 创建任务
        task_id = self.create_task(
            prompt=prompt,
            aspect_ratio=aspect_ratio,
            resolution=resolution
        )
        print(f"创建任务成功，任务ID: {task_id}")

        if not wait_for_completion:
            return task_id

        # 等待任务完成
        print("等待任务完成...")
        task_info = self.wait_for_completion(task_id)
        print("任务完成！")

        # 解析结果
        result_json = json.loads(task_info.get('resultJson', '{}'))
        result_urls = result_json.get('resultUrls', [])

        if not result_urls:
            raise Exception("未获取到图片URL")

        # 设置输出目录
        if not output_dir:
            output_dir = os.path.join(os.getcwd(), 'output')

        # 创建输出目录
        os.makedirs(output_dir, exist_ok=True)

        # 下载图片
        image_url = result_urls[0]
        print(f"下载图片: {image_url}")
        saved_path = self.download_image(image_url, output_dir)
        print(f"图片已保存到: {saved_path}")

        return saved_path


# 测试代码
if __name__ == '__main__':
    # 注意：运行测试前需要设置API密钥
    # 方法1：环境变量
    # export NANO_BANANA_API_KEY="your_api_key_here"

    # 方法2：创建配置文件 config/settings.json
    # {"api_key": "your_api_key_here"}

    try:
        client = NanoBananaClient()

        # 测试生成
        test_prompt = "儿童识字小报《走进超市》，卡通插画风格"

        # 仅创建任务，不等待
        # task_id = client.create_task(test_prompt)
        # print(f"任务ID: {task_id}")

        # 生成并等待完成
        # saved_path = client.generate_poster(test_prompt)
        # print(f"生成成功: {saved_path}")

    except Exception as e:
        print(f"错误: {str(e)}")
        print("请确保已设置正确的API密钥")