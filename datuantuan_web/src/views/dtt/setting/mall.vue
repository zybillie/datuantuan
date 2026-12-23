<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">店铺设置</h3>
            <div class="mall-tip">建议把长期售卖的商品加入店铺页，方便团员浏览下单</div>

            <el-form :model="form" label-width="150px" style="max-width: 680px; margin-top: 18px">
                <el-form-item label="开启我的店铺">
                    <el-switch v-model="form.enabled" />
                </el-form-item>

                <el-form-item label="团长主页展示入口">
                    <el-checkbox v-model="form.showInProfileBottom">团长主页-个人信息底部</el-checkbox>
                </el-form-item>

                <el-form-item label="店铺名称">
                    <el-input v-model="form.mallName" maxlength="24" show-word-limit placeholder="请输入店铺名称" style="width: 340px" />
                </el-form-item>

                <el-form-item label="店铺公告">
                    <el-input v-model="form.notice" type="textarea" :rows="3" maxlength="120" show-word-limit style="width: 420px" />
                </el-form-item>

                <el-form-item label="商品默认排序">
                    <el-radio-group v-model="form.sortMode">
                        <el-radio label="manual">按手动排序</el-radio>
                        <el-radio label="sales">按销量优先</el-radio>
                        <el-radio label="newest">按最新上架</el-radio>
                    </el-radio-group>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="save">保存设置</el-button>
                    <el-button @click="cancel">取消</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const STORAGE_KEY = 'setting_mall'
const defaultData = {
    enabled: true,
    showInProfileBottom: true,
    mallName: '鲜果邻里严选常售店',
    notice: '本店为常年热销复购好物专区，支持自提点自提与次日达配送。',
    sortMode: 'manual'
}

const form = reactive(loadMockData(STORAGE_KEY, defaultData))

async function save() {
    await dttRequest({ url: '/setting/mall/save', method: 'post', data: { ...form } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(form)))
        return true
    })
    ElMessage.success('店铺设置已保存')
}

function cancel() {
    Object.assign(form, loadMockData(STORAGE_KEY, defaultData))
    ElMessage.info('已取消修改')
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 600;
}
.mall-tip {
    font-size: 13px;
    color: #606266;
    background: #fff7f6;
    border: 1px solid #fadbd8;
    border-radius: 6px;
    padding: 10px 14px;
}
</style>