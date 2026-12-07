# OpenAA 公共 UI 强制规范
适用 Go 内页、EN、DMV、Tools、Number 全站。openaa.com 排除，不得修改。Go 根首页采用特殊布局，复用公共资源与行为，不得改变视觉效果。
普通页面外框与主站 MobileContainer 一致：默认最大 560px，768px 起 760px，1024px 起 960px，1280px 起 1040px；宽度不足时全宽。正文及页首跟随外框，正文左右各 16px；阅读类内容可单独限宽。背景 #e2e8f0、白色主体、全断点保留主站同款阴影。公共页首、页脚、四方格及分享使用本仓库版本化资源。Logo 必须复用已核实的原版，不得重绘。各站独立业务导航、功能、SEO、URL、免责声明不得删除。DMV 专属介绍与州列表置于公共页脚前。公共页脚三行，当前站点加粗，版权年份自动更新。各站使用本地固定版本资源，不依赖跨站运行时加载。清理冲突旧规则，生成页面必须修改生成模板。发布前验证构建、桌面及手机显示、菜单和分享、安装及业务功能；未验证不得声称通过。
Go 首页不得应用普通内页外框或按钮尺寸；构建时同步公共资源，保留原有悬浮布局。

返回顶部：适用 Go、EN、DMV、Tools、Number、Domains 六站，主站排除。构建时固定版本同步 floating-navigation.css/js；使用 oa-floating-navigation、oa-floating-button，滚动超过 600px 显示，保留各站已有返回上一页及特殊底部避让。域名站仅纳入此悬浮组件规范，不改变现有布局。

顶部加载进度条：适用 Go、EN、DMV、Tools、Number 五站，主站排除，规格源自主站原版（3px、#2563eb、轨道 rgba(37,99,235,.15)、5 秒缓动至 70%、落地不补满）。构建时固定版本同步 progress.css/js，使用 oa-progress、oa-progress-bar；各站不得再保留本地自制进度条。DMV 保留其 React 组件 NavProgress（Next 客户端导航 + 行内样式防覆盖），规格须与 progress.css 一致。
