<template>
    <div class="dtt-edit-page">
        <div class="edit-layout">
            <div class="edit-main">
                <div class="section-card">
                    <div class="section-title">基础信息</div>
                    <el-form :model="form" label-width="96px">
                        <el-form-item label="商品名称" required>
                            <el-input v-model="form.name" placeholder="请输入100字以内的商品名称" maxlength="100" />
                        </el-form-item>
                        <el-form-item label="商品分类" required>
                            <el-select v-model="form.category" placeholder="请选择商品分类" style="width: 260px">
                                <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="轮播图" required>
                            <div>
                                <div class="upload-tile" @click="ElMessage.info('请选择本地商品主图上传')">
                                    <el-icon :size="24" color="#909399"><Camera /></el-icon>
                                    <div class="upload-text">添加图片</div>
                                    <div class="upload-count">({{ form.images.length }}/9)</div>
                                </div>
                                <div class="field-tip">建议尺寸：750x750像素。第一张为主轮播图，其他为辅轮播图，最多可添加9张</div>
                            </div>
                        </el-form-item>
                        <el-form-item label="服务">
                            <div class="service-list">
                                <el-checkbox v-for="s in serviceOptions" :key="s" v-model="form.services" :label="s" border />
                            </div>
                        </el-form-item>
                        <el-form-item label="发码方式">
                            <span class="plain-text">系统自动发码</span>
                        </el-form-item>
                    </el-form>
                </div>

                <div class="section-card">
                    <div class="section-title">适用门店</div>
                    <div class="store-tip">最多可选200个门店，当前已选{{ form.stores.length }}个</div>
                    <div class="store-actions">
                        <el-button @click="router.push('/local_life/store_list')">手动添加门店</el-button>
                        <el-button @click="quickSelectDialog = true">快速选择门店</el-button>
                    </div>
                </div>

                <div class="section-card">
                    <div class="section-title">套餐与价格信息</div>
                    <el-form :model="form" label-width="110px">
                        <el-form-item label="商品组名称">
                            <el-input v-model="form.groupName" placeholder="请输入商品组名称" />
                        </el-form-item>
                        <el-form-item label="套餐单品">
                            <div v-for="(item, idx) in form.singleItems" :key="idx" class="single-item-row">
                                <el-input v-model="item.name" placeholder="请填写单品名称" style="flex: 2" />
                                <el-input v-model="item.count" placeholder="填写份数" style="flex: 1" />
                                <el-input v-model="item.price" placeholder="填写价格" style="flex: 1" />
                            </div>
                            <div class="item-btn-row">
                                <el-button size="small" @click="addSingleItem">添加单品</el-button>
                                <el-button size="small" @click="addSingleItem">添加一组</el-button>
                            </div>
                        </el-form-item>
                        <el-form-item label="使用规则">
                            <el-input
                                v-model="form.rules"
                                type="textarea"
                                :rows="3"
                                placeholder="选填，多条规则请回车换行区分"
                            />
                        </el-form-item>
                        <el-form-item label="团购价" required>
                            <el-input v-model="form.groupPrice" placeholder="请填写团购价" style="width: 260px" />
                        </el-form-item>
                        <el-form-item label="划线价">
                            <el-input v-model="form.linePrice" placeholder="请填写划线价" style="width: 260px" />
                        </el-form-item>
                        <el-form-item label="帮卖佣金比例">
                            <el-input v-model="form.commission" placeholder="请填写帮卖佣金比例，最大不超过40%" style="width: 300px" />
                        </el-form-item>
                        <el-form-item label="库存">
                            <el-input v-model="form.stock" placeholder="请填写库存，不填默认无限库存" style="width: 260px" />
                        </el-form-item>
                        <el-form-item label="售卖结束时间">
                            <el-date-picker
                                v-model="form.saleEndTime"
                                type="datetime"
                                placeholder="请选择售卖结束时间，默认长期有效"
                                value-format="YYYY-MM-DD HH:mm:ss"
                                style="width: 280px"
                            />
                        </el-form-item>
                        <el-form-item label="商品编码">
                            <el-input v-model="form.goodsCode" placeholder="分配给每个商品的唯一编码" style="width: 260px" />
                        </el-form-item>
                    </el-form>
                </div>
            </div>

            <aside class="preview-panel">
                <div class="preview-title">效果预览</div>
                <div class="preview-phone">
                    <div class="preview-cover">
                        <el-icon :size="48" color="#dcdfe6"><ShoppingBag /></el-icon>
                        <span class="preview-index">-/-</span>
                    </div>
                    <div class="preview-body">
                        <div class="preview-name">{{ form.name || '商品名称' }}</div>
                        <div class="preview-price">
                            <span class="price-now">¥{{ form.groupPrice || '团购价' }}</span>
                            <span class="price-line">¥{{ form.linePrice || '划线价' }}</span>
                        </div>
                    </div>
                    <div class="preview-section">
                        <div class="preview-sec-title">适用门店</div>
                        <div class="preview-sec-empty">{{ form.stores.length ? form.stores.join('、') : '还未添加' }}</div>
                    </div>
                    <div class="preview-section">
                        <div class="preview-sec-title">商品详情</div>
                        <div class="preview-sec-empty">{{ form.rules || '暂无内容' }}</div>
                    </div>
                </div>
            </aside>
        </div>

        <div class="bottom-bar">
            <el-button @click="handleSubmit(true)">提交并新建</el-button>
            <el-button type="primary" @click="handleSubmit(false)">提交</el-button>
        </div>

        <el-dialog v-model="quickSelectDialog" title="快速选择门店" width="460px">
            <el-checkbox-group v-model="form.stores">
                <div v-for="s in storeOptions" :key="s" style="margin-bottom: 8px">
                    <el-checkbox :label="s" />
                </div>
            </el-checkbox-group>
            <template #footer>
                <el-button type="primary" @click="quickSelectDialog = false">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Camera, ShoppingBag } from '@element-plus/icons-vue'
