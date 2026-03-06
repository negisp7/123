# Ember: 模拟香烟计时器 App 设计方案

---

## 1. 概述

**Ember** 是一款为 iPhone 设计的创新概念应用，它将一个功能性的计时器与一个极具沉浸感的视觉体验相结合。其核心是通过超写实的动画模拟一根香烟从点燃到燃尽的全过程，以此来度量时间的流逝。这款应用旨在为用户提供一种新颖、专注且带有艺术美感的计时方式，适用于需要短暂专注、冥想放松或仅仅是寻求独特数字体验的场景。

### 1.1. 设计理念

Ember 的设计哲学是 **“时间，精美地燃烧” (Time, beautifully burned)**。它摒弃了传统的数字或指针式计时器，通过一个缓慢、持续且视觉上引人入胜的过程来表现时间。这种设计旨在将用户的注意力从焦虑的倒计时中解放出来，转向一种更自然、更具仪式感的体验。

### 1.2. 目标用户

*   **创意工作者**：如作家、设计师、开发者，他们可以使用 “番茄工作法” 并以一种更优雅的方式来追踪工作和休息时间。
*   **冥想与正念练习者**：将香烟的燃烧过程作为一个视觉焦点，帮助集中注意力，进行短暂的冥想或呼吸练习。
*   **寻求新奇体验的用户**：对独特、美观且具有创新交互方式的 App 感兴趣的数字产品爱好者。
*   **戒烟者或吸烟者**：提供一个虚拟的、无害的替代品，满足心理上的仪式感需求，或作为控制吸烟间隔的工具。

---

## 2. 视觉与品牌设计

Ember 的视觉风格定义为 **“黑暗中的奢华” (Dark Luxury)**，营造一种静谧、高级且富有电影感的氛围。

### 2.1. App 名称与图标

*   **名称**：**Ember** (余烬)。这个词直接指向香烟燃烧时末端的火光，既贴切又富有诗意，暗示着时间的温暖与消逝。
*   **图标**：一个极简的图标，在深邃的黑色背景上，呈现一根香烟的金色过滤嘴和一小点燃烧的亮橙色余烬。

### 2.2. 启动页

启动页是用户对 App 的第一印象，它将直接确立产品的基调。

