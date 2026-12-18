# Shell 命令日志 — 2026-12-18（主页播放键 + logs 文件夹）

> 按 Binghan 2026-12-17 的要求：每次工作后附带注释的 shell 日志，并 push 到仓库固定的 `logs/` 文件夹。
> Python 对应关系：`grep -rn` ≈ 用 `re.search` 递归扫一个目录；`git log --oneline` ≈ 看版本历史的目录页。

## 1. 建固定日志文件夹（回应「log 放哪里」）

```bash
mkdir -p logs/          # 在仓库根目录建固定位置，-p 表示已存在也不报错
cp shell-log-2026-12-17.md shell-log-2026-12-18-course-check.md logs/
git add logs/           # 把新文件加入暂存区（相当于先放进购物篮）
git commit -m "Add logs/ folder with annotated shell logs"
git push                # 通过 Deploy key 用 SSH 推到 GitHub
# 结果：commit 3546c5c，logs/ 里有 README + 两份日志。
```

## 2. 查播放键为什么不动

```bash
grep -rn "home" js/calculus-demo.js
# 在动画循环里发现用了变量 home，但整个模块从没定义过它。
# 每一帧 loop() 一跑到那里就抛 ReferenceError，动画链当场断掉；
# 按钮标签能切换，是因为切换标签的代码不经过动画循环。
# 这和课程卡片的 stopDemo 是同一类问题：重构拆模块时漏改的名字。
```

## 3. 修复并上线

```bash
# js/calculus-demo.js 顶部补一行定义：
#   var home = document.getElementById("homeView");
git add js/calculus-demo.js
git commit -m "Fix calculus demo play: loop referenced undefined home variable"
git push
# 结果：commit 2940126。线上文件确认已是新版本。
```

## 4. 为什么测试浏览器里还是不动（逐帧验证）

```bash
node /tmp/bftest/run-calculus.mjs
# 用假 DOM 加载真实模块，手动一帧一帧喂 requestAnimationFrame
# （相当于 Python 里不用真实时钟、手动 step 模拟器）：
# - 60 帧后进度滑杆 47 → 60，x 从 2.61 推进到 3.24
# - 360 帧后到头自动反向（ping-pong 逻辑正常）
# - 暂停冻结、再播放继续，422 帧零报错
# 结论：代码是对的。云端测试浏览器的标签页在后台，
# 浏览器暂停了动画帧投递（rAF throttling），所以画面一帧不动；
# 按钮和滑杆不依赖动画帧，所以看起来都正常。
# 最终标准仍是 Binghan 自己的笔记本（前台可见标签页）。
```

## 要点

- 「按钮能点、画面不动」有两种完全不同的原因：代码抛错（你笔记本上那个，已修）和动画帧被节流（测试浏览器那个，假象）。分清它们靠的是真正运行代码逐帧看，而不是再点一次。
- 重构改名后要全仓搜旧名字：`grep -rn "旧名字" js/`，这次两个 bug 都是这么漏的。
