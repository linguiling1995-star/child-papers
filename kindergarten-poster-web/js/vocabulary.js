// 词汇数据库
const VOCABULARY_DB = {
    "超市": {
        icon: "🏪",
        core: [
            { chinese: "收银员", pinyin: "shōu yín yuán" },
            { chinese: "货架", pinyin: "huò jià" },
            { chinese: "购物车", pinyin: "gòu wù chē" },
            { chinese: "收银台", pinyin: "shōu yín tái" },
            { chinese: "入口", pinyin: "rù kǒu" }
        ],
        items: [
            { chinese: "苹果", pinyin: "píng guǒ" },
            { chinese: "牛奶", pinyin: "niú nǎi" },
            { chinese: "面包", pinyin: "miàn bāo" },
            { chinese: "鸡蛋", pinyin: "jī dàn" },
            { chinese: "香蕉", pinyin: "xiāng jiāo" },
            { chinese: "饼干", pinyin: "bǐng gān" },
            { chinese: "果汁", pinyin: "guǒ zhī" },
            { chinese: "蔬菜", pinyin: "shū cài" }
        ],
        environment: [
            { chinese: "出口", pinyin: "chū kǒu" },
            { chinese: "灯", pinyin: "dēng" },
            { chinese: "墙", pinyin: "qiáng" },
            { chinese: "价格牌", pinyin: "jià gé pái" },
            { chinese: "促销海报", pinyin: "cù xiāo hǎi bào" }
        ]
    },
    "医院": {
        icon: "🏥",
        core: [
            { chinese: "医生", pinyin: "yī shēng" },
            { chinese: "护士", pinyin: "hù shi" },
            { chinese: "病床", pinyin: "bìng chuáng" },
            { chinese: "药箱", pinyin: "yào xiāng" },
            { chinese: "听诊器", pinyin: "tīng zhěn qì" }
        ],
        items: [
            { chinese: "体温计", pinyin: "tǐ wēn jì" },
            { chinese: "针筒", pinyin: "zhēn tǒng" },
            { chinese: "药片", pinyin: "yào piàn" },
            { chinese: "创可贴", pinyin: "chuāng kě tiē" },
            { chinese: "口罩", pinyin: "kǒu zhào" },
            { chinese: "纱布", pinyin: "shā bù" },
            { chinese: "棉签", pinyin: "mián qiān" },
            { chinese: "血压计", pinyin: "xuè yā jì" }
        ],
        environment: [
            { chinese: "候诊室", pinyin: "hòu zhěn shì" },
            { chinese: "挂号处", pinyin: "guà hào chù" },
            { chinese: "药房", pinyin: "yào fáng" },
            { chinese: "急诊", pinyin: "jí zhěn" },
            { chinese: "走廊", pinyin: "zǒu láng" }
        ]
    },
    "公园": {
        icon: "🌳",
        core: [
            { chinese: "小朋友", pinyin: "xiǎo péng yǒu" },
            { chinese: "长椅", pinyin: "cháng yǐ" },
            { chinese: "滑梯", pinyin: "huá tī" },
            { chinese: "秋千", pinyin: "qiū qiān" },
            { chinese: "花坛", pinyin: "huā tán" }
        ],
        items: [
            { chinese: "气球", pinyin: "qì qiú" },
            { chinese: "风筝", pinyin: "fēng zheng" },
            { chinese: "皮球", pinyin: "pí qiú" },
            { chinese: "自行车", pinyin: "zì xíng chē" },
            { chinese: "冰淇淋", pinyin: "bīng qí lín" },
            { chinese: "饮料", pinyin: "yǐn liào" },
            { chinese: "面包", pinyin: "miàn bāo" },
            { chinese: "水果", pinyin: "shuǐ guǒ" }
        ],
        environment: [
            { chinese: "大门", pinyin: "dà mén" },
            { chinese: "小路", pinyin: "xiǎo lù" },
            { chinese: "路灯", pinyin: "lù dēng" },
            { chinese: "草坪", pinyin: "cǎo píng" },
            { chinese: "指示牌", pinyin: "zhǐ shì pái" }
        ]
    },
    "学校": {
        icon: "🏫",
        core: [
            { chinese: "老师", pinyin: "lǎo shī" },
            { chinese: "学生", pinyin: "xué shēng" },
            { chinese: "黑板", pinyin: "hēi bǎn" },
            { chinese: "课桌", pinyin: "kè zhuō" },
            { chinese: "讲台", pinyin: "jiǎng tái" }
        ],
        items: [
            { chinese: "书本", pinyin: "shū běn" },
            { chinese: "铅笔", pinyin: "qiān bǐ" },
            { chinese: "橡皮", pinyin: "xiàng pí" },
            { chinese: "书包", pinyin: "shū bāo" },
            { chinese: "尺子", pinyin: "chǐ zi" },
            { chinese: "蜡笔", pinyin: "là bǐ" },
            { chinese: "地球仪", pinyin: "dì qiú yí" },
            { chinese: "计算器", pinyin: "jì suàn qì" }
        ],
        environment: [
            { chinese: "教室", pinyin: "jiào shì" },
            { chinese: "操场", pinyin: "cāo chǎng" },
            { chinese: "图书馆", pinyin: "tú shū guǎn" },
            { chinese: "食堂", pinyin: "shí táng" },
            { chinese: "校门", pinyin: "xiào mén" }
        ]
    },
    "动物园": {
        icon: "🦁",
        core: [
            { chinese: "猴子", pinyin: "hóu zi" },
            { chinese: "大象", pinyin: "dà xiàng" },
            { chinese: "狮子", pinyin: "shī zi" },
            { chinese: "熊猫", pinyin: "xióng māo" },
            { chinese: "老虎", pinyin: "lǎo hǔ" }
        ],
        items: [
            { chinese: "竹子", pinyin: "zhú zi" },
            { chinese: "肉", pinyin: "ròu" },
            { chinese: "香蕉", pinyin: "xiāng jiāo" },
            { chinese: "苹果", pinyin: "píng guǒ" },
            { chinese: "水", pinyin: "shuǐ" },
            { chinese: "笼子", pinyin: "lóng zi" },
            { chinese: "假山", pinyin: "jiǎ shān" },
            { chinese: "水池", pinyin: "shuǐ chí" }
        ],
        environment: [
            { chinese: "入口", pinyin: "rù kǒu" },
            { chinese: "出口", pinyin: "chū kǒu" },
            { chinese: "指示牌", pinyin: "zhǐ shì pái" },
            { chinese: "围栏", pinyin: "wéi lán" },
            { chinese: "休息区", pinyin: "xiū xi qū" }
        ]
    },
    "家庭": {
        icon: "🏠",
        core: [
            { chinese: "爸爸", pinyin: "bà ba" },
            { chinese: "妈妈", pinyin: "mā ma" },
            { chinese: "孩子", pinyin: "hái zi" },
            { chinese: "沙发", pinyin: "shā fā" },
            { chinese: "餐桌", pinyin: "cān zhuō" }
        ],
        items: [
            { chinese: "电视", pinyin: "diàn shì" },
            { chinese: "冰箱", pinyin: "bīng xiāng" },
            { chinese: "洗衣机", pinyin: "xǐ yī jī" },
            { chinese: "玩具", pinyin: "wán jù" },
            { chinese: "书本", pinyin: "shū běn" },
            { chinese: "水果", pinyin: "shuǐ guǒ" },
            { chinese: "杯子", pinyin: "bēi zi" },
            { chinese: "碗", pinyin: "wǎn" }
        ],
        environment: [
            { chinese: "客厅", pinyin: "kè tīng" },
            { chinese: "卧室", pinyin: "wò shì" },
            { chinese: "厨房", pinyin: "chú fáng" },
            { chinese: "门", pinyin: "mén" },
            { chinese: "窗户", pinyin: "chuāng hù" }
        ]
    },
    "餐厅": {
        icon: "🍽️",
        core: [
            { chinese: "服务员", pinyin: "fú wù yuán" },
            { chinese: "厨师", pinyin: "chú shī" },
            { chinese: "餐桌", pinyin: "cān zhuō" },
            { chinese: "椅子", pinyin: "yǐ zi" },
            { chinese: "菜单", pinyin: "cài dān" }
        ],
        items: [
            { chinese: "米饭", pinyin: "mǐ fàn" },
            { chinese: "面条", pinyin: "miàn tiáo" },
            { chinese: "饺子", pinyin: "jiǎo zi" },
            { chinese: "汤", pinyin: "tāng" },
            { chinese: "筷子", pinyin: "kuài zi" },
            { chinese: "勺子", pinyin: "sháo zi" },
            { chinese: "杯子", pinyin: "bēi zi" },
            { chinese: "盘子", pinyin: "pán zi" }
        ],
        environment: [
            { chinese: "大门", pinyin: "dà mén" },
            { chinese: "厨房", pinyin: "chú fáng" },
            { chinese: "洗手间", pinyin: "xǐ shǒu jiān" },
            { chinese: "收银台", pinyin: "shōu yín tái" },
            { chinese: "装饰灯", pinyin: "zhuāng shì dēng" }
        ]
    },
    "交通工具": {
        icon: "🚗",
        core: [
            { chinese: "汽车", pinyin: "qì chē" },
            { chinese: "公交车", pinyin: "gōng jiāo chē" },
            { chinese: "自行车", pinyin: "zì xíng chē" },
            { chinese: "地铁", pinyin: "dì tiě" },
            { chinese: "火车", pinyin: "huǒ chē" }
        ],
        items: [
            { chinese: "轮子", pinyin: "lún zi" },
            { chinese: "方向盘", pinyin: "fāng xiàng pán" },
            { chinese: "座位", pinyin: "zuò wèi" },
            { chinese: "车票", pinyin: "chē piào" },
            { chinese: "站牌", pinyin: "zhàn pái" },
            { chinese: "路灯", pinyin: "lù dēng" },
            { chinese: "红绿灯", pinyin: "hóng lǜ dēng" },
            { chinese: "马路", pinyin: "mǎ lù" }
        ],
        environment: [
            { chinese: "车站", pinyin: "chē zhàn" },
            { chinese: "站台", pinyin: "zhàn tái" },
            { chinese: "马路", pinyin: "mǎ lù" },
            { chinese: "人行道", pinyin: "rén xíng dào" },
            { chinese: "隧道", pinyin: "suì dào" }
        ]
    }
};

