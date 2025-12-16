# -*- coding: utf-8 -*-
"""
儿童识字小报生成器主程序
交互式命令行工具，用于生成儿童识字小报
"""

import sys
import os
import argparse
from rich.console import Console
from rich.prompt import Prompt, IntPrompt, Confirm
from rich.table import Table
from rich.panel import Panel
from rich.progress import Progress, SpinnerColumn, TextColumn
from rich.markdown import Markdown

# 添加项目路径
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.services.prompt_generator import PromptGenerator
from src.services.api_client import NanoBananaClient


class PosterApp:
    def __init__(self):
        self.console = Console()
        self.prompt_generator = PromptGenerator()
        self.api_client = None

    def display_welcome(self):
        """显示欢迎信息"""
        welcome_text = """
# 🎨 儿童识字小报生成器

欢迎使用儿童识字小报生成器！这是一个基于AI的工具，
可以帮助您快速生成适合5-9岁儿童的识字学习小报。

## 功能特点
- 支持10+常见主题场景
- 自动生成中文词汇和拼音
- 高质量卡通插画风格
- 一键生成和下载
        """
        self.console.print(Panel(Markdown(welcome_text), title="欢迎使用", border_style="blue"))

    def show_available_themes(self):
        """显示可用的主题"""
        themes = self.prompt_generator.get_available_themes()

        table = Table(title="可用主题列表", show_header=True, header_style="bold magenta")
        table.add_column("编号", style="cyan", width=6)
        table.add_column("主题", style="green")
        table.add_column("描述", style="white")

        descriptions = {
            "超市": "购物场景，包含收银、货架、商品等",
            "医院": "医疗场景，包含医生、护士、医疗用品等",
            "公园": "休闲场景，包含游乐设施、自然景物等",
            "学校": "教育场景，包含教室、学习用品等",
            "动物园": "动物场景，包含各种动物和园区设施",
            "家庭": "家庭场景，包含家具、家庭成员等",
            "餐厅": "餐饮场景，包含食物、餐具等",
            "交通工具": "交通场景，包含各种车辆和道路设施"
        }

        for idx, theme in enumerate(themes, 1):
            desc = descriptions.get(theme, "丰富的场景词汇")
            table.add_row(str(idx), theme, desc)

        self.console.print(table)

    def select_theme(self):
        """选择主题"""
        themes = self.prompt_generator.get_available_themes()

        while True:
            choice = Prompt.ask(
                "\n请选择主题（输入编号或直接输入主题名称）",
                default="超市"
            )

            # 尝试按编号选择
            try:
                idx = int(choice) - 1
                if 0 <= idx < len(themes):
                    return themes[idx]
            except ValueError:
                pass

            # 尝试按名称选择
            if choice in themes:
                return choice

            self.console.print(f"[red]无效的选择，请重新输入[/red]")

    def get_title(self, theme):
        """获取标题"""
        # 根据主题提供默认标题建议
        default_titles = {
            "超市": "走进超市",
            "医院": "快乐医院",
            "公园": "美丽的公园",
            "学校": "我们的学校",
            "动物园": "动物世界",
            "家庭": "温馨的家",
            "餐厅": "美味餐厅",
            "交通工具": "交通大发现"
        }

        default_title = default_titles.get(theme, f"有趣的{theme}")
        title = Prompt.ask(
            "\n请输入小报标题",
            default=default_title
        )
        return title

    def display_prompt_preview(self, theme, title, prompt):
        """显示提示词预览"""
        self.console.print("\n[bold blue]📝 生成的提示词预览：[/bold blue]")
        self.console.print(Panel(prompt[:500] + "...", title="提示词片段", border_style="green"))

        if Confirm.ask("\n是否使用此提示词生成图片？", default=True):
            return True
        else:
            # 保存提示词到文件
            filename = f"prompt_{theme}_{int(os.time.gettime())}.md"
            filepath = os.path.join("output", filename)
            os.makedirs("output", exist_ok=True)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(prompt)
            self.console.print(f"[green]提示词已保存到: {filepath}[/green]")
            return False

    def setup_api_client(self):
        """设置API客户端"""
        try:
            self.api_client = NanoBananaClient()
            return True
        except Exception as e:
            self.console.print(f"[red]API客户端设置失败: {str(e)}[/red]")
            self.console.print("\n[yellow]请设置API密钥：[/yellow]")
            self.console.print("1. 创建 config/settings.json 文件，内容为：{\"api_key\": \"你的API密钥\"}")
            self.console.print("2. 或设置环境变量 NANO_BANANA_API_KEY")
            return False

    def generate_poster(self, theme, title, prompt):
        """生成识字小报"""
        # 生成选项
        self.console.print("\n[bold blue]🎯 生成选项：[/bold blue]")

        aspect_ratios = {
            "1": "1:1 (正方形)",
            "2": "3:4 (竖版A4，推荐)",
            "3": "4:3 (横版)",
            "4": "9:16 (手机竖屏)",
            "5": "16:9 (手机横屏)"
        }

        for key, desc in aspect_ratios.items():
            self.console.print(f"{key}. {desc}")

        aspect_choice = Prompt.ask("\n选择宽高比", default="2")
        aspect_ratio = {
            "1": "1:1",
            "2": "3:4",
            "3": "4:3",
            "4": "9:16",
            "5": "16:9"
        }.get(aspect_choice, "3:4")

        resolutions = {
            "1": "1K (快速)",
            "2": "2K (标准)",
            "3": "4K (高清，推荐)"
        }

        for key, desc in resolutions.items():
            self.console.print(f"{key}. {desc}")

        res_choice = Prompt.ask("\n选择分辨率", default="3")
        resolution = {
            "1": "1K",
            "2": "2K",
            "3": "4K"
        }.get(res_choice, "4K")

        # 开始生成
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            console=self.console
        ) as progress:
            task = progress.add_task("正在生成识字小报...", total=None)

            try:
                saved_path = self.api_client.generate_poster(
                    prompt=prompt,
                    output_dir="output",
                    aspect_ratio=aspect_ratio,
                    resolution=resolution,
                    wait_for_completion=True
                )
                progress.update(task, description="✅ 生成完成！")

                # 显示结果
                self.console.print(f"\n[bold green]🎉 生成成功！[/bold green]")
                self.console.print(f"文件保存位置: [blue]{saved_path}[/blue]")

                # 询问是否继续
                if Confirm.ask("\n是否继续生成新的识字小报？", default=False):
                    return True
                else:
                    return False

            except Exception as e:
                progress.update(task, description="❌ 生成失败")
                self.console.print(f"\n[red]生成失败: {str(e)}[/red]")

                if Confirm.ask("\n是否重试？", default=True):
                    return self.generate_poster(theme, title, prompt)
                else:
                    return False

    def run_interactive(self):
        """运行交互式模式"""
        self.display_welcome()

        while True:
            # 显示可用主题
            self.show_available_themes()

            # 选择主题
            theme = self.select_theme()
            self.console.print(f"\n[green]✓ 已选择主题: {theme}[/green]")

            # 输入标题
            title = self.get_title(theme)
            self.console.print(f"[green]✓ 标题: {title}[/green]")

            # 生成提示词
            prompt = self.prompt_generator.generate_prompt(theme, title)

            # 预览提示词
            if not self.display_prompt_preview(theme, title, prompt):
                continue

            # 设置API客户端
            if not self.api_client:
                if not self.setup_api_client():
                    continue

            # 生成图片
            if not self.generate_poster(theme, title, prompt):
                break

        self.console.print("\n[bold blue]感谢使用！再见！👋[/bold blue]")

    def run_batch(self, themes_and_titles, output_dir="output"):
        """批量生成模式"""
        if not self.setup_api_client():
            return

        os.makedirs(output_dir, exist_ok=True)

        for theme, title in themes_and_titles:
            self.console.print(f"\n[bold blue]生成: {title} ({theme})[/bold blue]")

            try:
                # 生成提示词
                prompt = self.prompt_generator.generate_prompt(theme, title)

                # 生成图片
                saved_path = self.api_client.generate_poster(
                    prompt=prompt,
                    output_dir=output_dir,
                    aspect_ratio="3:4",
                    resolution="4K",
                    wait_for_completion=True
                )

                self.console.print(f"[green]✓ 已保存: {saved_path}[/green]")

            except Exception as e:
                self.console.print(f"[red]✗ 生成失败: {str(e)}[/red]")


def main():
    parser = argparse.ArgumentParser(description="儿童识字小报生成器")
    parser.add_argument("--theme", help="主题名称")
    parser.add_argument("--title", help="小报标题")
    parser.add_argument("--output", default="output", help="输出目录")
    parser.add_argument("--batch", help="批量模式，JSON文件路径")
    parser.add_argument("--prompt-only", action="store_true", help="只生成提示词，不调用API")

    args = parser.parse_args()

    app = PosterApp()

    # 批量模式
    if args.batch:
        import json
        with open(args.batch, 'r', encoding='utf-8') as f:
            data = json.load(f)
        app.run_batch(data, args.output)
        return

    # 命令行模式
    if args.theme and args.title:
        if args.prompt_only:
            prompt = app.prompt_generator.generate_prompt(args.theme, args.title)
            print(prompt)
        else:
            prompt = app.prompt_generator.generate_prompt(args.theme, args.title)
            if app.setup_api_client():
                app.generate_poster(args.theme, args.title, prompt)
        return

    # 交互式模式
    app.run_interactive()


if __name__ == "__main__":
    main()