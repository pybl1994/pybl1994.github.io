# Binghan & Friends 网站完整说明文档

> 线上地址：https://pybl1994.github.io/
> GitHub 仓库：`pybl1994/pybl1994.github.io`（main 分支即线上版本）
> 本文档写给网站的主人 Binghan：一个熟悉 Python、正在学习 HTML/CSS/JavaScript 的研究者。
> 目标是让你能独立理解、修改和维护这个网站。

---

## 1. 这个网站是什么

**Binghan & Friends** 是一个非商业的个人教学与科普网站：一本"科学家的手绘笔记本"，
里面有免费的学习资源（笔记、习题、动画演示）、个人博客，以及一个沉浸式的入口体验
"Cosmic Gateway（星门）"——访客从宇宙尺度一路缩小到太阳系，选择一个季节，
然后进入主页。理念是 **Explore. Learn. Chill.**（一起探索，一起学习。）

网站有六个学科：数学、物理、化学、生物、天文、气候学，每门学科下分高中与大学课程，
共 45 门课程。导航只有四项：**Home / About Me / Learning Resources / Blog**。
全站中英文双语，右上角 EN | 中文 一键切换。

## 2. 技术总览（为什么这样选）

这是一个**纯静态网站**：没有服务器程序、没有数据库、没有构建框架。
浏览器下载文件后直接运行。好处是：

- 托管免费（GitHub Pages），几乎不会宕机；
- 你看到的文件就是运行的文件，所见即所得，方便学习；
- 十年后打开依然能跑，不依赖任何会过期的框架版本。

用到的技术只有三种，就是网页的三种基本语言：

| 语言 | 作用 | 类比（给 Python 程序员） |
|---|---|---|
| HTML (`index.html`) | 页面的骨架和文字内容 | 像一份结构化的文档 / 模板 |
| CSS (`css/*.css`) | 颜色、字体、布局、动画外观 | 像 matplotlib 的 rcParams + 样式表 |
| JavaScript (`js/*.js`, `data/*.js`) | 交互逻辑和内容数据 | 就是编程语言，和 Python 思路相通 |

JavaScript 使用浏览器原生的 **ES Modules**（`import` / `export`），
类似 Python 的模块系统，不需要任何打包工具。

## 3. 文件结构（每个文件是干什么的）

```
binghan-friends-site/
├── index.html            ← 唯一的 HTML 页面（单页应用，见 §4）
├── SITE_GUIDE.md         ← 本文档
├── README.md             ← 英文版简要说明
├── REFACTOR_NOTES.md     ← 2026-12-12 重构记录（历史档案）
├── build.py              ← 打包脚本（一般用不到，见 §9）
├── .gitignore            ← 告诉 git 哪些文件不用上传（dist/）
│
├── css/                  ← 全部样式，按主题拆分
│   ├── base.css            基础：颜色变量、字体、页眉页脚、通用组件
│   ├── notebook.css        手绘笔记本风：纸纹、胶带、铅笔线条、卡片
│   ├── handwriting.css     手写字体（Dancing Script + 马善政体）
│   ├── cosmic-gateway.css  星门入口的样式
│   └── seasons.css         四季背景与配色
│
├── data/                 ← 内容数据（你最常改的地方！）
│   ├── blog-posts.js       所有博客文章（英文 + 中文）
│   ├── courses.js          45 门课程的目录数据
│   └── translations.js     界面文字的中英文对照表
│
├── js/                   ← 交互逻辑，按功能拆成模块
│   ├── main.js             入口：依次启动下面各模块
│   ├── state.js            全局状态（当前语言等）和小工具函数
│   ├── early-paint.js      保险丝：主脚本加载前也能点"进入"按钮
│   ├── cosmic-gateway.js   星门：滚动缩放、太阳系、季节选择
│   ├── seasons.js          季节背景切换与记忆
│   ├── audio.js            Clair de lune 音乐播放/静音
│   ├── language.js         EN/中文切换
│   ├── navigation.js       页面切换（Home/About/Resources/Blog/课程页/文章页）
│   ├── catalogue.js        课程目录的搜索与筛选
│   ├── course-page.js      单门课程页（章节、PDF 栏、动画栏）
│   ├── course-demo.js      课程页里的小演示
│   ├── calculus-demo.js    微分与积分动画演示（1D/2D/3D）
│   ├── blog.js             博客列表与文章渲染
│   └── gallery.js          主页星空画廊与论文图标签页
│
└── assets/               ← 所有媒体文件（真实文件，不是编码文本）
    ├── images/             图片（斗鱼 GIF、星空图、论文图、季节海报等）
    ├── video/              视频（四季背景、博客小狗视频）
    ├── audio/              clair-de-lune.mp3（德彪西《月光》，公有领域）
    └── documents/          PDF（目前是示例，待替换为真实讲义）
```

