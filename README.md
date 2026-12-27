# Plain

一款中文 Hexo 主题。首页有一台老电脑、一摞书，还有一只趴在显示器上的橘猫。

<p align="center"><img width="435" src="source/plain/desk.svg" alt="像素书桌与橘猫"></p>

[在线示例](https://kongtianyi.com/) · [下载当前主题](https://github.com/kongtianyi/hexo-theme-plain/archive/refs/heads/main.zip) · [历史版本](https://github.com/kongtianyi/hexo-theme-plain/releases)

首页可按分组筛选、展开摘要或随机读一篇。按 `/` 搜索标题、标签和正文，按 Enter 打开第一条结果。文章页支持目录、代码高亮、标签和相邻文章。明暗模式与摘要偏好保存在当前浏览器。

橘猫偶尔会醒来伸个懒腰。把鼠标移到猫身上，它会睁眼。点一下猫，或用键盘选中后按 Enter，它才会轻轻喵一声。留意电脑屏幕上的回应。系统开启「减少动态效果」时，自动动画停止，点猫仍有声音和静态反馈。

插画、图标、音效、样式和搜索都由本站提供。默认不引入外部字体、统计或评论服务。猫叫声取自 qubodup 根据 tuberatanka 的录音剪辑的 [Cat Meowing](https://freesound.org/people/qubodup/sounds/813113/)（CC0），已调低音量。

## 安装

已用 Hexo 8.1.2 测试，需要 Node.js 20.19 或更高版本。以下命令在 **Hexo 博客根目录** 执行，适用于标准 Hexo 项目。

```sh
git clone --branch main https://github.com/kongtianyi/hexo-theme-plain.git themes/plain
npm install hexo-renderer-ejs@^2 hexo-util@^4
```

也可以下载当前主题的压缩包，解压到 `themes/`，将解压出的文件夹改名为 `plain`。确认文件路径为 `themes/plain/layout/index.ejs`。精简安装的站点还需安装 Hexo 的首页、归档、分类、标签生成器及 Markdown 渲染器。

在博客根目录的 `_config.yml` 里，将原有主题改为 `plain`，保留自己的 `title`、`author`、`url`、`timezone` 和 `permalink`。

```yaml
theme: plain
```

```sh
npx hexo clean
npx hexo server
```

打开 [本地博客](http://localhost:4000/)。部署到子目录时，确保站点的 `url` 和 `root` 与实际访问路径一致。

## 站点设置

在博客根目录新建 `_config.plain.yml`，按需覆盖主题默认值。把个人设置留在主题仓库外，升级会方便很多。

```yaml
since: 2026
intro: 写程序，写随笔，偶尔写诗。
github: ''
csdn: ''
default_section: 随笔
sections:
  日记: [日记]
  诗歌: [诗, 诗歌]
  音乐: [音乐, 乐评]
  随笔: [生活, 随笔]
  技术: [编程, Python, Linux]
```

- **首页** 显示站点标题和作者名。配置 GitHub、CSDN 或博客根配置中的 `email` 后，才会显示对应链接。
- **分组** 按上面的顺序匹配分类或标签名称。一篇文章只出现于第一个命中的分组，未匹配的文章归入 `default_section`。这不会改变文章的 Hexo 分类和链接。
- **日记** 给文章加上 `日记` 分类或标签，首页就会在「全部」后显示独立的「日记」筛选项。日记使用带书签的像素手账图标，不计入「随笔」。
- **导航** 自动识别分类、标签和关于页。按需新建 `source/categories/index.md`、`source/tags/index.md` 和 `source/about/index.md`，分别设置 Front Matter 中的 `type` 为 `categories`、`tags` 和 `about`。例如分类页的内容如下。

```markdown
---
title: 分类
type: categories
---
```

### 文章图组

写作时，在一组图片前单独一行写 `<!-- gallery: 2 -->` 或 `<!-- gallery: 3 -->`，指定每行两张或三张。写 `<!-- gallery: 1 -->` 可让每张图独占一行。指定的列数在电脑和手机上都生效，指令不会显示在正文里。遇到正文、分隔线或下一条指令时，这一组就结束了。

```markdown
河边遇到一群鹈鹕。

<!-- gallery: 2 -->

![岸边的鹈鹕](/image/river/01.webp)

![水上的小船](/image/river/02.webp)

![远处的山](/image/river/03.webp)
```

在图片路径后加一个空格，用英文双引号写图名。图名会在图片下方居中显示，点开大图也能看到。方括号内的替代文字仍用来描述画面。留空图名时，图片下方不占位。

```markdown
![沙地上的一块焦木](/image/river/04.webp "烤焦的手枪腿")
```

未指定列数时，连续的图片自动成组，电脑每行最多三张，宽度不超过 600 像素时每行最多两张。图片按原比例等高排列。点击独立图片或图组里的图片可放大，支持左右方向键和手机横滑切换，按 Esc 关闭。正文中的行内图片、带链接的图片和自定义排版保持原样。

默认给「技术」分组保留单列，方便看清操作截图。可以在博客根目录的 `_config.plain.yml` 调整以下设置。单篇文章也可以在 Front Matter 里用 `gallery: false` 或 `gallery: true` 覆盖全站开关。

```yaml
gallery: true
gallery_single_column: [技术]  # 改成 [] 后所有分组都按屏幕宽度自动排列
```

### 赞赏与文章版权

默认关闭。需要时把图片放到博客的 `source/image/`，并在 `_config.plain.yml` 设置图片和你为文章选用的许可。单篇文章可以用 `reward: false` 或 `copyright: false` 隐藏对应区域。

```yaml
rewards:
  微信: /image/wechat.png
  支付宝: /image/alipay.png
license:
  name: 我的转载说明
  url: /about/
```

### 评论和统计

在博客的 `scripts/` 里使用同步 Hexo 过滤器 `plain:post_meta`、`plain:comments` 或 `plain:footer` 接入站点服务。过滤器依次接收已有 HTML 和当前页面，返回完整的 HTML。只拼接可信内容。页面设置 `comments: false` 会跳过评论区域。

### 搜索和隐私

搜索索引 `plain/search.js` 在构建时生成，包含已发布文章的纯文本，首次打开搜索时载入。不要将私密内容放入公开文章，即便正文原本通过前端脚本隐藏。

## 更新

在博客根目录更新到 `main` 分支的最新版本。通过旧版标签安装的用户也可以使用下面的命令切换到 `main`。

```sh
git -C themes/plain fetch origin
git -C themes/plain switch main
git -C themes/plain merge --ff-only origin/main
npx hexo clean
npx hexo generate
```
