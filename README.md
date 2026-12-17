# between-us-landing

Felt 织思墙的营销落地页。**与产品本体严格区分：**

| | 仓库 | 用途 |
|---|---|---|
| 产品本体 | `monster612-liu/Felt-` | 画布应用，官网 between-us.top |
| 本仓库 | `monster612-liu/between-us-landing` | 营销落地页，CTA 指向 between-us.top |

改这里永远不会影响产品功能；改产品也不要来这里。

## 设计

三段式，情绪先行，不说教、不堆功能：

1. **情绪钩子** — 光影婆娑的纸面墙 +「把一闪而过的念头，贴住。」+ 一个按钮
2. **价值感知** — 三面墙（故事 / 创作 / 两个人）+ 可点织的试玩墙，体验即转化
3. **转化** — 免费 30 卡 / 20 绳，Pro 价格按语言分流只显本地价

语言按浏览器自动分流（zh 中文 / 其余英文），顶栏可切换，价格跟随语言：
国内 ¥15/月 · ¥98/年；海外 $8/月 · $64/年 · $99 买断。改价格时与产品全链路同步。

设计语言与产品一致：暖白纸面 `#FCFBF7`、墨炭 `#232426`、朱砂 `#C84B31`、衬线编辑体、克制留白。

## 结构

纯静态，零构建：`index.html` / `styles.css` / `script.js`。Vercel 直接部署。

## v2（2026-12-17）SEO 与转化

- SEO：canonical / hreflang / OG+Twitter 卡片（og.png 1200×630）/ JSON-LD SoftwareApplication / robots.txt / sitemap.xml。绑自定义域名时把 canonical、og:url、og:image、robots、sitemap 里的 vercel 域名一并换掉。
- 转化：CTA 全带 UTM（utm_content 区分 hero/try/join/top/sticky）；试玩墙预置一张种子卡，点 2 张即出转化入口；移动端吸底 CTA；复制链接 / 分享到 X。
- 数据：已埋 Vercel Analytics 脚本与 cta_click / copy_link / share_x 事件，需在 Vercel 项目 Analytics 页点一次 Enable 才开始收数。

## v4（2026-12-17）语言与地区

- 真墙入口已按用户决定剔除。
- 语言：浏览器语言自动分流，支持 ?lang=zh / ?lang=en 推广链接指定；顶栏为「中文 | EN」分段开关，当前语言高亮。
- 价格地区：按时区识别（中国大陆时区 → ¥15/¥98，其余 → $8/$64/$99），与语言解耦自动判断；手动切换语言时价格地区同步切换。

## v6（2026-12-17）全屏活墙 Hero

用户提供的产品 GIF（3.4MB）转码为 hero-wall.webm（285KB）/ hero-wall.mp4（499KB）+ hero-poster.jpg，全屏铺满 Hero，中央纸面光晕面纱保证文案可读，上下渐隐融入纸面。文案不变。reduced-motion 时只显静态海报。

## v8（2026-12-17）真实拍摄视频 Hero

用户实拍 galaxy 墙操作视频（1280×720 HEVC 14.9s/1.96MB 含音轨）处理：裁掉底部屏幕边框、去音轨、首尾 1.2s 交叉淡化无缝循环、24fps 压缩为 hero-wall.webm 636KB / mp4 677KB。文案强化真实感：眉题「一面真实的墙」，副文案点明 50 张卡真墙，CTA「开始织我的墙」。

## v11（2026-12-17）高清录屏素材 + 边缘修复

Hero 素材换为用户高清录屏（1280×720/19.6s）：去音轨、截取前 17.5s、首尾交叉淡化无缝循环、24fps 压缩 webm 724KB/mp4 811KB。中央遮罩保持去除（真实质感直出），仅恢复底部边缘渐隐防硬切、副文案字影与顶栏控件纸面底保可读。分享图 og.jpg 换为真实墙画面版。

## v13（2026-12-17）Hero 高品质自适应

用户反馈压缩过狠。重压高品质版（30fps，webm crf32 2.06MB / mp4 crf21 2.85MB），桌面与快连接自动用 HQ，移动端/省流量用轻量版（724KB），海报先行边下边播。