记住一个原则：**改内容去 `data/`，改样子去 `css/`，改行为去 `js/`，
换图片去 `assets/`。** 九成日常维护只需要动 `data/`。

## 4. 网站是怎么运行的

### 4.1 单页应用（SPA）

整个网站只有一个 `index.html`。Home、About Me、Learning Resources、Blog、
每门课程页、每篇文章——其实都是这一个页面里的不同"区块"，
点击导航时 JavaScript 把相应区块显示出来、其余隐藏（`js/navigation.js`）。
所以网址永远是 `pybl1994.github.io/`，不会变。

### 4.2 访客的进入流程

1. 打开网址 → 先看到**星门之门**：只有两行字，"伴着声音进入 / 安静地进入"。
   这一步同时也是浏览器的要求：网页不能在用户没点击时自动播放声音。
2. 点击后进入星门：向下滚动，画面从可观测宇宙（~28 Gpc）→ 银河系
   （~10 万光年）→ 太阳系（海王星轨道 30 AU）逐级缩小，
   左下角有尺度标注。
3. 点击太阳系 → 出现地球轨道和四个节气位置（春分/夏至/秋分/冬至，
   按地轴倾角 23.5° 正确绘制，强调季节来自倾角而非日地距离）。
   鼠标悬停某个位置会预览该季节的水彩图。
4. 选择季节 → 进入主页，主页背景变成该季节的水彩动画，配色随之变化。
   选择会被记住（localStorage），下次访问直接生效；
   导航栏的小地球图标可以随时换季节。
5. 星门有"Skip to Home"可以跳过；同一浏览器会话内只出现一次。

### 4.3 语言切换

右上角 EN | 中文。切换是即时的，不刷新页面，并记住选择。
实现方式：界面文字在 `data/translations.js` 里成对存放；
文章和课程数据里有对应的中文字段（如 `titleZh`、`bodyZh`）。

### 4.4 性能设计

- 首页 HTML 只有约 81 KB，打开即显示；
- 音乐（4.2 MB）只在点"伴着声音进入"后才下载；
- 图片、视频按需加载，季节背景只加载所选季节的那一个；
- `js/early-paint.js` 是一个"保险丝"：即使网络慢、主脚本还没加载完，
  进入按钮也已经能点，不会让访客面对一扇死门。

## 5. 日常维护指南

### 5.1 发表一篇新博客

打开 `data/blog-posts.js`，在 `POSTS` 数组最前面（最新在最前）加一个对象：

```js
{id:"my-new-post", cat:"Teaching", date:"Dec 20, 2026",
 title:"文章英文标题",
 excerpt:"一句话摘要，会显示在列表和文章开头。",
 body:[
   "第一段。",
   "## 这是一个小标题",
   "> 这是一句引用/金句，会渲染成引用块。",
   "最后一段。"
 ]},
```

- `id`：英文小写加连字符，全站唯一；
- `cat`：分类，只能是 `Stories` / `Teaching` / `Science` / `Journey`；
- `body`：每段一个字符串；`## ` 开头是小标题，`> ` 开头是引用块；
- 中文版：在同文件的 `POST_CHINESE` 里用相同 `id` 加 `titleZh`、`excerptZh`、`bodyZh`；
- 可选配视频：加 `video:"assets/video/xxx.mp4"` 和 `poster:"assets/images/xxx.jpg"`。

同时建议更新主页 "Recently tended"：在 `index.html` 里找到 `updateStory`
那一行改日期和标题，`data/translations.js` 里改对应的 `upd1t` / `upd1d`。

### 5.2 添加课程资料（PDF / 动画 / 视频）

课程目录在 `data/courses.js`（45 门课：学科、级别、标题、简介、章节）。
把 PDF 放进 `assets/documents/`，然后在对应课程的数据里引用它的路径，
课程页的 PDF 栏就会出现预览和下载。动画演示页和视频同理放进
`assets/` 并在课程数据里引用。

注意：YouTube 在中国大陆打不开。如果学生主要在国内，
视频最好同时准备 Bilibili 链接或直接把压缩过的视频文件放进 `assets/video/`。

### 5.3 换图片 / 加图片

图片放进 `assets/images/`，文件名用有意义的英文小写（如 `paper2-fig5-habitability-map.jpg`）。
引用时写完整路径字符串，例如 `"assets/images/betta-fish.gif"`。
**不要用字符串拼接路径**（如 `"assets/" + name + ".jpg"`）——
历史上这曾导致季节背景加载失败，完整字面路径最可靠。

