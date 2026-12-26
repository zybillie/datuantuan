<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="员工活码" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">员工活码</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <div class="ww-toolbar">
                <el-input v-model="keyword" placeholder="搜索活码名称 / 渠道来源" clearable style="width: 240px" />
                <el-button type="primary" color="#07c160" @click="openCreate">新建员工活码</el-button>
            </div>

            <el-table :data="filtered" border stripe style="margin-top: 16px">
                <el-table-column prop="name" label="活码名称" min-width="160" />
                <el-table-column prop="channel" label="投放渠道" width="130" />
                <el-table-column prop="staffs" label="接待员工" min-width="160" />
                <el-table-column prop="autoTag" label="自动打标签" width="130" />
                <el-table-column prop="scanCount" label="累计添加好友" width="120" />
                <el-table-column label="状态" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.enabled ? 'success' : 'info'" size="small">{{ row.enabled ? '启用中' : '已停用' }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="150" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="toggleStatus(row)">{{ row.enabled ? '停用' : '启用' }}</el-button>
                        <el-button link type="success" @click="ElMessage.error(`企微活码链接接口尚未接通，未复制「${row.name}」`)">复制链接</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="新建员工活码" width="480px">
            <el-form :model="form" label-width="100px">
                <el-form-item label="活码名称" required>
                    <el-input v-model="form.name" placeholder="请输入活码名称，如 东区包裹售后卡" />
                </el-form-item>
                <el-form-item label="投放渠道">
                    <el-input v-model="form.channel" placeholder="如 包裹好评卡 / 小程序首页" />
                </el-form-item>
                <el-form-item label="接待员工" required>
                    <el-input v-model="form.staffs" placeholder="如 陈运营、王客服" />
                </el-form-item>
                <el-form-item label="自动打标签">
                    <el-input v-model="form.autoTag" placeholder="如 新客福利群" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="submitCreate">创建活码</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'

interface LiveCodeRow {
    id: string
    name: string
    channel: string
    staffs: string
    autoTag: string
    scanCount: number
    enabled: boolean
}

const rows = ref<LiveCodeRow[]>([])

const keyword = ref('')
const dialogVisible = ref(false)
const form = reactive({ name: '', channel: '小程序首页', staffs: '', autoTag: '' })

const filtered = computed(() =>
    rows.value.filter(r => !keyword.value.trim() || r.name.includes(keyword.value.trim()) || r.channel.includes(keyword.value.trim()))
)

function openCreate() {
    form.name = ''
    form.channel = '小程序首页'
    form.staffs = ''
    form.autoTag = ''
    dialogVisible.value = true
}

function submitCreate() {
    if (!form.name.trim() || !form.staffs.trim()) {
        ElMessage.warning('请填写活码名称与接待员工')
        return
    }
    ElMessage.error('企微活码创建接口尚未接通，未保存')
}

function toggleStatus(_row: LiveCodeRow) {
    ElMessage.error('企微活码状态保存接口尚未接通，未保存')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.ww-toolbar { display: flex; gap: 12px; align-items: center; }
</style>
