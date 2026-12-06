# OpenAA UI
OpenAA 系列网站公共设计系统。初始版本 0.1.0，尚未接入各站。

加载顺序：tokens.css、layout.css、header.css、footer.css。内页显式设置 html.oa-layout；使用 oa-* 类名，避免污染业务组件。sites.json 为站点顺序和名称的唯一来源。各框架在本地适配 HTML、Astro、React 组件，保留原有分享与安装逻辑。使用已核实原版 Logo。

发布采用固定提交版本同步至各站本地；不得在运行时跨站引用 CSS。主站不参与。Go 首页复用公共品牌、名单、图标和行为，但保留独立布局。详见 AGENTS.md。

Go 首页不得应用普通内页外框或按钮尺寸；构建时同步公共资源，保留原有悬浮布局。