![App 启动页](https://private-us-east-1.manuscdn.com/sessionFile/ezD4oXUtqZb7iRsz0AlbIF/sandbox/uvR3XIXX1WEANQjq1idCtP-images_1772267746365_na1fn_L2hvbWUvdWJ1bnR1L2FwcF9kZXNpZ24vc2NyZWVuX3NwbGFzaA.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZXpENG9YVXRxWmI3aVJzejBBbGJJRi9zYW5kYm94L3V2UjNYSVhYMVdFQU5RanExaWRDdFAtaW1hZ2VzXzE3NzIyNjc3NDYzNjVfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyRndjRjlrWlhOcFoyNHZjMk55WldWdVgzTndiR0Z6YUEucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GiOpgzBIjrCf8QsD3wW4JzW7UzpW9jb8TQHsOo7Sp9hALBkhAAKtUhNwRmDoQAAJlA5whkepNDCRoI9Yn-oRfJm~Sr-xu-7TL5wGtvCFX3ppj8cnj6xdyCkf43jizh4Pn-0y~JTpXiPB6cP098NKIl-jgznaBcnV10UdybuG49-96TanmQLppegUxEtu6peEQjbRwlpZg5NX35NtfyshwrloUzWuvh4ZEuk-2kyMjqwN16Wu8eDVUNX67WJPaC2v4nyd~pFOf14WppZXMNgo7tph9ro53ByxbeFDmlz3LkLnBWYUli6OXOywOOzJdH1lNDRaQqyCJYEHyPvDv1f6NQ__)

> **设计说明**: 启动页展示了一根垂直的、点燃的香烟，烟头发出温暖的辉光，优雅的烟雾向上飘散。下方是 App 名称 “Ember” 和标语 “Time, beautifully burned.”，字体采用纤细的衬线体，颜色为奢华的金色。

### 2.3. 色彩与字体

*   **主色调**：近乎纯黑的深邃背景 (`#0a0a0a`)，营造出专注、不受打扰的环境。
*   **强调色**：温暖的琥珀色/金色 (`#D4AF37` 范围)，用于计时器数字、按钮和交互元素，与燃烧的烟头形成视觉呼应。
*   **辅助色**：不同层次的灰色用于烟雾和烟灰，以及白色用于文本。
*   **字体**：
    *   **计时器/标题**: 采用优雅的衬线字体 (如 Playfair Display 或类似的字体)，增强高级感。
    *   **UI 文本**: 采用清晰、现代的无衬线字体 (如 San Francisco)，保证可读性。

---

## 3. 核心功能与交互

Ember 的核心是模拟体验，所有功能都围绕这一中心展开。

### 3.1. 主界面与计时器

主界面是 App 的核心，用户在这里启动和观察计时过程。

![App 主界面](https://private-us-east-1.manuscdn.com/sessionFile/ezD4oXUtqZb7iRsz0AlbIF/sandbox/uvR3XIXX1WEANQjq1idCtP-images_1772267746365_na1fn_L2hvbWUvdWJ1bnR1L2FwcF9kZXNpZ24vc2NyZWVuX21haW4.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZXpENG9YVXRxWmI3aVJzejBBbGJJRi9zYW5kYm94L3V2UjNYSVhYMVdFQU5RanExaWRDdFAtaW1hZ2VzXzE3NzIyNjc3NDYzNjVfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyRndjRjlrWlhOcFoyNHZjMk55WldWdVgyMWhhVzQucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oZLd82q~MUa~OcqXsRCrnHgC9jVD--6iZaZHqqky296edkCEbPVOX965EEkbX6WUYDdResRQ2yZ4ugevB2YRzT8hUWkQzprpBtxaPeLVEiqpQtk9wW0l6zHmHK7iQUyn9kArfYwKH16knxy3wmzIH5IDAX7f2wU1Rmv6Rl-gpn~1WiCsM0BBOeGVJyyh1jVp6OpEG3rqwM6nXQTksu5igFtBNlAEFk9790ina3E~6LSCzaISAhKDp1a1nXI4~Pd09WljqA1dYNsWeP3s-YSxhOoBZq9ojdwE3xZ4kEHP2azEyBJtzM-w67hRgDWX9EoWmCmouGRTFJFyT5fJ6RDbGg__)

*   **计时显示**: 屏幕顶部的数字计时器清晰地显示剩余时间。
*   **视觉进度条**: 数字下方是一个与香烟长度对应的进度条，直观展示燃烧进度。
*   **核心动画**: 屏幕中央的香烟是视觉焦点。当计时开始时：
    *   烟头的 “Ember” (余烬) 会发出忽明忽暗的逼真光效。
    *   烟身会随着时间推移而缓慢缩短，烟灰则逐渐增长、堆积，并可能出现自然的裂纹。
    *   烟雾会持续、自然地向上飘散，其形态和密度可以随用户的交互（如晃动手机）而改变。
*   **交互**: 用户只需轻点屏幕任意位置即可开始或暂停计时。

### 3.2. 计时完成

当计时结束时，App 会提供一个明确的反馈。

![计时完成界面](https://private-us-east-1.manuscdn.com/sessionFile/ezD4oXUtqZb7iRsz0AlbIF/sandbox/uvR3XIXX1WEANQjq1idCtP-images_1772267746365_na1fn_L2hvbWUvdWJ1bnR1L2FwcF9kZXNpZ24vc2NyZWVuX2ZpbmlzaGVk.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZXpENG9YVXRxWmI3aVJzejBBbGJJRi9zYW5kYm94L3V2UjNYSVhYMVdFQU5RanExaWRDdFAtaW1hZ2VzXzE3NzIyNjc3NDYzNjVfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyRndjRjlrWlhOcFoyNHZjMk55WldWdVgyWnBibWx6YUdWay5wbmciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=OoLZ~wWYUOEwQsAOYapHoQnObCoJ5c7sq307IA6Zp3QAJ5HZXP5ncdNK5LIbAI~mTFpCDocPg91FpwE7GfVpv~Jz~T4PBHBQo9NDGc35wtqXuoNpwWehQfHi8cznB7lSefRaQnJrZyLF~9voIgj4EMEFYTh6zyOAm4xXpTb4HslX3hUzDfPiIyvJnq89zhLmFpxYJDv3keHGRj~F6-DnC~ALqu7VDQr1NEhfx3CgiJn7T00hkPnQRQ12lKQavUpr9XbcqfXLXibqSRFJEr5DnIapheJXojbq2OngdFo1mIE6hrRasXsl65vpFEbUvgOG3HuGjMl42r-PfCd0Fmxvmw__)

> **设计说明**: 香烟已完全燃尽，只剩下一截脆弱的烟灰。计时器显示 “00:00”，并弹出 “Time is up” 的提示。用户可以选择 “Start Again” (重新开始) 或 “Done” (完成)。

### 3.3. 设置与自定义

用户可以根据个人偏好调整 App 的行为。

![App 设置界面](https://private-us-east-1.manuscdn.com/sessionFile/ezD4oXUtqZb7iRsz0AlbIF/sandbox/uvR3XIXX1WEANQjq1idCtP-images_1772267746365_na1fn_L2hvbWUvdWJ1bnR1L2FwcF9kZXNpZ24vc2NyZWVuX3NldHRpbmdz.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZXpENG9YVXRxWmI3aVJzejBBbGJJRi9zYW5kYm94L3V2UjNYSVhYMVdFQU5RanExaWRDdFAtaW1hZ2VzXzE3NzIyNjc3NDYzNjVfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyRndjRjlrWlhOcFoyNHZjMk55WldWdVgzTmxkSFJwYm1kei5wbmciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=KHSfuv0vV4pbxhty~PkZiNnEJGAQlgeW8kk8D6wM7u9m1JKJlGe5j0GrrGm0tQuiHxUQdDy5-LDejBTALUoTI1KF0b2nI4eXRs4o3zAviAJAusyII-Ya5~0c-nXi4AoIXKfV3VdHsaXsRW56H50imK1trQF0-NJwLnHpH7q4yFc~-O9K0w30kOU9xNH6iN6pIlSjYFjUgvUbAFE9MNIU8XUwrJxlbxmViOM-Z~MG3sGALBp9EhZsCtSZrVJYCsM92tZam7FEXmZeX5xBUDvfuAxM990dXDHnlDQsb4SG1wgq7pbf1KdgirLouACuPU-Nr84oJrJ1m-ibH2vnhXhKSw__)

*   **计时时长 (Timer Duration)**: 通过滑块自由设定，范围从1分钟到60分钟。
*   **香烟风格 (Cigarette Style)**: 提供多种视觉选择，如经典、细长、薄荷等，未来可作为内购项目扩展。
*   **燃烧速度 (Burn Speed)**: 调整动画的快慢，以匹配不同的心境。
*   **感官反馈 (Sensory Feedback)**:
    *   **音效 (Sound Effects)**: 开启后可听到逼真的香烟燃烧时的“噼啪”声。
    *   **触感反馈 (Haptic Feedback)**: 在计时开始、结束或特定节点提供震动反馈。
*   **烟雾强度 (Smoke Intensity)**: 调整烟雾动画的浓度和可见度。

---

## 4. 用户体验流程

Ember 的用户流程被设计得尽可能简单、直观，减少不必要的操作。

![用户流程图](https://private-us-east-1.manuscdn.com/sessionFile/ezD4oXUtqZb7iRsz0AlbIF/sandbox/uvR3XIXX1WEANQjq1idCtP-images_1772267746365_na1fn_L2hvbWUvdWJ1bnR1L2FwcF9kZXNpZ24vdXNlcl9mbG93.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZXpENG9YVXRxWmI3aVJzejBBbGJJRi9zYW5kYm94L3V2UjNYSVhYMVdFQU5RanExaWRDdFAtaW1hZ2VzXzE3NzIyNjc3NDYzNjVfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyRndjRjlrWlhOcFoyNHZkWE5sY2w5bWJHOTMucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=jerLI0HUdvpVt5iXSHnpSJV9k6nN8uwwHnwByzWW9wu1VkqZSXkvUvTHOMlqTW6RyLSQp0WDQXEjn-zjOZB1r9MaEfpGCI~cc2tSyUC9COC2nciDuz4VxT9GXFW4l9Yl6n5lwKXpFnbUWVQbM03w5HIFg8vUiliqeVk3nKG3bC-3fBFcaRKU5TsBU5q683pIG7ua3q7DAK8WhVgDxIMlgNNpfKStV-26K4A1WgMhE8RT3nAoISVet2FPCRFtTa3s1WrJoXGYfrU2rtD~EpEUzUwl2qBhk87oU-ysINp2NWJjH6G7SrTG2Uhkq3MU8T05jZzb9KwwIhqA3cl~SJ8ewg__)

1.  **启动 App**: 用户看到优雅的启动页，随即进入主界面。
2.  **设置计时**: 用户可以直接点击开始，使用默认时长；或通过右上角的齿轮图标进入设置页面，自定义时长和其他选项。
3.  **开始计时**: 在主界面点击屏幕，计时开始，香烟开始燃烧。
4.  **暂停/继续**: 在燃烧过程中，再次点击屏幕可暂停，计时器和动画均会停止。再点一次则继续。
5.  **计时结束**: 动画播放完毕，显示完成界面，用户可选择重新开始或退出。

---

## 5. 技术实现构想

为了实现超写实的视觉效果，可以采用以下技术方案：

*   **UI 框架**: 使用 **SwiftUI** 构建现代、响应式的用户界面。
*   **核心动画**: 
    *   **香烟燃烧**: 可以使用预渲染的图像序列 (Sprite Sheet) 或基于着色器 (Shader) 的动态纹理来实现。后者能提供更高的真实感和动态变化，例如烟灰的裂纹和剥落。
    *   **烟雾效果**: 采用 **SpriteKit** 或 **Metal** 中的粒子系统 (Particle System) 来生成程序化的、对用户交互（如陀螺仪）有响应的动态烟雾。
    *   **余烬光效**: 通过辉光着色器 (Glow Shader) 实现忽明忽暗的呼吸感光晕。
*   **计时逻辑**: 使用 iOS 的 `Timer` 或 `Combine` 框架来管理计时状态。
*   **音频与触感**: 分别通过 `AVFoundation` 和 `Core Haptics` 框架实现。