import { defaultLocalLifeStores } from '@/api/dtt/logisticsSupply'

const router = useRouter()
const categories = ['餐饮美食', '游玩住宿', '休闲娱乐', '丽人美发', '生活服务']
const serviceOptions = ['随时退', '过期退', '节假日通用', '免预约']
const storeOptions = defaultLocalLifeStores.map(s => s.name)
const quickSelectDialog = ref(false)

const form = reactive({
    name: '',
    category: '',
    images: [] as string[],
    services: [] as string[],
    stores: [] as string[],
    groupName: '',
    singleItems: [{ name: '', count: '', price: '' }],
    rules: '',
    groupPrice: '',
    linePrice: '',
    commission: '',
    stock: '',
    saleEndTime: '',
    goodsCode: ''
})

function addSingleItem() {
    form.singleItems.push({ name: '', count: '', price: '' })
}

function handleSubmit(createAnother: boolean) {
    if (!form.name.trim() || !form.category) {
        ElMessage.warning('请填写商品名称并选择商品分类')
        return
    }
    ElMessage.success(createAnother ? '已提交，可继续新建下一个商品' : '本地生活商品已提交')
    if (createAnother) {
        form.name = ''
        form.groupPrice = ''
        form.linePrice = ''
    } else {
        router.push('/local_life/list')
    }
}
</script>

<style scoped>
.dtt-edit-page { padding: 16px 16px 76px; }
.edit-layout { display: flex; gap: 16px; align-items: flex-start; }
.edit-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.section-card { background: #fff; border-radius: 4px; padding: 20px 24px; }
.section-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 16px; }
.upload-tile {
    width: 96px;
    height: 96px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #909399;
    font-size: 12px;
    gap: 2px;
}
.field-tip { font-size: 12px; color: #909399; margin-top: 8px; }
.service-list { display: flex; flex-wrap: wrap; gap: 8px; }
.plain-text { font-size: 13px; color: #606266; }
.store-tip { font-size: 13px; color: #909399; margin-bottom: 12px; }
.store-actions { display: flex; gap: 10px; }
.single-item-row { display: flex; gap: 8px; width: 100%; margin-bottom: 8px; }
.item-btn-row { display: flex; gap: 8px; }
.preview-panel { width: 310px; flex-shrink: 0; background: #fff; border-radius: 4px; padding: 16px; }
.preview-title { text-align: center; font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.preview-phone { border: 1px solid #ebeef5; border-radius: 8px; overflow: hidden; background: #f8f9fa; }
.preview-cover { height: 260px; background: #eeeeee; display: flex; align-items: center; justify-content: center; position: relative; }
.preview-index { position: absolute; bottom: 10px; background: rgba(0,0,0,0.45); color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 10px; }
.preview-body { background: #fff; padding: 12px; margin-bottom: 8px; }
.preview-name { font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 6px; }
.preview-price { display: flex; align-items: baseline; gap: 8px; }
.price-now { color: var(--el-color-primary); font-size: 16px; font-weight: 600; }
.price-line { color: #c0c4cc; font-size: 12px; text-decoration: line-through; }
.preview-section { background: #fff; padding: 12px; margin-bottom: 8px; }
.preview-sec-title { font-size: 13px; font-weight: 600; color: #303133; margin-bottom: 8px; }
.preview-sec-empty { font-size: 12px; color: #909399; text-align: center; padding: 12px 0; }
.bottom-bar {
    position: fixed;
    left: var(--dtt-sidebar-width, 220px);
    right: 0;
    bottom: 0;
    height: 60px;
    background: #fff;
    border-top: 1px solid #ebeef5;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
    padding: 0 28px;
    z-index: 20;
}
</style>
