module.exports = {
    plugins: {
        // 1. 最核心的 Tailwind v4 插件
        '@tailwindcss/postcss': {},

        // 2. 修复 Flexbox 漏洞（兼容旧版浏览器）
        'postcss-flexbugs-fixes': {},

        // 3. 现代 CSS 预设环境配置
        'postcss-preset-env': {
            autoprefixer: {
                flexbox: 'no-2009',
            },
            stage: 3,
            features: {
                'custom-properties': false,
            },
        },
    },
}