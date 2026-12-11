<template>
    <div class="site">
        <a class="skip-link" href="#main">跳到内容</a>

        <header class="site-header">
            <div class="shell header-inner">
                <a class="brand" href="#top">
                    <span class="brand-mark" aria-hidden="true">H</span>
                    Hanser UI
                </a>
                <nav class="top-links" aria-label="页面">
                    <a href="#themes">主题</a>
                    <a href="#components">组件</a>
                    <a class="source-link" href="https://github.com/KazooTTT/hanser-ui">GitHub <span aria-hidden="true">↗</span></a>
                </nav>
            </div>
        </header>

        <div id="top" class="shell layout">
            <aside class="sidebar">
                <nav aria-label="展示目录">
                    <a class="sidebar-heading" href="#themes">主题</a>
                    <a v-for="theme in themes" :key="theme.id" href="#themes"
                          :class="{ 'current-theme': selectedTheme === theme.id }"
                          @click="setTheme(theme.id)">
                        <span class="nav-swatch" :data-theme="theme.id"></span>
                        {{ theme.label }}
                    </a>
                    <a class="sidebar-heading component-links" href="#components">组件</a>
                    <a v-for="item in sections" :key="item.id" :href="'#' + item.id">{{ item.title }}</a>
                </nav>
            </aside>

            <main id="main" tabindex="-1">
                <section class="hero" aria-labelledby="page-title">
                    <div class="hero-copy">
                        <h1 id="page-title">组件与主题</h1>
                        <p>Hanser 弹幕组的 Vue 组件库。在不同主题下试用表单、弹层和反馈组件。</p>
                    </div>
                    <div class="hero-preview" aria-hidden="true">
                        <div class="hero-preview-top">
                            <span></span><span></span><span></span>
                        </div>
                        <div class="hero-preview-body">
                            <span class="hero-preview-avatar">H</span>
                            <span class="hero-preview-lines"><i></i><i></i></span>
                            <span class="hero-preview-toggle"></span>
                        </div>
                    </div>
                </section>

                <section id="themes" class="section" aria-labelledby="themes-title">
                    <div class="section-heading">
                        <h2 id="themes-title">主题</h2>
                        <span class="heading-note">{{ themes.length }} 款主题</span>
                    </div>
                    <div class="theme-options" role="group" aria-label="选择展示主题">
                        <button
                            v-for="theme in themes"
                            :key="theme.id"
                            type="button"
                            class="theme-option"
                            :aria-pressed="selectedTheme === theme.id"
                            @click="setTheme(theme.id)">
                            <span class="theme-preview" :data-theme="theme.id" aria-hidden="true">
                                <span class="preview-surface"><i></i><i></i></span>
                                <span class="preview-colors"><i></i><i></i></span>
                            </span>
                            <span class="theme-option-text">
                                <span>{{ theme.label }}</span>
                                <i v-if="selectedTheme === theme.id" class="theme-check" aria-hidden="true"></i>
                            </span>
                        </button>
                    </div>
                    <ul class="palette" aria-label="当前主题色板">
                        <li v-for="token in palette" :key="token.property">
                            <span class="palette-swatch" :style="{ background: 'var(' + token.property + ')' }"></span>
                            <span>{{ token.name }}</span>
                        </li>
                    </ul>
                    <details class="theme-artwork" @toggle="wallpaperOpen = $event.target.open">
                        <summary>预览当前主题的背景图</summary>
                        <div v-if="wallpaperOpen" class="theme-wallpaper" role="img" :aria-label="currentTheme.label + '主题的背景图'"></div>
                    </details>
                </section>

                <section id="components" class="section" aria-labelledby="components-title">
                    <div class="section-heading">
                        <h2 id="components-title">组件</h2>
                        <span class="heading-note">交互示例</span>
                    </div>

                    <section id="controls" class="example-section" aria-labelledby="controls-title">
                        <h3 id="controls-title" class="category-title">基础与表单</h3>
                        <div class="demo-grid">
                            <demo-card id="h-button" title="按钮" name="HButton">
                                <div class="demo-row">
                                    <h-button type="primary" @click="buttonClicks += 1">主要按钮</h-button>
                                    <h-button type="primary" plain @click="buttonClicks += 1">朴素</h-button>
                                    <h-button type="success" @click="buttonClicks += 1">成功</h-button>
                                    <h-button type="warning" @click="buttonClicks += 1">警告</h-button>
                                    <h-button type="danger" @click="buttonClicks += 1">危险</h-button>
                                    <h-button disabled>禁用</h-button>
                                </div>
                                <p class="demo-value" aria-live="polite">点击次数 {{ buttonClicks }}</p>
                            </demo-card>

                            <demo-card id="h-input" title="输入框" name="HInput">
                                <label class="input-demo">
                                    <span>昵称</span>
                                    <h-input v-model="nickname" :maxlength="16" placeholder="输入昵称" />
                                </label>
                            </demo-card>

                            <demo-card id="h-switch" title="开关" name="HSwitch">
                                <div class="demo-row">
                                    <h-switch v-model="enabled" aria-label="接收通知" />
                                    <span class="demo-value">{{ enabled ? '通知已开启' : '通知已关闭' }}</span>
                                    <h-switch disabled aria-label="不可用的开关" />
                                </div>
                            </demo-card>

                            <demo-card id="h-radio" title="单选与单选组" name="HRadio / HRadioGroup">
                                <h-radio-group v-model="radio" class="demo-row">
                                    <h-radio value="公开" label="公开" />
                                    <h-radio value="私密" label="私密" />
                                    <h-radio value="限定" label="限定" disabled />
                                </h-radio-group>
                                <p class="demo-value" aria-live="polite">当前选择 {{ radio }}</p>
                            </demo-card>

                            <demo-card id="h-stepper" title="数字步进" name="HStepper">
                                <h-stepper v-model="quantity" :min="1" :max="5" minus-label="减少数量" plus-label="增加数量" />
                                <p class="demo-value">可选数量 1–5</p>
                            </demo-card>

                            <demo-card id="h-tabs" title="切换栏" name="HTabs">
                                <h-tabs v-model="tab" :items="tabs" aria-label="消息筛选" />
                                <p class="demo-value" aria-live="polite">当前面板 {{ tabs.find(item => item.value === tab).label }}</p>
                            </demo-card>

                            <demo-card id="h-picker" title="滚轮选择" name="HPicker">
                                <h-picker v-model="picked" :columns="pickerColumns" :item-height="32" :visible-item-count="5">
                                    <template #divider><span class="picker-divider">:</span></template>
                                </h-picker>
                                <p class="demo-value" aria-live="polite">选中时间 {{ picked.join(':') }}</p>
                            </demo-card>

                            <demo-card id="h-calendar" title="月历" name="HCalendar">
                                <h-calendar v-model="date" />
                                <p class="demo-value" aria-live="polite">选中日期 {{ dateLabel }}</p>
                            </demo-card>
                        </div>
                    </section>

                    <section id="display" class="example-section" aria-labelledby="display-title">
                        <h3 id="display-title" class="category-title">数据展示</h3>
                        <div class="demo-grid">
                            <demo-card id="h-card" title="卡片" name="HCard">
                                <h-card class="sample-card" :flat-on-mobile="false">
                                    <strong>话题精选</strong>
                                    <p class="demo-value">卡片内容由默认插槽传入。</p>
                                </h-card>
                            </demo-card>

                            <demo-card id="h-tag" title="标签" name="HTag">
                                <div class="demo-row">
                                    <h-tag v-for="tag in tags" :key="tag" closable
                                                  :close-label="'移除 ' + tag"
                                                  @close="tags = tags.filter(item => item !== tag)">
                                        <span class="sample-tag">#{{ tag }}</span>
                                    </h-tag>
                                    <button v-if="tags.length < initialTags.length" class="text-button" type="button" @click="resetTags">恢复标签</button>
                                </div>
                            </demo-card>
                        </div>
                    </section>

                    <section id="overlays" class="example-section" aria-labelledby="overlays-title">
                        <h3 id="overlays-title" class="category-title">弹层与反馈</h3>
                        <div class="demo-grid">
                            <demo-card id="h-dialog" title="弹窗" name="HDialog">
                                <h-button type="primary" @click="dialogOpen = true">打开弹窗</h-button>
                                <h-dialog :visible.sync="dialogOpen" title="预览弹窗">
                                    <p>弹窗支持标题、内容和底部操作区。</p>
                                    <template #foot>
                                        <h-button type="primary" @click="dialogOpen = false">完成</h-button>
                                    </template>
                                </h-dialog>
                            </demo-card>

                            <demo-card id="h-drawer" title="抽屉" name="HDrawer">
                                <h-button type="primary" @click="drawerOpen = true">打开抽屉</h-button>
                                <h-drawer :visible.sync="drawerOpen" title="预览抽屉" size="45vh" resizable>
                                    <div class="drawer-content">
                                        <p>拖动标题区域调整高度。</p>
                                        <h-button type="primary" @click="drawerOpen = false">完成</h-button>
                                    </div>
                                </h-drawer>
                            </demo-card>

                            <demo-card id="h-popover" title="气泡弹窗" name="HPopover">
                                <h-popover trigger="click" placement="bottom-start" append-to-body>
                                    <template #reference>
                                        <h-button type="primary">展开气泡</h-button>
                                    </template>
                                    当前主题为 {{ currentTheme.label }}。
                                </h-popover>
                            </demo-card>

                            <demo-card id="h-modal" title="遮罩层" name="HModal">
                                <h-button ref="modalTrigger" type="primary" @click="openModal">预览遮罩层</h-button>
                                <h-modal v-if="modalOpen" class="modal-demo" @click.native.self="closeModal">
                                    <div class="modal-inner" role="dialog" aria-modal="true" aria-label="预览遮罩层" @keydown="handleModalKey">
                                        <p>遮罩内可以放置自定义内容。</p>
                                        <button ref="modalClose" class="action-button" type="button" @click="closeModal">关闭遮罩</button>
                                    </div>
                                </h-modal>
                            </demo-card>

                            <demo-card id="h-confirm" title="确认、提示与输入" name="Confirm / confirm / alert / prompt">
                                <div class="demo-row">
                                    <h-button type="primary" @click="showConfirm">确认框</h-button>
                                    <h-button @click="showAlert">提示框</h-button>
                                    <h-button @click="showPrompt">输入框</h-button>
                                </div>
                                <p class="demo-value" aria-live="polite">{{ confirmResult }}</p>
                            </demo-card>

                            <demo-card id="h-message" title="消息提示" name="Message">
                                <div class="demo-row">
                                    <h-button @click="showMessage('message', '这是一条普通消息')">普通</h-button>
                                    <h-button type="success" @click="showMessage('success', '操作成功')">成功</h-button>
                                    <h-button type="warning" @click="showMessage('warning', '请检查输入')">警告</h-button>
                                    <h-button type="danger" @click="showMessage('danger', '操作未完成')">错误</h-button>
                                </div>
                            </demo-card>
                        </div>
                    </section>

                    <section id="internal" class="example-section" aria-labelledby="internal-title">
                        <h3 id="internal-title" class="category-title">兼容入口与源码模板</h3>
                        <div class="demo-grid">
                            <demo-card id="h-alert" title="旧版提示接口" name="Alert">
                                <h-button @click="showLegacyAlert">触发旧版提示</h-button>
                                <p class="demo-value">旧版 <code>$alert({ type, message })</code> 由 Confirm 接管。</p>
                            </demo-card>

                            <demo-card id="internal-templates" title="开发模板" name="h-standard / h-test">
                                <ul class="reference-list">
                                    <li><a href="https://github.com/KazooTTT/hanser-ui/tree/master/components/h-standard">h-standard</a><span>组件编写模板</span></li>
                                    <li><a href="https://github.com/KazooTTT/hanser-ui/tree/master/components/h-test">h-test</a><span>空白测试组件</span></li>
                                </ul>
                            </demo-card>
                        </div>
                    </section>
                </section>

                <footer class="site-footer">
                    <span>Hanser UI</span>
                    <a href="https://github.com/KazooTTT/hanser-ui/blob/master/doc.md">组件文档 <span aria-hidden="true">↗</span></a>
                </footer>
            </main>
        </div>
    </div>
