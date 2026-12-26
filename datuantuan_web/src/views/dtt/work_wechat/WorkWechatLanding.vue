<template>
    <div class="ww-landing">
        <!-- 顶部绿底 Hero 横幅：1:1 对齐原站 /work_wechat/index -->
        <section class="ww-hero">
            <div class="ww-hero-inner">
                <div class="ww-hero-left">
                    <h1 class="ww-hero-title">
                        大团团企业微信助手
                        <span class="ww-hero-highlight">重磅来袭</span>
                    </h1>
                    <p class="ww-hero-sub">100个限量免费使用名额！抢完为止！</p>
                    <button type="button" class="ww-hero-btn" @click="openActivateDialog">
                        点击立即免费使用
                    </button>
                </div>
                <div class="ww-hero-art" aria-hidden="true">
                    <div class="ww-gift-glow"></div>
                    <div class="ww-gift-stage">
                        <div class="ww-gift-box">
                            <div class="ww-gift-lid"></div>
                            <div class="ww-gift-ribbon-v"></div>
                            <div class="ww-gift-ribbon-h"></div>
                        </div>
                        <div class="ww-gift-ring"></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 模块一：在微信做生意为什么选择企业微信? -->
        <section class="ww-section ww-section-white">
            <h2 class="ww-section-title">在微信做生意为什么选择企业微信?</h2>
            <div class="ww-why-grid">
                <div class="ww-why-item">
                    <div class="ww-why-icon">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
                            <path d="M12 2L4 5.5V11.2C4 16.5 7.4 21.3 12 22.8C16.6 21.3 20 16.5 20 11.2V5.5L12 2Z" fill="var(--el-color-primary)" />
                            <path d="M9.5 12.2L11.2 13.9L15 10.1" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div class="ww-why-name">安全合规稳定</div>
                    <p class="ww-why-desc">企业微信账号更安全，养号成本低，被风控风险较低</p>
                </div>
                <div class="ww-why-item">
                    <div class="ww-why-icon">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
                            <circle cx="9.5" cy="8.5" r="3.5" fill="var(--el-color-primary)" />
                            <path d="M3.5 19C3.5 15.8 6.2 13.8 9.5 13.8C12.8 13.8 15.5 15.8 15.5 19" fill="var(--el-color-primary)" />
                            <path d="M18.5 8V14M15.5 11H21.5" stroke="var(--el-color-primary)" stroke-width="2.2" stroke-linecap="round" />
                        </svg>
                    </div>
                    <div class="ww-why-name">账号容量更大</div>
                    <p class="ww-why-desc">企业微信好友上限20000，个人微信好友上限仅5000</p>
                </div>
                <div class="ww-why-item">
                    <div class="ww-why-icon">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
                            <circle cx="9" cy="9" r="3.2" fill="var(--el-color-primary)" />
                            <circle cx="16" cy="10" r="2.6" fill="var(--el-color-primary)" opacity="0.85" />
                            <path d="M3.2 19C3.2 16 5.8 14 9 14C12.2 14 14.8 16 14.8 19" fill="var(--el-color-primary)" />
                            <path d="M14.2 19C14.4 16.8 16 15.4 18.2 15.4C19.8 15.4 21 16.4 21.4 19" fill="var(--el-color-primary)" opacity="0.85" />
                        </svg>
                    </div>
                    <div class="ww-why-name">智能社群管理</div>
                    <p class="ww-why-desc">批量群发，自动回复，轻松管理数千社群</p>
                </div>
            </div>
        </section>

        <!-- 模块二：大团团企微助手优势 -->
        <section class="ww-section ww-section-gray">
            <h2 class="ww-section-title">大团团企微助手优势</h2>

            <div class="ww-feature-row">
                <div class="ww-feature-text">
                    <h3>快捷查看群成员画像</h3>
                    <p>自动匹配群内微信客户对应的大团团身份，展示详细消费/帮卖数据，帮助团长精准识别高价值回头客与潜力帮卖团长。</p>
                </div>
                <div class="ww-feature-card">
                    <div class="ww-mock-header">
                        <div class="ww-mock-avatar">林</div>
                        <div>
                            <div class="ww-mock-name">林女士 · 核心回头客</div>
                            <div class="ww-mock-meta">注册时间：{{ mockRegisteredAt }}</div>
                        </div>
                        <span class="ww-mock-badge">已绑定大团团</span>
                    </div>
                    <div class="ww-mock-stats">
                        <div>
                            <div class="ww-mock-num">44</div>
                            <div class="ww-mock-label">跟团次数</div>
                        </div>
                        <div>
                            <div class="ww-mock-num">12</div>
                            <div class="ww-mock-label">消费品类</div>
                        </div>
                        <div>
                            <div class="ww-mock-num">6</div>
                            <div class="ww-mock-label">帮卖次数</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="ww-feature-row ww-feature-row-reverse">
                <div class="ww-feature-text">
                    <h3>话术库与员工活码高效获客</h3>
                    <p>沉淀开团通知、自提提醒、售后安抚等常用话术，在企业微信侧边栏一键发送；配合多员工活码自动分流打标签，轻松承接社群高峰流量。</p>
                </div>
                <div class="ww-feature-card">
                    <div class="ww-mock-pill-list">
                        <span class="ww-pill active">开团通知</span>
                        <span class="ww-pill">自提指引</span>
                        <span class="ww-pill">售后安抚</span>
                        <span class="ww-pill">帮卖招募</span>
                    </div>
                    <div class="ww-mock-reply">
                        「今日丹东红颜草莓 3 斤装 19:30 准时开团，团员专属价 ¥59.9，点击小程序卡片即可参团~」
                    </div>
                    <div class="ww-mock-footer-tip">侧边栏一键发送 · 支持文字/图片/小程序卡片</div>
                </div>
            </div>

            <div class="ww-feature-row">
                <div class="ww-feature-text">
                    <h3>多团长绑定与精细化权限管控</h3>
                    <p>支持绑定多个大团团团长账号，统一管理企业微信席位、侧边栏应用与团队成员操作权限，分工清晰、数据安全可控。</p>
                </div>
                <div class="ww-feature-card">
                    <div class="ww-mock-role-row">
                        <span>主理人 / 超级管理员</span>
                        <span class="ww-role-tag">全部 8 项权限</span>
                    </div>
                    <div class="ww-mock-role-row">
                        <span>社群运营专员</span>
                        <span class="ww-role-tag">客户画像 / 话术库 / 员工活码</span>
                    </div>
                    <div class="ww-mock-role-row">
                        <span>售后客服坐席</span>
                        <span class="ww-role-tag">客户画像 / 话术库</span>
                    </div>
                </div>
            </div>

            <div class="ww-bottom-cta">
                <el-button type="primary" color="var(--el-color-primary)" @click="openActivateDialog">
                    点击立即免费使用
                </el-button>
                <el-button plain @click="guideVisible = true">去查看</el-button>
            </div>
        </section>

        <!-- 开通企微助手弹窗 -->
        <el-dialog
            v-model="activateVisible"
            title="免费开通大团团企业微信助手"
            width="520px"
            destroy-on-close
        >
            <el-alert
                type="success"
                :closable="false"
                show-icon
                style="margin-bottom: 16px"
                title="限时免费名额可用，开通后立即解锁企微助手全部 8 项菜单功能"
            />
            <el-form :model="form" label-width="110px">
                <el-form-item label="企业名称" required>
                    <el-input v-model="form.corpName" placeholder="请输入企业名称或主理人团队名称" />
                </el-form-item>
                <el-form-item label="企业 CorpID" required>
                    <el-input v-model="form.corpId" placeholder="请输入企业微信 CorpID，如 ww8a3f9c2b10e4" />
                </el-form-item>
                <el-form-item label="管理员手机号" required>
                    <el-input v-model="form.adminPhone" placeholder="请输入管理员手机号" />
                </el-form-item>
                <el-form-item label="团队员工规模">
                    <el-select v-model="form.staffScale" style="width: 100%" placeholder="请选择员工规模">
                        <el-option label="10人以内" value="10人以内" />
                        <el-option label="10-50人" value="10-50人" />
                        <el-option label="50-200人" value="50-200人" />
                        <el-option label="200人以上" value="200人以上" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="activateVisible = false">取消</el-button>
                <el-button type="primary" color="var(--el-color-primary)" @click="submitActivate">
                    立即免费开通
                </el-button>
            </template>
        </el-dialog>

        <!-- 底部「去查看」帮助抽屉 -->
        <el-drawer v-model="guideVisible" title="企微助手接入说明" size="460px">
            <div class="ww-guide-body">
                <h4>1. 开通前准备</h4>
                <p>请先注册企业微信管理员账号，并在企业微信管理后台「我的企业」中复制企业 CorpID。</p>
                <h4>2. 开通后可用功能（全套 8 项菜单）</h4>
                <ul>
                    <li><strong>企微助手概览</strong>：实时查看已绑定员工、客户数、活跃社群与话术使用数据。</li>
                    <li><strong>客户画像</strong>：自动匹配大团团消费与帮卖记录，支持多维标签管理。</li>
                    <li><strong>话术库</strong>：按场景沉淀常用话术，侧边栏一键快捷回复。</li>
                    <li><strong>员工活码</strong>：多员工分流加粉、自动打标与入群欢迎语。</li>
                    <li><strong>账号管理</strong>：统一管理企微员工席位与授权状态。</li>
                    <li><strong>绑定团长</strong>：关联大团团主理人与帮卖团长账号。</li>
                    <li><strong>应用管理</strong>：配置企微侧边栏与消息通知应用。</li>
                    <li><strong>操作权限</strong>：按岗位角色精细化分配菜单与操作权限。</li>
                </ul>
                <div style="margin-top: 20px">
                    <el-button type="primary" color="var(--el-color-primary)" @click="guideVisible = false; openActivateDialog()">
                        立即免费开通
                    </el-button>
                </div>
            </div>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { activateWorkWechat } from './workWechatStore'
