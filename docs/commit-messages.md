# 提交信息书写规范

## 格式

提交信息采用 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/v1.0.0/), 并遵循[书写风格规范](writing-style.md). 标题必填, 正文和页脚按需添加, 各部分之间空一行.

```text
<type>(<scope>): <summary>

- <change description>
- <change description>

<footer>
```

省略范围时写作 `<type>: <summary>`. 摘要以动词开头, 概括本次提交的主要结果, 末尾不加句号.

## 类型

根据变更的主要目的选择小写英文类型.

| 类型       | 适用场景                     |
| ---------- | ---------------------------- |
| `feat`     | 新增功能                     |
| `fix`      | 修复缺陷                     |
| `docs`     | 仅修改文档                   |
| `refactor` | 重构代码, 保持外部行为不变   |
| `perf`     | 改善性能                     |
| `test`     | 添加或调整测试               |
| `style`    | 仅调整代码格式               |
| `build`    | 调整构建流程或依赖           |
| `ci`       | 调整持续集成流程             |
| `chore`    | 其他维护工作, 如配置开发工具 |

## 范围

- 主要影响单个包时, 使用包目录名. 例如, 修改 `packages/desktop` 并同步更新根目录锁文件时, 仍用 `desktop`.
- 仓库级配置使用 `repo`. 跨多个模块且没有明确主范围时, 省略范围.

## 正文

标题已说清的单一变更可以省略正文. 有多个要点时, 每行以 `- ` 开头, 每条只写一个变化, 同级连续排列, 不嵌套, 不重复标题.

写清受影响的对象和具体变化. 例如, 用 "拒绝空白应用名" 代替 "修改参数校验" 或 "在 directories.ts 中新增判断".

## 页脚

每项独占一行, 不加列表符号. 只写有依据的内容.

- 破坏性变更使用 `BREAKING CHANGE: <影响及迁移方式>`, 并在标题冒号前加 `!`, 如 `feat(desktop)!:`.
- 仅关联问题时使用 `Refs: #123`. 跨仓库引用使用 `Refs: owner/repo#123`.
- 仅在确认本次提交解决了问题且希望自动关闭时使用 `Closes #123`. 在 [GitHub](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) 上, 提交合入默认分支后生效.

## 示例

```text
feat(desktop)!: 支持按应用名称隔离本地数据

- 将应用数据存放在以应用名命名的子目录中
- 拒绝空白应用名

BREAKING CHANGE: getLocalDataDir 不再支持无参调用, 调用方需传入应用名.
Refs: #123
```