// 提示词模板
class PromptGenerator {
    constructor() {
        this.themes = Object.keys(VOCABULARY_DB);
    }

    getAvailableThemes() {
        return this.themes;
    }

    getThemeInfo(theme) {
        return VOCABULARY_DB[theme];
    }

    formatVocabularyList(vocabList) {
        return vocabList.map(item => `${item.pinyin} ${item.chinese}`).join('\n');
    }

    generatePrompt(theme, title) {
        const themeData = VOCABULARY_DB[theme];
        if (!themeData) {
            throw new Error(`主题 "${theme}" 不存在`);
        }

        // 格式化各类词汇
        const coreVocabs = this.formatVocabularyList(themeData.core);
        const itemsVocabs = this.formatVocabularyList(themeData.items);
        const environmentVocabs = this.formatVocabularyList(themeData.environment);

        return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreVocabs}

**2. 常见物品/工具：**
${itemsVocabs}

**3. 环境与装饰：**
${environmentVocabs}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    generateSimplePrompt(theme, title) {
        const themeData = VOCABULARY_DB[theme];
        if (!themeData) {
            throw new Error(`主题 "${theme}" 不存在`);
        }

        // 合并所有词汇
        const allVocabs = [
            ...themeData.core,
            ...themeData.items,
            ...themeData.environment
        ];

        const vocabText = allVocabs
            .map(item => `${item.pinyin} ${item.chinese}`)
            .join(', ');

        return `儿童识字小报《${title}》，${theme}主题，竖版A4。画面包含：${vocabText}。每个物体都有拼音和汉字标签。卡通插画风格，色彩鲜艳，适合5-9岁儿童学习。8K高清，细节丰富。`;
    }
}