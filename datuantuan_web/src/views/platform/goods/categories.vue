<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">商品分类</h1>
                <p class="platform-page-desc">维护平台商品分类，并配置小程序端左右滑动 / 上下滑动展示样式。</p>
            </div>
            <el-button type="primary" @click="openEdit()">新增分类</el-button>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无分类" @retry="load">
                <el-table :data="list" border>
                    <el-table-column prop="id" label="分类 ID" width="100" />
                    <el-table-column prop="name" label="分类名称" />
                    <el-table-column prop="parentId" label="上级分类" width="120" />
                    <el-table-column label="展示样式" width="140">
                        <template #default="{ row }">{{ row.displayStyle === 'horizontal' ? '左右滑动' : '上下滑动' }}</template>
                    </el-table-column>
                    <el-table-column prop="goodsCount" label="商品数" width="90" />
                    <el-table-column prop="sortOrder" label="排序" width="80" />
                    <el-table-column label="操作" width="120">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>
        <el-dialog v-model="visible" :title="form.id ? '编辑分类' : '新增分类'" width="420px">
            <el-form label-width="100px">
                <el-form-item label="分类名称"><el-input v-model="form.name" /></el-form-item>
                <el-form-item label="展示样式">
                    <el-select v-model="form.displayStyle" style="width: 100%">
                        <el-option label="上下滑动" value="vertical" />
                        <el-option label="左右滑动" value="horizontal" />
                    </el-select>
                </el-form-item>
                <el-form-item label="排序"><el-input-number v-model="form.sortOrder" :min="0" /></el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="visible = false">取消</el-button>
                <el-button type="primary" @click="submit">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { fetchPlatformCategories, savePlatformCategory } from '@/api/platform'
import type { PlatformCategory } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<PlatformCategory[]>([])
const visible = ref(false)
const form = reactive({ id: '', name: '', displayStyle: 'vertical', sortOrder: 0 })

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformCategories()
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '商品分类接口未连通')
    } finally {
        loading.value = false
    }
}

function openEdit(row?: PlatformCategory) {
    form.id = row?.id || ''
    form.name = row?.name || ''
    form.displayStyle = row?.displayStyle || 'vertical'
    form.sortOrder = row?.sortOrder || 0
    visible.value = true
}

async function submit() {
    try {
        await savePlatformCategory({
            name: form.name,
            display_style: form.displayStyle,
            sort_order: form.sortOrder,
        }, form.id || undefined)
        ElMessage.success('分类已保存')
        visible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存分类失败'))
    }
}

onMounted(() => {
    void load()
})
</script>
