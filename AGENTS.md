# OpenAA 公共 UI 强制规范
适用范围：家族 8 站名单以 sites.json 为准（OpenAA、Go导航、EN英语、DMV题库、Tools工具、Box百宝箱、Number手机靓号、Domains域名馆）。openaa.com 为独立站点，仅列入名单供各站链接，不使用本仓库资源，排除在外、不得修改。公共框架（页首、页脚、页宽等成套资源）适用 Go 内页、EN、DMV、Tools、Number、Domains 六站全站；Box 部分接入（tokens、页首、返回顶部），版式与页脚为其自有。各站新加页面、新加 UI 元素等改动，先以本仓库为准：先查本仓库规范与现成组件，能用公共件的一律用公共件，不得另起一套；本仓库尚没有的，先看是不是多站共用——多站都会用到的，才补进本仓库再同步各站；只是一站自己用的，留在本站，不要往本仓库里塞。往本仓库新加任何组件或资源，须先经站长同意后才可加入。Go 根首页采用特殊布局，复用公共资源与行为，不得改变视觉效果。
普通页面外框与主站 MobileContainer 一致：默认最大 560px，768px 起 760px，1024px 起 960px，1280px 起 1040px；宽度不足时全宽。正文及页首跟随外框，正文左右各 16px；阅读类内容可单独限宽。背景 #e2e8f0、白色主体、全断点保留主站同款阴影。公共页首、页脚、四方格及分享使用本仓库版本化资源。Logo 必须复用已核实的原版，不得重绘。各站独立业务导航、功能、SEO、URL、免责声明不得删除。DMV 专属介绍与州列表置于公共页脚前。公共页脚三行，当前站点加粗，版权年份自动更新。各站使用本地固定版本资源，不依赖跨站运行时加载。清理冲突旧规则，生成页面必须修改生成模板。发布前验证构建、桌面及手机显示、菜单和分享、安装及业务功能；未验证不得声称通过。
Go 首页不得应用普通内页外框或按钮尺寸；构建时同步公共资源，保留原有悬浮布局。

返回顶部：适用 Go、EN、DMV、Tools、Number、Domains 六站，主站排除。构建时固定版本同步 floating-navigation.css/js；使用 oa-floating-navigation、oa-floating-button，滚动超过 600px 显示，保留各站已有返回上一页及特殊底部避让。

顶部加载进度条：适用 Go、EN、DMV、Tools、Number 五站，主站排除，规格源自主站原版（3px、#2563eb、轨道 rgba(37,99,235,.15)、5 秒缓动至 70%、落地不补满）。构建时固定版本同步 progress.css/js，使用 oa-progress、oa-progress-bar；各站不得再保留本地自制进度条。DMV 保留其 React 组件 NavProgress（Next 客户端导航 + 行内样式防覆盖），规格须与 progress.css 一致。

导航与控件套（0.4.0）：悬浮返回上一页由 floating-navigation.js 自动生成，各站不得自写（DMV React 适配除外，规格须一致）；面包屑一律 oa-crumbs，横向导航一律 oa-sitenav，分类筛选一律 oa-chips，弹窗关闭一律 oa-close；按钮、输入、搜索一律 controls.css 的 oa-btn/oa-field/oa-search；卡片与正文一律 content.css 的 oa-card/oa-content；提示一律 OpenAAUI.toast，不得用 alert 或自制提示条。能以主站为基准的规格（按钮、输入、提示条）以主站现行值为准。工具页内部功能标签页、Go 首页搜索框等单站业务控件不在套内，登记为例外，不得据此新增第三套样式。

404 页一律用 oa-empty 版式（眉题+标题+说明+按钮行），规格对齐主站；全局 polish（::selection、:focus-visible）在 layout.css，各站不得另写。0.5.0 为本轮统一定版，各站一次性迁移，不得分轮跟版。
