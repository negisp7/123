---
name: html5-game-android
description: 使用 HTML5 + Canvas + TypeScript（React 框架）开发完整的2D 游戏，并通过 Capacitor 打包为 Android APK。适用于：开发打砖块、跑酷、益智等 2D 休闲游戏；将 Web 游戏打包为可安装的 Android APK；为游戏添加 Web Audio API 程序合成音效；需要完整游戏开发到 APK 交付的端到端流程。
---

# HTML5 游戏开发 + Android 打包技能

## 整体流程概览

```
1. 初始化 Web 项目（webdev_init_project）
2. 开发游戏核心（Canvas + TypeScript）
3. 集成音效系统（Web Audio API）
4. 构建生产版本（pnpm build）
5. 配置 Capacitor（安装 + cap add android）
6. 配置 Android 环境（Java 21 + Android SDK）
7. 构建 APK（./gradlew assembleDebug）
8. 交付 APK 文件
```

---

## 第一阶段：游戏开发

### 项目结构

使用 `webdev_init_project` 初始化后，游戏代码组织如下：

```
client/src/
  game/
    engine.ts      ← 游戏状态、物理逻辑、碰撞检测
    renderer.ts    ← Canvas 2D 渲染器
    levels.ts      ← 关卡数据与砖块造型
    audio.ts       ← Web Audio API 音效引擎
  components/
    GameCanvas.tsx ← React Canvas 容器组件
  pages/
    Home.tsx       ← 菜单、关卡选择、游戏界面
```

### 游戏循环模式

```typescript
// GameCanvas.tsx 中的标准游戏循环
const gameLoop = useCallback(() => {
  // 1. 更新逻辑（物理、碰撞、道具）
  updateBalls(state, 1);
  checkBallBrickCollision(state);
  updatePowerups(state);

  // 2. 渲染
  render(ctx, state);

  animFrameRef.current = requestAnimationFrame(gameLoop);
}, []);

useEffect(() => {
  animFrameRef.current = requestAnimationFrame(gameLoop);
  return () => cancelAnimationFrame(animFrameRef.current);
}, [gameLoop]);
```

### 关键设计原则

- **Canvas 尺寸固定**：使用逻辑坐标（如 480xd7800），CSS 缩放适配屏幕，避免物理像素问题
- **状态集中管理**：所有游戏状态放入单一 `GameState` 对象，通过 `useRef` 持有（不触发 React 重渲染）
- **砖块造型用像素矩阵**：用 0/1 二维数组定义关卡图案，1 表示有砖块，0 表示空格
- **触屏优先**：挡板控制同时支持鼠标和触摸事件，`touchAction: 'none'` 防止默认滚动

详见参考文档：`references/game-architecture.md`

---

## 第二阶段：Web Audio API 音效系统

所有音效通过程序合成，无需外部音频文件。详见 `references/audio-patterns.md`。

### 核心原则

- 用户首次交互（点击/触摸）后才能初始化 AudioContext（浏览器安全限制）
- 调用 `audioCtx.resume()` 恢复被浏览器挂起的上下文
- BGM 使用 `setTimeout` 调度器循环，不使用 `setInterval`（避免音频漂移）

### 音效类型速查

| 音效 | 合成方式 |
| :--- | :--- |
| 击砖/碰撞 | `OscillatorNode`（triangle）+ 短噪声 |
| 爆炸 | 宽带噪声 + 低频下滑 sawtooth |
| 道具拾取 | 音阶序列（多个 sine 音符） |
| 背景音乐 | 低音线（sawtooth）+ 旋律（triangle）+ 打击乐（噪声+滤波） |

---

## 第三阶段：Android 打包

### 环境要求

| 组件 | 版本要求 | 安装方式 |
| :--- | :--- | :--- |
| Java | **21**（Capacitor 8 要求） | SDKMAN：`sdk install java 21.0.5-tem` |
| Android SDK | platform-tools + build-tools;34.0.0 + platforms;android-34 | sdkmanager |
| Capacitor | @capacitor/core + @capacitor/cli + @capacitor/android | pnpm add |
| Gradle | 8.x（自动下载） | gradlew wrapper |

> **重要**：Capacitor 8 要求 Java 21，系统默认的 Java 11 会报 `UnsupportedClassVersionError`。必须通过 SDKMAN 安装 Java 21 并设置 `JAVA_HOME`。

### 一键打包脚本

运行 `scripts/build_apk.sh` 可自动完成环境配置和 APK 构建。

```bash
bash /home/ubuntu/skills/html5-game-android/scripts/build_apk.sh /path/to/project
```

### capacitor.config.ts 模板

```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourcompany.appname',
  appName: '应用名称',
  webDir: 'dist/public',
  server: { androidScheme: 'https' },
};

export default config;
```

### 常见错误排查

| 错误信息 | 原因 | 解决方案 |
| :--- | :--- | :--- |
| `UnsupportedClassVersionError: class file version 61.0` | Java 版本不足 | `sdk use java 21.0.5-tem` |
| `invalid source release: 21` | JAVA_HOME 指向旧版本 | `export JAVA_HOME=/home/ubuntu/.sdkman/candidates/java/21.0.5-tem` |
| `sdk.dir not set` | 缺少 local.properties | `echo "sdk.dir=/home/ubuntu/android-sdk" > android/local.properties` |
| License not accepted | SDK 许可证未接受 | `printf 'y\n' \| sdkmanager --licenses` |
| Gradle 构建卡住无输出 | 首次下载 Gradle wrapper（~150MB） | 等待 5-10 分钟，用 `ps aux \| grep gradle` 确认进程存在 |

### 输出与部署

- APK 输出路径：`android/app/build/outputs/apk/debug/app-debug.apk`
- Debug APK 无需签名，可直接安装（需开启「允许未知来源」）
- Release APK 需要签名密鑰，用于 Google Play 上架
- iOS 打包需要 macOS + Xcode，无法在 Linux 沙筱中完成
- Web Audio API 在 Android WebView 中完全支持，无需额外配置
