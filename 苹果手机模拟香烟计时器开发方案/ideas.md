# Ember 模拟香烟计时器 - 设计方案

## 设计方案一：黑暗奢华（Dark Luxury）
<response>
<text>
**Design Movement**: 黑暗奢华 / 电影感极简主义（Cinematic Minimalism）

**Core Principles**:
1. 极致的黑暗背景营造沉浸感，让香烟成为唯一视觉焦点
2. 金色与琥珀色作为唯一强调色，呼应余烬的温暖光芒
3. 所有动画都服务于"时间流逝"的叙事，而非装饰
4. 触觉优先：整个屏幕都是交互区域

**Color Philosophy**: 
- 背景：#0a0a0a（近乎纯黑，营造深夜独处的静谧感）
- 余烬/强调：#D4AF37 → #FF6B35（金色到橙红的渐变，模拟真实余烬）
- 烟灰：#3a3a3a → #5a5a5a（深灰色系，有质感）
- 文字：#f0e6d3（暖白，不刺眼）
- 烟雾：rgba(200,200,200,0.15)（半透明白灰）

**Layout Paradigm**: 
垂直居中单焦点布局——香烟占据屏幕中央70%高度，计时器数字悬浮于上方，设置入口隐藏于右上角齿轮图标。整体采用全屏沉浸式设计，无任何多余UI元素。

**Signature Elements**:
1. 香烟余烬的"呼吸"光晕——忽明忽暗的橙红色辉光，用CSS/Canvas动画实现
2. 程序化烟雾粒子——多个半透明粒子从烟头飘向屏幕顶部，受重力和随机扰动影响
3. 烟灰堆积效果——随时间推移，烟灰段逐渐增长，颜色从深灰到浅灰

**Interaction Philosophy**: 
点击任意位置开始/暂停，长按重置。无多余按钮，交互即体验本身。

**Animation**: 
- 余烬光晕：2-4秒周期的正弦波亮度变化，模拟真实燃烧的不规则感
- 烟雾粒子：每0.5秒生成1-2个粒子，向上漂移同时横向随机游走，透明度逐渐降低
- 烟身缩短：根据计时进度线性缩短香烟白色部分
- 烟灰增长：与烟身缩短同步，灰色段从下往上延伸

**Typography System**: 
- 计时器数字：Playfair Display（衬线体），大号，金色
- 标语/标题：Cormorant Garamond（优雅衬线体），细体
- UI文本：DM Sans（现代无衬线），小号，暖白
</text>
<probability>0.08</probability>
</response>

## 设计方案二：工业美学（Industrial Craft）
<response>
<text>
**Design Movement**: 工业极简主义 / 包豪斯精神

**Core Principles**:
1. 功能即形式，每个视觉元素都有明确目的
2. 粗粝的纹理感对比精确的几何形态
3. 单色调为主，仅用余烬色打破沉默

**Color Philosophy**: 深炭灰 #1a1a1a 背景，铁锈橙 #c0392b 余烬，水泥灰 #888 烟灰

**Layout Paradigm**: 左对齐非对称布局，香烟倾斜15度放置

**Signature Elements**:
1. 粗粝的噪声纹理背景
2. 倾斜的香烟（模拟手持姿态）

**Interaction Philosophy**: 滑动调节时长，点击点燃

**Animation**: 粗犷的抖动感，余烬闪烁更不规则

**Typography System**: Space Mono（等宽）+ Bebas Neue（标题）
</text>
<probability>0.05</probability>
</response>

## 设计方案三：日式侘寂（Wabi-Sabi）
<response>
<text>
**Design Movement**: 侘寂美学 / 不完美之美

**Core Principles**:
1. 不完美、不对称、不完整是美的核心
2. 时间的痕迹即是美——烟灰的堆积是艺术
3. 极简到极致，只留最本质的元素

**Color Philosophy**: 墨黑 #111 背景，枯叶金 #b8860b 余烬，宣纸白 #f5f0e8 文字

**Layout Paradigm**: 香烟微微偏离中心，营造禅意的不对称感

**Signature Elements**:
1. 毛笔风格的烟雾轨迹
2. 日文"燃"字作为水印装饰

**Interaction Philosophy**: 静默，无声，只有视觉

**Animation**: 极慢，如冥想般的节奏

**Typography System**: Noto Serif JP + 极细无衬线
</text>
<probability>0.07</probability>
</response>

---

## 最终选择：方案一 - 黑暗奢华（Dark Luxury）

选择理由：最符合设计文档中"黑暗中的奢华"的设计理念，金色余烬与黑色背景的强烈对比能最大化香烟燃烧的视觉冲击力，同时 Playfair Display 衬线字体赋予计时器高级感。
