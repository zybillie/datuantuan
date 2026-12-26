<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="账号管理" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">企微账号管理</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }} · 已用席位 {{ usedSeats }} / {{ workWechatState.seatsTotal }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <div class="ww-toolbar">
                <el-input v-model="keyword" placeholder="搜索员工姓名 / 部门" clearable style="width: 240px" />
                <el-button type="primary" color="#07c160" @click="dialogVisible = true">添加员工席位</el-button>
            </div>

            <el-table :data="filtered" border stripe style="margin-top: 16px">
                <el-table-column prop="name" label="员工姓名" width="140" />
                <el-table-column prop="dept" label="所属部门" width="150" />
                <el-table-column prop="account" label="企微账号" min-width="160" />
                <el-table-column prop="customerCount" label="绑定客户数" width="120" />
                <el-table-column label="席位状态" width="120">
                    <template #default="{ row }">
                        <el-tag :type="row.active ? 'success' : 'info'" size="small">{{ row.active ? '已分配席位' : '未分配' }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="toggleSeat(row)">{{ row.active ? '回收席位' : '分配席位' }}</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="添加员工席位" width="460px">
            <el-form :model="form" label-width="90px">
                <el-form-item label="员工姓名" required>
                    <el-input v-model="form.name" placeholder="请输入员工姓名" />
                </el-form-item>
                <el-form-item label="所属部门">
                    <el-input v-model="form.dept" placeholder="如 社群运营部" />
                </el-form-item>
                <el-form-item label="企微账号" required>
                    <el-input v-model="form.account" placeholder="请输入企微成员 UserID" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="addSeat">确认分配</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'

interface StaffSeat {
    id: string
    name: string
    dept: string
    account: string
    customerCount: number
    active: boolean
}

const rows = ref<StaffSeat[]>([])

const keyword = ref('')
const dialogVisible = ref(false)
const form = reactive({ name: '', dept: '社群运营部', account: '' })

const usedSeats = computed(() => rows.value.filter(r => r.active).length)
const filtered = computed(() =>
    rows.value.filter(r => !keyword.value.trim() || r.name.includes(keyword.value.trim()) || r.dept.includes(keyword.value.trim()))
)

function toggleSeat(_row: StaffSeat) {
    ElMessage.error('企微席位分配接口尚未接通，未保存')
}

function addSeat() {
    if (!form.name.trim() || !form.account.trim()) {
        ElMessage.warning('请填写员工姓名与企微账号')
        return
    }
    ElMessage.error('企微员工席位保存接口尚未接通，未保存')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.ww-toolbar { display: flex; gap: 12px; align-items: center; }
</style>
