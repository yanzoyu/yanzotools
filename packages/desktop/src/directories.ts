import { homedir, tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";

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
 * 获取当前用户的应用目录路径. 目前支持 Windows 和 Linux.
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
    case "linux":
      return getLinuxAppDirs(appName);
    case "win32":
      return getWindowsAppDirs(appName);
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}

/** 按 XDG 基本目录规范分别确定数据, 配置, 缓存和状态目录. */
function getLinuxAppDirs(appName: string): AppDirs {
  const home = homedir();
  const data = join(
    resolveXdgDir(process.env.XDG_DATA_HOME, join(home, ".local", "share")),
    appName,
  );
  const config = join(resolveXdgDir(process.env.XDG_CONFIG_HOME, join(home, ".config")), appName);
  const cache = join(resolveXdgDir(process.env.XDG_CACHE_HOME, join(home, ".cache")), appName);
  const state = join(
    resolveXdgDir(process.env.XDG_STATE_HOME, join(home, ".local", "state")),
    appName,
  );
  return {
    data,
    config,
    cache,
    state,
    // 日志随应用状态保存, 因此也受 XDG_STATE_HOME 影响.
    log: join(state, "logs"),
    temp: join(tmpdir(), appName),
  };
}

/** XDG 目录必须使用绝对路径. 环境变量未设置, 为空或为相对路径时使用默认目录. */
function resolveXdgDir(value: string | undefined, fallback: string): string {
  return value && isAbsolute(value) ? value : fallback;
}

/** 配置使用漫游目录, 数据, 缓存, 状态和日志使用本地目录. */
function getWindowsAppDirs(appName: string): AppDirs {
  // 环境变量未设置或为空时, 使用用户主目录下对应的默认 AppData 路径.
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
