import source from '../../theme/var.css?raw';

const labels = {
    light: '浅色',
    dark: '暗夜',
    'new-year-2022': '新年 2022',
    'new-year-2023': '新年 2023',
    'new-year-2024': '新年 2024'
};

export const themes = Array.from(
    new Set(Array.from(source.matchAll(/\[data-theme="([^"]+)"\]/g), ([, id]) => id)),
    (id) => ({ id, label: labels[id] || id })
);

export const palette = [
    { name: '主色', property: '--theme-color-primary' },
    { name: '强调色', property: '--theme-accent-color' },
    { name: '面板', property: '--theme-surface-bg-color' },
    { name: '正文', property: '--theme-surface-text-color' },
    { name: '成功', property: '--theme-status-success-color' },
    { name: '警告', property: '--theme-status-warning-color' },
    { name: '危险', property: '--theme-status-danger-color' }
];
