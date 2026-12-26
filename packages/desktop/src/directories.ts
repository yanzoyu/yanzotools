import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

/** 当前用户的应用目录路径. */
export interface AppDirs {
  /** 数据目录, 用于保存数据库等需要长期保留的数据. */
  readonly data: string;

  /** 配置目录, 用于保存用户偏好和快捷键设置等配置. */
  readonly config: string;

  /** 缓存目录, 用于存放缩略图等可重新生成的数据. */
  readonly cache: string;

  /** 状态目录, 用于保存窗口位置和最近打开的文件列表等运行状态. */
  readonly state: string;

  /** 日志目录, 用于存放应用运行日志. */
  readonly log: string;

  /** 临时目录, 用于存放解压或转换文件时产生的中间文件. */
  readonly temp: string;
}

/**
 * 获取当前用户的应用目录路径. 目前仅支持 Windows.
 *
 * 仅计算路径, 不检查目录是否存在, 也不创建目录.
 *
 * @param appName - 应用名, 应为单个有效的目录名.
 * @returns 按用途划分的应用目录路径.
 * @throws 如果当前平台不受支持, 则抛出 `Error`.
 *
 * @example
 * ```ts
 * import { getAppDirs } from "@yanzotools/desktop";
 * import { join } from "node:path";
 *
 * const dirs = getAppDirs("YanzoTools");
 * const configPath = join(dirs.config, "settings.json");
 * ```
 */
export function getAppDirs(appName: string): AppDirs {
  switch (process.platform) {
    case "win32":
      return getWindowsAppDirs(appName);
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}

function getWindowsAppDirs(appName: string): AppDirs {
  const local = process.env.LOCALAPPDATA || join(homedir(), "AppData", "Local");
  const roaming = process.env.APPDATA || join(homedir(), "AppData", "Roaming");
  const data = join(local, appName);

  return {
    data,
    config: join(roaming, appName),
    cache: join(data, "cache"),
    state: join(data, "state"),
    log: join(data, "logs"),
    temp: join(tmpdir(), appName),
  };
}
