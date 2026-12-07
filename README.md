# OpenAA UI
OpenAA 系列网站公共设计系统。版本 0.3.0。普通页面外框对齐主站：默认最大 560px，768px 起 760px，1024px 起 960px，1280px 起 1040px；正文与页首跟随外框，保留统一阴影。各站须更新固定版本后重新构建才能生效。

适用站点：家族站点共 8 个，顺序与名称以 sites.json 为唯一来源：OpenAA、Go导航、EN英语、DMV题库、Tools工具、Box百宝箱、Number手机靓号、Domains域名馆。其中 openaa.com 是独立站点，不属于本仓库：它只出现在家族名单里供各站菜单与页脚链接，本身不使用本仓库的任何 UI 资源，其页面与导航由它自己的后台管理，不得按本仓库规范改动它。使用公共框架（页首、页脚、页宽等成套资源）的是 Go、EN、DMV、Tools、Number、Domains 六站；Box 为部分接入（tokens、页首、返回顶部），版式与页脚为其自有；各组件的细节范围以各自条目为准。各站新加页面等改动，先以本仓库为准。往本仓库新加任何组件或资源，须先经站长同意。

加载顺序：tokens.css、layout.css、header.css、footer.css。内页显式设置 html.oa-layout；使用 oa-* 类名，避免污染业务组件。sites.json 为站点顺序和名称的唯一来源。各框架在本地适配 HTML、Astro、React 组件，保留原有分享与安装逻辑。使用已核实原版 Logo。

发布采用固定提交版本同步至各站本地；不得在运行时跨站引用 CSS。主站不参与。Go 首页复用公共品牌、名单、图标和行为，但保留独立布局。详见 AGENTS.md。

Go 首页不得应用普通内页外框或按钮尺寸；构建时同步公共资源，保留原有悬浮布局。

返回顶部：适用 Go、EN、DMV、Tools、Number、Domains 六站，主站排除。构建时固定版本同步 floating-navigation.css/js；使用 oa-floating-navigation、oa-floating-button，滚动超过 600px 显示，保留各站已有返回上一页及特殊底部避让。

顶部加载进度条：适用 Go、EN、DMV、Tools、Number 五站，主站排除（规格源自主站原版）。构建时固定版本同步 progress.css/js；使用 oa-progress、oa-progress-bar。点击同站链接触发，内条 5 秒缓动至 70%，落地不补满不淡出，10 秒兜底复位，pageshow 复位，prefers-reduced-motion 时禁用。DMV 为 Next 客户端导航，保留其 React 组件 NavProgress 的原生实现（行内样式防全局规则覆盖），规格与本条一致，不同步 progress.js。