import { formatChinaDateTimeMinute } from '@/utils/dttFormat'

const mockRegisteredAt = formatChinaDateTimeMinute(new Date(Date.now() - 180 * 24 * 60 * 60 * 1000))

defineProps<{
    moduleName?: string
}>()

const activateVisible = ref(false)
const guideVisible = ref(false)

const form = reactive({
    corpName: '鲜果优选社群团购',
    corpId: 'ww8a3f9c2b10e48d72',
    adminPhone: '13800138000',
    staffScale: '10-50人'
})

function openActivateDialog() {
    activateVisible.value = true
}

function submitActivate() {
    if (!form.corpName.trim()) {
        ElMessage.warning('请输入企业名称')
        return
    }
    if (!form.corpId.trim()) {
        ElMessage.warning('请输入企业微信 CorpID')
        return
    }
    if (!/^1\d{10}$/.test(form.adminPhone.trim())) {
        ElMessage.warning('请输入正确的 11 位管理员手机号')
        return
    }
    activateWorkWechat({
        corpName: form.corpName,
        corpId: form.corpId,
        adminPhone: form.adminPhone,
        staffScale: form.staffScale
    })
    activateVisible.value = false
    ElMessage.success('企微助手已开通，已为您解锁全部 8 项管理模块')
}
</script>

