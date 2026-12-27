# @yanzotools/desktop

为 Node.js 桌面应用获取当前用户的数据, 配置, 缓存, 状态, 日志和临时目录路径.
目前支持 Windows 和 Linux, 提供 ESM 入口和 TypeScript 类型声明.

## 安装

```sh
npm install @yanzotools/desktop
```

## 使用

```js
import { join } from "node:path";

import { getAppDirs } from "@yanzotools/desktop";

const dirs = getAppDirs("YanzoTools");
const configPath = join(dirs.config, "settings.json");
console.log(configPath);
```

## `getAppDirs(appName: string): AppDirs`

`appName` 应为单个有效的目录名. 函数不会校验应用名, 请勿直接传入未经校验的外部输入.
函数只计算路径, 不检查或创建目录. 在不受支持的平台上调用会抛出 `Error`.

返回的 `AppDirs` 包含以下只读字符串属性. 以应用名 `YanzoTools` 为例.

| 属性     | 用途               | Windows 路径                         | Linux 默认路径                       |
| -------- | ------------------ | ------------------------------------ | ------------------------------------ |
| `data`   | 持久化数据         | `%LOCALAPPDATA%\YanzoTools`          | `~/.local/share/YanzoTools`          |
| `config` | 用户配置           | `%APPDATA%\YanzoTools`               | `~/.config/YanzoTools`               |
| `cache`  | 可重新生成的缓存   | `%LOCALAPPDATA%\YanzoTools\cache`    | `~/.cache/YanzoTools`                |
| `state`  | 窗口位置等运行状态 | `%LOCALAPPDATA%\YanzoTools\state`    | `~/.local/state/YanzoTools`          |
| `log`    | 运行日志           | `%LOCALAPPDATA%\YanzoTools\logs`     | `~/.local/state/YanzoTools/logs`     |
| `temp`   | 临时文件           | 系统临时目录下的 `YanzoTools` 子目录 | 系统临时目录下的 `YanzoTools` 子目录 |

在 Windows 上, 如果 `LOCALAPPDATA` 或 `APPDATA` 未设置或为空, 对应的根目录会回退到用户主目录下的 `AppData\Local` 或 `AppData\Roaming`.

在 Linux 上, `XDG_DATA_HOME`, `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` 和 `XDG_STATE_HOME` 分别指定数据, 配置, 缓存和状态的根目录.
如果某个变量未设置, 为空或为相对路径, 对应的目录使用表中的默认路径. 表中的 `~` 表示用户主目录.
日志目录是状态目录下的 `logs` 子目录. 例如, 设置 `XDG_STATE_HOME=/srv/state` 后, `log` 为 `/srv/state/YanzoTools/logs`.

两个平台的系统临时目录均由 Node.js 的 `os.tmpdir()` 决定.

## 许可证

[MIT](https://github.com/yanzoyu/yanzotools/blob/HEAD/LICENSE)
