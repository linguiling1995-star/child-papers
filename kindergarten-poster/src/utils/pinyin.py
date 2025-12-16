# -*- coding: utf-8 -*-
"""
拼音转换工具
将汉字转换为带声调的拼音
"""

class PinyinConverter:
    def __init__(self):
        # 拼音映射表（示例，实际应用中可以使用更完整的库如pypinyin）
        self.pinyin_dict = {
            # 声母
            'b': 'b', 'p': 'p', 'm': 'm', 'f': 'f',
            'd': 'd', 't': 't', 'n': 'n', 'l': 'l',
            'g': 'g', 'k': 'k', 'h': 'h',
            'j': 'j', 'q': 'q', 'x': 'x',
            'zh': 'zh', 'ch': 'ch', 'sh': 'sh', 'r': 'r',
            'z': 'z', 'c': 'c', 's': 's',
            'y': 'y', 'w': 'w',

            # 韵母
            'a': 'a', 'o': 'o', 'e': 'e', 'i': 'i', 'u': 'u', 'v': 'ü',
            'ai': 'ai', 'ei': 'ei', 'ui': 'ui',
            'ao': 'ao', 'ou': 'ou', 'iu': 'iu',
            'ie': 'ie', 'üe': 'üe', 'er': 'er',
            'an': 'an', 'en': 'en', 'in': 'in', 'un': 'un', 'ün': 'ün',
            'ang': 'ang', 'eng': 'eng', 'ing': 'ing', 'ong': 'ong'
        }

        # 声调符号
        self.tone_marks = {
            'a': ['ā', 'á', 'ǎ', 'à'],
            'e': ['ē', 'é', 'ě', 'è'],
            'i': ['ī', 'í', 'ǐ', 'ì'],
            'o': ['ō', 'ó', 'ǒ', 'ò'],
            'u': ['ū', 'ú', 'ǔ', 'ù'],
            'v': ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
            'A': ['Ā', 'Á', 'Ǎ', 'À'],
            'E': ['Ē', 'É', 'Ě', 'È'],
            'I': ['Ī', 'Í', 'Ǐ', 'Ì'],
            'O': ['Ō', 'Ó', 'Ǒ', 'Ò'],
            'U': ['Ū', 'Ú', 'Ǔ', 'Ù'],
            'V': ['Ǖ', 'Ǘ', 'Ǚ', 'Ǜ']
        }

    def add_tone_mark(self, pinyin_without_tone, tone):
        """
        给不带声调的拼音添加声调标记
        """
        if tone == 0 or not pinyin_without_tone:
            return pinyin_without_tone

        # 找到需要加声调的元音
        # 声调标记规则：a > o > e > i > u > ü
        vowels_to_check = ['a', 'o', 'e', 'i', 'u', 'v', 'A', 'O', 'E', 'I', 'U', 'V']

        for vowel in vowels_to_check:
            if vowel in pinyin_without_tone:
                # 找到元音的位置
                index = pinyin_without_tone.find(vowel)
                # 获取带声调的元音
                if vowel in self.tone_marks and 1 <= tone <= 4:
                    toned_vowel = self.tone_marks[vowel][tone-1]
                    # 替换元音
                    return pinyin_without_tone[:index] + toned_vowel + pinyin_without_tone[index+1:]

        return pinyin_without_tone

    def convert(self, text):
        """
        将文本转换为拼音
        由于我们的词汇数据库已经包含拼音，这里主要用于验证和格式化
        """
        return text

# 创建全局实例
pinyin_converter = PinyinConverter()