<style scoped>
.ww-landing {
    max-width: 1120px;
    margin: 0 auto;
    background: #fff;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}
.ww-hero {
    background: linear-gradient(100deg, #00b86b 0%, #00a859 55%, #009c51 100%);
    padding: 36px 56px;
    color: #fff;
}
.ww-hero-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
}
.ww-hero-title {
    margin: 0 0 10px;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: 0.5px;
    line-height: 1.3;
}
.ww-hero-highlight {
    color: #ffe44d;
    margin-left: 8px;
}
.ww-hero-sub {
    margin: 0 0 22px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.92);
}
.ww-hero-btn {
    border: none;
    background: #ffe44d;
    color: #1f2937;
    font-size: 15px;
    font-weight: 600;
    padding: 11px 28px;
    border-radius: 4px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
    transition: transform 0.15s ease, background 0.15s ease;
}
.ww-hero-btn:hover {
    background: #ffea6e;
    transform: translateY(-1px);
}
.ww-hero-art {
    position: relative;
    width: 240px;
    height: 136px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}
.ww-gift-glow {
    position: absolute;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 232, 117, 0.38) 0%, rgba(0, 184, 107, 0) 70%);
}
.ww-gift-stage {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.ww-gift-box {
    position: relative;
    width: 72px;
    height: 62px;
    background: linear-gradient(145deg, #ffd45c 0%, #f59e0b 100%);
    border-radius: 6px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
    z-index: 2;
}
.ww-gift-lid {
    position: absolute;
    top: -10px;
    left: -5px;
    width: 82px;
    height: 16px;
    background: linear-gradient(145deg, #ffe58f 0%, #fbbf24 100%);
    border-radius: 4px;
}
.ww-gift-ribbon-v {
    position: absolute;
    top: -10px;
    left: 30px;
    width: 12px;
    height: 72px;
    background: #fff3c4;
}
.ww-gift-ribbon-h {
    position: absolute;
    top: 24px;
    left: 0;
    width: 72px;
    height: 10px;
    background: #fff3c4;
}
.ww-gift-ring {
    margin-top: -8px;
    width: 156px;
    height: 28px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center, rgba(167, 243, 208, 0.9) 0%, rgba(16, 185, 129, 0.4) 65%, transparent 100%);
    border: 2px solid rgba(209, 250, 229, 0.8);
}

.ww-section {
    padding: 44px 56px;
}
.ww-section-white {
    background: #fff;
}
.ww-section-gray {
    background: #f7f8fa;
}
.ww-section-title {
    margin: 0 0 36px;
    text-align: center;
    font-size: 22px;
    font-weight: 600;
    color: #1f2937;
}
.ww-why-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
}
.ww-why-item {
    text-align: center;
    padding: 8px 16px;
}
.ww-why-icon {
    width: 52px;
    height: 52px;
    margin: 0 auto 14px;
    border-radius: 50%;
    background: #ecfdf5;
    display: flex;
    align-items: center;
    justify-content: center;
}
.ww-why-name {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 8px;
}
.ww-why-desc {
    margin: 0;
    font-size: 13px;
    line-height: 1.7;
    color: #6b7280;
}

.ww-feature-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    margin-bottom: 36px;
}
.ww-feature-row-reverse {
    flex-direction: row-reverse;
}
.ww-feature-text {
    flex: 1;
}
.ww-feature-text h3 {
    margin: 0 0 12px;
    font-size: 18px;
    font-weight: 600;
    color: #1f2937;
}
.ww-feature-text p {
    margin: 0;
    font-size: 14px;
    line-height: 1.8;
    color: #6b7280;
}
.ww-feature-card {
    flex: 1;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
}
.ww-mock-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}
.ww-mock-avatar {
    width: 40px;
    height: 40px;
    border-radius: 6px;
    background: var(--el-color-primary);
    color: #fff;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
}
.ww-mock-name {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
}
.ww-mock-meta {
    font-size: 12px;
    color: #9ca3af;
}
.ww-mock-badge {
    margin-left: auto;
    font-size: 12px;
    color: var(--el-color-primary);
    background: #ecfdf5;
    padding: 2px 8px;
    border-radius: 10px;
}
.ww-mock-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    text-align: center;
    padding-top: 12px;
    border-top: 1px solid #f3f4f6;
}
.ww-mock-num {
    font-size: 20px;
    font-weight: 700;
    color: #111827;
}
.ww-mock-label {
    font-size: 12px;
    color: #6b7280;
    margin-top: 2px;
}
.ww-mock-pill-list {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
    flex-wrap: wrap;
}
.ww-pill {
    font-size: 12px;
    padding: 3px 10px;
    border-radius: 12px;
    background: #f3f4f6;
    color: #4b5563;
}
.ww-pill.active {
    background: #ecfdf5;
    color: var(--el-color-primary);
    font-weight: 600;
}
.ww-mock-reply {
    font-size: 13px;
    line-height: 1.7;
    color: #374151;
    background: #f9fafb;
    padding: 12px;
    border-radius: 6px;
    border-left: 3px solid var(--el-color-primary);
}
.ww-mock-footer-tip {
    margin-top: 10px;
    font-size: 12px;
    color: #9ca3af;
}
.ww-mock-role-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #f3f4f6;
    font-size: 13px;
    color: #374151;
}
.ww-mock-role-row:last-child {
    border-bottom: none;
}
.ww-role-tag {
    font-size: 12px;
    color: #059669;
    background: #ecfdf5;
    padding: 2px 8px;
    border-radius: 4px;
}

.ww-bottom-cta {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 12px;
}
.ww-guide-body h4 {
    margin: 16px 0 8px;
    font-size: 15px;
    color: #111827;
}
.ww-guide-body p,
.ww-guide-body li {
    font-size: 13px;
    line-height: 1.8;
    color: #4b5563;
}
.ww-guide-body ul {
    padding-left: 18px;
}
</style>