### 5.4 改界面文字

`data/translations.js` 里每一项是 `{en:"...", zh:"..."}`，
改完保存即可。`index.html` 里带 `data-i18n="键名"` 的元素会自动套用。

### 5.5 改颜色和字体

- 全站配色变量在 `css/base.css` 顶部（`--ivory`、`--indigo` 等），改一处全局生效；
- 手写字体在 `css/handwriting.css`：英文 Dancing Script，中文马善政体。
  如果以后拿到方正王羲之行书的授权字体文件，替换这里即可；
- 四季配色在 `css/seasons.css`。

## 6. 本地预览（在自己电脑上看效果）

因为用了 ES Modules，直接双击打开 `index.html` 会被浏览器拦截。
在网站文件夹里开一个本地服务器即可（你有 Python 就够了）：

```bash
cd binghan-friends-site
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

改完文件刷新浏览器就能看到效果（建议用无痕窗口，避免缓存）。

## 7. 发布到线上（git push）

仓库的 main 分支就是线上版本，push 后 GitHub Pages 自动更新（约 1 分钟）。

```bash
git add -A
git commit -m "Add new blog post: xxx"
git push
```

Muse 这边通过仓库的 Deploy key（只限本仓库、可读写）帮你 push；
你也可以自己 clone 下来改。撤销 Muse 的权限：仓库 Settings → Deploy keys → Delete。

**发布前检查清单**（血泪经验，来自 2026-12-12 的上线夜）：

1. 本地预览点一遍：星门之门两个按钮、四个季节、导航四页、中英文切换；
2. 在**窄窗口**（把浏览器拉窄到约 1000px）下看页眉和菜单有没有被切掉；
3. push 后打开线上地址实际点击验证，不要只看本地；
4. 如果线上看起来没更新，先无痕窗口打开，排除浏览器缓存。

## 8. 容量与速度注意事项

- 当前网站约 **11 MB**。GitHub Pages 站点上限 1 GB，仓库建议 < 1 GB，
  单文件 > 100 MB 会被拒绝——对这个网站都绰绰有余。
- 图片控制在 ~300 KB 以内；长视频放 YouTube/Bilibili 嵌入，不要进仓库；
- 大媒体文件尽量一次定稿：git 保留每个历史版本，反复修改大文件会让仓库膨胀；
- 文字和代码随便改，几乎不占空间。

## 9. build.py 是什么（一般用不到）

`build.py` 是历史遗留工具：2026-12-12 至 12-17 期间，因为发布通道只能传文本，
网站曾被编译成 base64 分块的 bundle 发布。12-17 迁移到真实源码后，
**日常发布不再需要它**。保留它是为了两种特殊场景：
`python3 build.py --single-file` 生成单文件版（方便离线分享），
以及万一将来又需要 bundle 时的后备。

## 10. 备份与恢复

- 当前 bundle 时代的最后版本：分支 `backup-bundle-2026-12-17`；
- 重构前版本：分支 `backup-before-refactor-2026-12-12`；
- 你最初的旧网站：分支 `old-site-backup-2026-12-12`；
- git 本身就是完整历史：任何一次提交都可以回退，改坏了不用怕。

## 11. 已知事项与待办

- 课程资料多为示例占位，待逐门替换为真实讲义、习题、演示；
- 部分示例博客待替换为真实故事；
- 中国大陆访问 GitHub Pages 的稳定性尚未实测；
  若不稳定，可考虑镜像（Cloudflare Pages 等）或自定义域名；
- 字体目前从 Google Fonts 加载，大陆访问可能降级为系统字体（不影响阅读）；
- 分享到微信时没有预览图（Open Graph 标签未加），需要时可以补。

## 12. 设计理念备忘（改版时请保留）

- 非商业、公益：不是招生/付费课程页面，不堆头衔；
- 身份表述：Mr. Liu 为教师身份，博士学位只作为履历事实低调出现；
- 视觉：暖色手绘彩铅 + 水彩、象牙纸面、雨后泥土的芳香（petrichor）+ 一点轻奢；
- 文字：少而有力，保留 Binghan 本人原文，不用营销腔；
- 教学：第一性原理、动画可视化，让小学生也能懂，再形式化；
- 核心意象：鱼缸里的小斗鱼望向玻璃之外——"愿我们始终对鱼缸之外的世界充满好奇。"

---

*本文档随网站一起维护。最后更新：2026-12-17。*
