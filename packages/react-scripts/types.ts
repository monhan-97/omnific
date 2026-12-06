import type { Configuration } from '@rspack/core';

/**
 * 传递给构建和开发命令的运行时上下文。
 */
export type ScriptContext = {
  /**
   * 当前解析后的 Rspack 配置。
   */
  rspackConfig: Configuration;
};