</template>

<script>
import {
    HButton, HCalendar, HCard, HDialog, HDrawer, HInput, HModal, HPicker, HPopover,
    HRadio, HRadioGroup, HStepper, HSwitch, HTabs, HTag, alert, confirm, prompt
} from '../../index.js';
import DemoCard from './DemoCard.vue';
import { palette, themes } from './themes.js';

const themePreference = 'hanser-ui-showcase-theme';
const initialTags = ['直播', '剪辑', '公告'];
const clockOptions = (items) => items.map((item) => ({ label: item, value: item }));

function readTheme() {
    try {
        const stored = window.localStorage.getItem(themePreference);
        if (themes.some(({ id }) => id === stored)) return stored;
    } catch {
        // The gallery also works when storage is disabled.
    }
    return themes[0].id;
}

export default {
    components: {
        DemoCard, HButton, HCalendar, HCard, HDialog, HDrawer, HInput, HModal, HPicker, HPopover,
        HRadio, HRadioGroup, HStepper, HSwitch, HTabs, HTag
    },
    data() {
        return {
            themes,
            palette,
            sections: [
                { id: 'controls', title: '基础与表单' },
                { id: 'display', title: '数据展示' },
                { id: 'overlays', title: '弹层与反馈' },
                { id: 'internal', title: '兼容入口与源码模板' }
            ],
            selectedTheme: readTheme(),
            wallpaperOpen: false,
            buttonClicks: 0,
            nickname: '',
            enabled: true,
            radio: '公开',
            quantity: 2,
            tab: 'all',
            tabs: [
                { value: 'all', label: '全部' },
                { value: 'unread', label: '未读', count: 3 },
                { value: 'archived', label: '已归档', disabled: true }
            ],
            picked: ['08', '30'],
            pickerColumns: [
                clockOptions(['06', '07', '08', '09', '10']),
                clockOptions(['00', '15', '30', '45'])
            ],
            date: new Date(),
            tags: [...initialTags],
            initialTags,
            dialogOpen: false,
            drawerOpen: false,
            modalOpen: false,
            confirmResult: '等待操作'
        };
    },
    computed: {
        currentTheme() {
            return this.themes.find(({ id }) => id === this.selectedTheme);
        },
        dateLabel() {
            return new Intl.DateTimeFormat('zh-CN', { dateStyle: 'long' }).format(this.date);
        }
    },
    watch: {
        selectedTheme: {
            immediate: true,
            handler(id) {
                document.documentElement.dataset.theme = id;
            }
        }
    },
    methods: {
        setTheme(id) {
            this.selectedTheme = id;
            try {
                window.localStorage.setItem(themePreference, id);
            } catch {
                // The selection still applies for the current page.
            }
        },
        resetTags() {
            this.tags = [...initialTags];
        },
        openModal() {
            this.modalOpen = true;
            this.$nextTick(() => this.$refs.modalClose.focus());
        },
        closeModal() {
            this.modalOpen = false;
            this.$nextTick(() => this.$refs.modalTrigger.$el.focus());
        },
        handleModalKey(event) {
            if (event.key === 'Escape') this.closeModal();
            if (event.key === 'Tab') event.preventDefault();
        },
        async showConfirm() {
            try {
                await confirm('是否保存当前设置？', '保存设置');
                this.confirmResult = '已确认保存';
            } catch {
                this.confirmResult = '已取消保存';
            }
        },
        async showAlert() {
            await alert('主题设置会保存在当前浏览器。', '提示');
            this.confirmResult = '已关闭提示';
        },
        async showPrompt() {
            try {
                const { value } = await prompt('为这个示例填写一个名称。', '示例名称', {
                    inputPlaceholder: '输入名称',
                    inputValidator: (text) => !!text.trim() || '请输入名称'
                });
                this.confirmResult = '输入内容：' + value;
            } catch {
                this.confirmResult = '已取消输入';
            }
        },
        showMessage(type, message) {
            this.$message({ type, message, duration: 2800, showClose: true });
        },
        showLegacyAlert() {
            return this.$alert({ type: 'message', message: '旧版对象参数也可以打开提示框。' });
        }
    }
};
</script>
