<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="绑定团长" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">绑定团长</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <div class="ww-toolbar">
                <el-button type="primary" color="#07c160" @click="dialogVisible = true">绑定大团团团长</el-button>
            </div>

            <el-table :data="rows" border stripe style="margin-top: 16px">
                <el-table-column prop="leaderName" label="团长昵称" min-width="160" />
                <el-table-column prop="leaderId" label="团长 ID" width="140" />
                <el-table-column prop="role" label="身份类型" width="120" />
                <el-table-column prop="bindAt" label="绑定时间" width="170" />
                <el-table-column label="状态" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.status === '已绑定' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="150" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="ElMessage.success(`已同步团长「${row.leaderName}」团员数据`)">同步数据</el-button>
                        <el-button link type="danger" @click="unbind(row.id)">解绑</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="绑定大团团团长账号" width="460px">
            <el-form :model="form" label-width="95px">
                <el-form-item label="团长昵称" required>
                    <el-input v-model="form.leaderName" placeholder="请输入大团团团长昵称" />
                </el-form-item>
                <el-form-item label="团长 ID" required>
                    <el-input v-model="form.leaderId" placeholder="如 KTT-809321" />
                </el-form-item>
                <el-form-item label="身份类型">
                    <el-select v-model="form.role" style="width: 100%">
                        <el-option label="供货团长" value="供货团长" />
                        <el-option label="帮卖团长" value="帮卖团长" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="submitBind">确认绑定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'
import { formatChinaDateTimeMinute } from '@/utils/dttFormat'

function daysAgoMinute(days: number) {
    return formatChinaDateTimeMinute(new Date(Date.now() - days * 24 * 60 * 60 * 1000))
}

interface BindLeader {
    id: string
    leaderName: string
    leaderId: string
    role: string
    bindAt: string
    status: string
}

const KEY = 'dtt_work_wechat_bind_ktt_v1'
const rows = ref<BindLeader[]>(loadMockData<BindLeader[]>(KEY, [
    { id: 'b1', leaderName: '鲜果邻里严选总店', leaderId: 'KTT-100081', role: '供货团长', bindAt: daysAgoMinute(16), status: '已绑定' },
    { id: 'b2', leaderName: '城东宝妈优选团', leaderId: 'KTT-204512', role: '帮卖团长', bindAt: daysAgoMinute(8), status: '已绑定' }
]))

const dialogVisible = ref(false)
const form = reactive({ leaderName: '', leaderId: '', role: '帮卖团长' })

function submitBind() {
    if (!form.leaderName.trim() || !form.leaderId.trim()) {
        ElMessage.warning('请填写团长昵称与团长 ID')
        return
    }
    rows.value.unshift({
        id: `b_${Date.now()}`,
        leaderName: form.leaderName.trim(),
        leaderId: form.leaderId.trim(),
        role: form.role,
        bindAt: formatChinaDateTimeMinute(),
        status: '已绑定'
    })
    saveMockData(KEY, rows.value)
    dialogVisible.value = false
    form.leaderName = ''
    form.leaderId = ''
    ElMessage.success('团长账号绑定成功')
}

function unbind(id: string) {
    rows.value = rows.value.filter(r => r.id !== id)
    saveMockData(KEY, rows.value)
    ElMessage.success('已解除团长绑定')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.ww-toolbar { display: flex; gap: 12px; align-items: center; }
</style>
