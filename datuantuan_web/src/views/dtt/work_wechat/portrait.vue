<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="客户画像" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">客户画像</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <div class="ww-toolbar">
                <el-input v-model="keyword" placeholder="搜索微信昵称 / 大团团昵称 / 手机号" clearable style="width: 260px" />
                <el-select v-model="selectedTag" placeholder="全部客户标签" clearable style="width: 180px">
                    <el-option label="全部客户标签" value="" />
                    <el-option label="高复购回头客" value="高复购回头客" />
                    <el-option label="生鲜偏好" value="生鲜偏好" />
                    <el-option label="潜力帮卖团长" value="潜力帮卖团长" />
                    <el-option label="大额团员" value="大额团员" />
                </el-select>
                <el-button type="primary" color="#07c160" @click="ElMessage.success('已同步最新企微客户画像')">同步客户数据</el-button>
            </div>

            <el-table :data="filteredRows" border stripe style="margin-top: 16px">
                <el-table-column prop="wxName" label="企微客户昵称" min-width="140" />
                <el-table-column prop="kttName" label="匹配大团团身份" min-width="150" />
                <el-table-column prop="totalSpend" label="累计消费(元)" width="120" />
                <el-table-column prop="groupCount" label="跟团次数" width="100" />
                <el-table-column prop="helpSellCount" label="帮卖次数" width="100" />
                <el-table-column label="客户标签" min-width="180">
                    <template #default="{ row }">
                        <el-tag v-for="t in row.tags" :key="t" size="small" style="margin-right: 6px">{{ t }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="owner" label="跟进员工" width="110" />
                <el-table-column label="操作" width="150" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openDetail(row)">查看画像</el-button>
                        <el-button link type="success" @click="openTagEdit(row)">打标签</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-drawer v-model="detailVisible" title="客户画像详情" size="420px">
            <div v-if="currentRow" class="detail-box">
                <p><strong>企微昵称：</strong>{{ currentRow.wxName }}</p>
                <p><strong>大团团身份：</strong>{{ currentRow.kttName }}</p>
                <p><strong>跟进员工：</strong>{{ currentRow.owner }}</p>
                <p><strong>累计消费：</strong>¥{{ currentRow.totalSpend }}</p>
                <p><strong>跟团次数：</strong>{{ currentRow.groupCount }} 次</p>
                <p><strong>帮卖次数：</strong>{{ currentRow.helpSellCount }} 次</p>
                <p><strong>最近跟团：</strong>{{ currentRow.lastOrderAt }}</p>
            </div>
        </el-drawer>

        <el-dialog v-model="tagDialogVisible" title="编辑客户标签" width="420px">
            <el-checkbox-group v-model="editingTags">
                <el-checkbox label="高复购回头客" />
                <el-checkbox label="生鲜偏好" />
                <el-checkbox label="潜力帮卖团长" />
                <el-checkbox label="大额团员" />
            </el-checkbox-group>
            <template #footer>
                <el-button @click="tagDialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="saveTags">保存标签</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'
import { formatChinaDateTimeMinute } from '@/utils/dttFormat'

function daysAgoMinute(days: number) {
    return formatChinaDateTimeMinute(new Date(Date.now() - days * 24 * 60 * 60 * 1000))
}

interface PortraitRow {
    id: string
    wxName: string
    kttName: string
    totalSpend: string
    groupCount: number
    helpSellCount: number
    tags: string[]
    owner: string
    lastOrderAt: string
}

const KEY = 'dtt_work_wechat_portrait_v1'
const rows = ref<PortraitRow[]>(loadMockData<PortraitRow[]>(KEY, [
    { id: 'p1', wxName: '林晓梅-碧桂园3期', kttName: '林女士（VIP3）', totalSpend: '4,860.50', groupCount: 44, helpSellCount: 6, tags: ['高复购回头客', '生鲜偏好'], owner: '陈运营', lastOrderAt: daysAgoMinute(4) },
    { id: 'p2', wxName: '周太太爱买菜', kttName: '周敏', totalSpend: '3,128.00', groupCount: 29, helpSellCount: 12, tags: ['潜力帮卖团长', '大额团员'], owner: '王客服', lastOrderAt: daysAgoMinute(3) },
    { id: 'p3', wxName: '阿杰生鲜采购', kttName: '张杰', totalSpend: '6,490.00', groupCount: 52, helpSellCount: 0, tags: ['大额团员', '生鲜偏好'], owner: '陈运营', lastOrderAt: daysAgoMinute(5) }
]))

const keyword = ref('')
const selectedTag = ref('')
const detailVisible = ref(false)
const tagDialogVisible = ref(false)
const currentRow = ref<PortraitRow | null>(null)
const editingTags = ref<string[]>([])

const filteredRows = computed(() =>
    rows.value.filter(r => {
        const kw = keyword.value.trim()
        const okKw = !kw || r.wxName.includes(kw) || r.kttName.includes(kw)
        const okTag = !selectedTag.value || r.tags.includes(selectedTag.value)
        return okKw && okTag
    })
)

function openDetail(row: PortraitRow) {
    currentRow.value = row
    detailVisible.value = true
}

function openTagEdit(row: PortraitRow) {
    currentRow.value = row
    editingTags.value = [...row.tags]
    tagDialogVisible.value = true
}

function saveTags() {
    if (!currentRow.value) return
    currentRow.value.tags = [...editingTags.value]
    saveMockData(KEY, rows.value)
    tagDialogVisible.value = false
    ElMessage.success('客户标签已更新')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.ww-toolbar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
.detail-box p { line-height: 2; font-size: 14px; color: #374151; margin: 4px 0; }
</style>
