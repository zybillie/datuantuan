<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-head">
                <span class="section-title">直播记录</span>
                <div class="head-actions">
                    <el-button class="outline-btn" @click="permissionVisible = true">操作教程</el-button>
                    <el-button class="outline-btn" @click="permissionVisible = true">obs直播工具下载</el-button>
                </div>
            </div>

            <el-table :data="liveRows" border empty-text="暂无数据">
                <el-table-column prop="content" label="直播内容" min-width="360" />
                <el-table-column prop="stats" label="直播数据" min-width="220" />
                <el-table-column label="操作" width="140" />
            </el-table>
        </div>

        <el-dialog
            v-model="permissionVisible"
            width="360px"
            :show-close="true"
            class="live-perm-dialog"
            align-center
        >
            <div class="perm-body">
                <div class="perm-title">暂无直播权限</div>
                <div class="perm-sub">请进入官方群进行沟通</div>
                <div class="qr-box">
                    <div class="qr-placeholder">官方群二维码</div>
                </div>
                <div class="qr-hint">微信扫码进入官方群</div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const liveRows = ref<Array<{ content: string; stats: string }>>([])
const permissionVisible = ref(false)
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 18px 20px; }
.page-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.section-title { font-size: 15px; font-weight: 600; color: #303133; }
.head-actions { display: flex; gap: 10px; }
.outline-btn {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
    background: #fff;
}
.outline-btn:hover {
    background: var(--el-color-primary-light-9);
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
}
.perm-body { text-align: center; padding: 8px 12px 16px; }
.perm-title { font-size: 20px; font-weight: 600; color: #111827; margin-bottom: 6px; }
.perm-sub { font-size: 16px; color: #303133; margin-bottom: 24px; }
.qr-box {
    width: 176px;
    height: 176px;
    margin: 0 auto 14px;
    border: 1px solid #ebeef5;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fafafa;
}
.qr-placeholder { font-size: 13px; color: #909399; }
.qr-hint { font-size: 13px; color: #909399; }
</style>
