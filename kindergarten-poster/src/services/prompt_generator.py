# -*- coding: utf-8 -*-
"""
儿童识字小报提示词生成器
根据主题和标题生成完整的AI绘图提示词
"""

import json
import os
from typing import Dict, List, Tuple

class PromptGenerator:
    def __init__(self, vocabulary_path: str = None):
        """
        初始化提示词生成器

        Args:
            vocabulary_path: 词汇数据库路径
        """
        if vocabulary_path is None:
            # 获取当前文件的目录
            current_dir = os.path.dirname(os.path.abspath(__file__))
            vocabulary_path = os.path.join(current_dir, '..', 'data', 'vocabulary.json')

        # 加载词汇数据库
        with open(vocabulary_path, 'r', encoding='utf-8') as f:
            self.vocabulary_db = json.load(f)

        # 获取所有可用的主题
        self.available_themes = list(self.vocabulary_db.keys())

    def get_available_themes(self) -> List[str]:
        """
        获取所有可用的主题
        """
        return self.available_themes

    def get_vocabulary_for_theme(self, theme: str) -> Dict[str, List[Tuple[str, str]]]:
        """
        获取指定主题的词汇

        Args:
            theme: 主题名称

        Returns:
            包含三类词汇的字典
        """
        if theme not in self.vocabulary_db:
            raise ValueError(f"主题 '{theme}' 不存在。可用主题: {', '.join(self.available_themes)}")

        theme_data = self.vocabulary_db[theme]

        # 转换格式：(chinese, pinyin)
        result = {
            'core': [(item['chinese'], item['pinyin']) for item in theme_data['core']],
            'items': [(item['chinese'], item['pinyin']) for item in theme_data['items']],
            'environment': [(item['chinese'], item['pinyin']) for item in theme_data['environment']]
        }

        return result

    def format_vocabulary_list(self, vocab_list: List[Tuple[str, str]]) -> str:
        """
        格式化词汇列表，每行一个词汇

        Args:
            vocab_list: 词汇列表，每个元素是 (chinese, pinyin)

        Returns:
            格式化后的字符串
        """
        formatted_items = []
        for chinese, pinyin in vocab_list:
            formatted_items.append(f"{pinyin} {chinese}")
        return '\n'.join(formatted_items)

    def generate_prompt(self, theme: str, title: str) -> str:
        """
        生成完整的提示词

        Args:
            theme: 主题/场景
            title: 小报标题

        Returns:
            完整的Markdown格式提示词
        """
        # 获取词汇
        vocabulary = self.get_vocabulary_for_theme(theme)

        # 格式化各类词汇
        core_vocabs = self.format_vocabulary_list(vocabulary['core'])
        items_vocabs = self.format_vocabulary_list(vocabulary['items'])
        environment_vocabs = self.format_vocabulary_list(vocabulary['environment'])

        # 生成提示词模板
        prompt_template = f"""请生成一张儿童识字小报《{theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{core_vocabs}

**2. 常见物品/工具：**
{items_vocabs}

**3. 环境与装饰：**
{environment_vocabs}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines."""

        return prompt_template

    def generate_prompt_only(self, theme: str, title: str) -> str:
        """
        只生成提示词文本，不包含Markdown格式
        """
        # 获取词汇
        vocabulary = self.get_vocabulary_for_theme(theme)

        # 合并所有词汇
        all_vocabs = []
        all_vocabs.extend(vocabulary['core'])
        all_vocabs.extend(vocabulary['items'])
        all_vocabs.extend(vocabulary['environment'])

        # 生成简化的提示词
        vocab_text = ', '.join([f"{pinyin} {chinese}" for chinese, pinyin in all_vocabs])

        prompt = f"""儿童识字小报《{title}》，{theme}主题，竖版A4。画面包含：{vocab_text}。每个物体都有拼音和汉字标签。卡通插画风格，色彩鲜艳，适合5-9岁儿童学习。8K高清，细节丰富。"""

        return prompt


# 测试代码
if __name__ == '__main__':
    generator = PromptGenerator()

    # 测试生成超市主题的提示词
    theme = "超市"
    title = "走进超市"

    print(f"可用主题: {', '.join(generator.get_available_themes())}")
    print("\n生成的提示词:")
    print("-" * 50)
    prompt = generator.generate_prompt(theme, title)
    print(prompt)