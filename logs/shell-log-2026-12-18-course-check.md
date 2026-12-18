# Shell 命令日志 — 2026-12-18（课程卡片复查）

> 按 Binghan 2026-12-17 的要求：每次工作后附带注释的 shell 日志。
> Python 对应关系：`grep` ≈ 在文件里做 `re.search` 逐行查找；`node 脚本` ≈ `python 脚本`，只是换成 JavaScript 运行时。

## 1. 检查所有模块导入是否对得上

```bash
python3 - <<'PY'   # 用 Python 扫 js/ 和 data/ 下每个文件
# 收集每个文件 export 的名字，再逐个核对 import 的名字
# 是否真的被目标文件 export；对不上就打印出来
PY
# 结果：All named imports resolve to real exports.
# （13:42 修的 course-page.js 缺失导入已对齐）
```

## 2. 语法检查每个 JS 文件

```bash
for f in js/*.js data/*.js; do node --check "$f"; done
# node --check 只解析不运行，相当于 Python 的 py_compile。
# 结果：全部通过（语法没问题，但查不出"调用了不存在的函数"）。
```

## 3. 用假 DOM 真正运行 openCourse（关键一步）

```bash
node /tmp/bftest/run.mjs
# 造一个最小的假 document/window（相当于 Python 里 mock 掉
# 浏览器对象），然后 import 真实的网站模块，逐个打开课程。
# 第一次运行立刻报错：
#   ReferenceError: stopDemo is not defined
#   at startCourseDemo (js/course-demo.js:14)
# 原因：重构拆模块时函数改名为 stopCourseDemo，
# 但 startCourseDemo 里还留着旧名字 stopDemo()。
# 影响：课程页能打开，但页内小动画一启动就抛错。
```

## 4. 修复并全量复测

```bash
# js/course-demo.js 第 14 行：stopDemo() → stopCourseDemo()
node /tmp/bftest/run.mjs
# 结果：45 门课程 × 中英文 = 90 次 openCourse 全部成功，
# 每页都含返回按钮、章节、PDF 栏，不再抛错。
```

## 要点

- 语法检查 ≠ 能运行；这次的 bug 只有真正执行 openCourse 才暴露。
- 以后改完课程页相关代码，先跑一遍这个假 DOM 测试再 push。
