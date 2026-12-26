import {homedir} from "node:os";
import {join} from "node:path";

export function getLocalDataDir(appName: string): string {
  switch (process.platform) {
    case "win32":
      return join(
        join(homedir(), "AppData", "Local"), appName
      )
    default:
      throw new Error("Unsupported platform: " + process.platform);
  }
}
