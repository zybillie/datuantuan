<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="话术库" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">话术库</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <div class="ww-toolbar">
                <el-radio-group v-model="activeGroup">
                    <el-radio-button label="全部" />
                    <el-radio-button label="开团通知" />
                    <el-radio-button label="自提指引" />
                    <el-radio-button label="售后安抚" />
                    <el-radio-button label="帮卖招募" />
                </el-radio-group>
                <el-button type="primary" color="#07c160" style="margin-left: auto" @click="openAdd">新增话术</el-button>
            </div>

            <el-table :data="filteredList" border stripe style="margin-top: 16px">
                <el-table-column prop="group" label="话术分组" width="120" />
                <el-table-column prop="title" label="话术标题" width="180" />
                <el-table-column prop="content" label="话术内容" min-width="320" show-overflow-tooltip />
                <el-table-column prop="useCount" label="使用次数" width="100" />
                <el-table-column label="操作" width="160" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="copyText(row)">复制</el-button>
                        <el-button link type="danger" @click="removeRow(row.id)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="新增快捷话术" width="500px">
            <el-form :model="form" label-width="90px">
                <el-form-item label="话术分组" required>
                    <el-select v-model="form.group" style="width: 100%">
                        <el-option label="开团通知" value="开团通知" />
                        <el-option label="自提指引" value="自提指引" />
                        <el-option label="售后安抚" value="售后安抚" />
                        <el-option label="帮卖招募" value="帮卖招募" />
                    </el-select>
                </el-form-item>
                <el-form-item label="话术标题" required>
                    <el-input v-model="form.title" placeholder="请输入话术标题" />
                </el-form-item>
                <el-form-item label="话术内容" required>
                    <el-input v-model="form.content" type="textarea" :rows="4" placeholder="请输入可在企微侧边栏一键发送的话术内容" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="saveReply">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'

interface ReplyItem {
    id: string
    group: string
    title: string
    content: string
    useCount: number
}

const list = ref<ReplyItem[]>([])

const activeGroup = ref('全部')
const dialogVisible = ref(false)
const form = reactive({ group: '开团通知', title: '', content: '' })

const filteredList = computed(() =>
    activeGroup.value === '全部' ? list.value : list.value.filter(i => i.group === activeGroup.value)
)

function openAdd() {
    form.group = '开团通知'
    form.title = ''
    form.content = ''
    dialogVisible.value = true
}

function saveReply() {
    if (!form.title.trim() || !form.content.trim()) {
        ElMessage.warning('请完整填写标题和话术内容')
        return
    }
    ElMessage.error('企微话术保存接口尚未接通，未保存')
}

function copyText(row: ReplyItem) {
    ElMessage.error(`企微话术复制接口尚未接通，未复制「${row.title}」`)
}

function removeRow(_id: string) {
    ElMessage.error('企微话术删除接口尚未接通，未删除')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.ww-toolbar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
</style>
