# 儿童识字小报生成器

一个基于AI的儿童识字小报生成工具，专为5-9岁儿童设计，可以自动生成包含中文词汇和拼音的精美学习小报。

## 功能特点

- 🎨 支持10+常见主题场景（超市、医院、公园、学校等）
- 🔤 自动生成15-20个相关中文词汇，包含拼音标注
- 🖼️ 高质量卡通插画风格，色彩鲜艳
- 📱 支持多种尺寸和分辨率
- ⚡ 简单易用的命令行界面
- 🚀 支持批量生成

## 安装

### 1. 克隆项目

```bash
git clone <repository-url>
cd kindergarten-poster
```

### 2. 安装依赖

```bash
pip install -r requirements.txt
```

### 3. 配置API密钥

从 [Kie AI](https://kie.ai/api-key) 获取API密钥，然后选择以下任一方式配置：

#### 方式一：创建配置文件

```bash
cp config/settings.json.example config/settings.json
```

编辑 `config/settings.json`，将 `your_api_key_here` 替换为你的实际API密钥：

```json
{
  "api_key": "你的实际API密钥"
}
```

#### 方式二：使用环境变量

```bash
export NANO_BANANA_API_KEY="你的实际API密钥"
```

## 使用方法

### 交互式模式（推荐）

```bash
python src/main.py
```

运行后会显示友好的交互界面，引导你：
1. 选择主题
2. 输入标题
3. 预览生成的提示词
4. 选择生成参数
5. 开始生成并自动下载

### 命令行模式

```bash
# 生成单个识字小报
python src/main.py --theme "超市" --title "走进超市"

# 只生成提示词，不调用API
python src/main.py --theme "公园" --title "美丽的公园" --prompt-only

# 指定输出目录
python src/main.py --theme "医院" --title "快乐医院" --output "./posters"
```

### 批量生成模式

1. 创建批量任务文件 `batch.json`：

```json
[
  ["超市", "走进超市"],
  ["医院", "快乐医院"],
  ["公园", "美丽的公园"],
  ["学校", "我们的学校"]
]
```

2. 运行批量生成：

```bash
python src/main.py --batch batch.json
```

## 支持的主题

- 超市 - 购物场景，包含收银、货架、商品等
- 医院 - 医疗场景，包含医生、护士、医疗用品等
- 公园 - 休闲场景，包含游乐设施、自然景物等
- 学校 - 教育场景，包含教室、学习用品等
- 动物园 - 动物场景，包含各种动物和园区设施
- 家庭 - 家庭场景，包含家具、家庭成员等
- 餐厅 - 餐饮场景，包含食物、餐具等
- 交通工具 - 交通场景，包含各种车辆和道路设施

## 项目结构

```
kindergarten-poster/
├── src/
│   ├── data/
│   │   └── vocabulary.json      # 场景词汇数据库
│   ├── services/
│   │   ├── prompt_generator.py  # 提示词生成器
│   │   └── api_client.py        # Nano Banana Pro API客户端
│   ├── utils/
│   │   └── pinyin.py            # 拼音转换工具
│   └── main.py                  # 主程序入口
├── output/                      # 生成的图片存储目录
├── config/
│   ├── settings.json.example    # 配置文件模板
│   └── settings.json            # 实际配置文件（需创建）
├── requirements.txt             # Python依赖
└── README.md                    # 项目说明
```

## 输出说明

生成的识字小报具有以下特点：

- **格式**：竖版A4比例，适合打印
- **内容**：顶部标题 + 中心场景插画 + 词汇标注
- **标注**：每个物体都有两行标签（拼音+汉字）
- **风格**：卡通插画风格，色彩鲜艳，适合儿童
- **分辨率**：支持1K、2K、4K，默认4K高清

## 注意事项

1. 确保有稳定的网络连接
2. 生成单个图片通常需要30-60秒
3. 4K分辨率会消耗更多的API配额
4. 生成的图片会自动保存到 `output` 目录

## 常见问题

### Q: 如何添加新的主题场景？

A: 编辑 `src/data/vocabulary.json` 文件，添加新的主题和对应的词汇数据。

### Q: API调用失败怎么办？

A: 检查以下几点：
- API密钥是否正确配置
- 网络连接是否正常
- API配额是否充足
- 请求参数是否正确

### Q: 可以自定义提示词模板吗？

A: 可以，修改 `src/services/prompt_generator.py` 中的 `generate_prompt` 方法。

## 许可证

本项目采用 MIT 许可证。详见 LICENSE 文件。