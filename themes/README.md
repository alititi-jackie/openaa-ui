# OpenAA UI 1.0 试验版
共享模板由各站填入品牌、链接及业务文案。图标直接使用 icons 原文件。将 config.json 作为 window.OpenAAThemeConfig 在 theme.js 前加载，theme.css 放在基础样式后。资源全部固定提交并在本地构建。

默认 classic，另有 minimal 和 dark。当前范围为公共外壳，业务正文需单独验收。enabled 为总开关。节日示例均关闭，起日包含、止日不包含，纽约时区，优先级高者优先。每分钟及页面恢复时重新计算。仅 data-oa-preview 页面允许 ?theme=minimal&festival=spring 模拟，正式页面不接受参数。Go 首页和独立 404 不接入主题。主站排除。