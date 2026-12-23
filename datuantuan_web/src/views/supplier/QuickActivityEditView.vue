<template>
  <div class="sup-qae-page">
    <div class="sup-qae-card">
      <div class="sup-qae-tabs">
        <button
          type="button"
          class="sup-qae-tab"
          :class="{ active: activeTab === 'material' }"
          @click="activeTab = 'material'"
        >
          团购素材
        </button>
        <button
          type="button"
          class="sup-qae-tab"
          :class="{ active: activeTab === 'goods' }"
          @click="activeTab = 'goods'"
        >
          品牌商品
        </button>
      </div>

      <!-- 团购素材 -->
      <div class="sup-qae-section">
        <div class="sup-qae-sec-head">
          <span class="sup-bar-title">添加团购素材</span>
          <el-button type="primary" size="small" @click="ElMessage.info('暂无已有团购可选')">选择已有团购</el-button>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>活动标题</label>
          <div class="sup-qae-field">
            <el-input v-model="form.title" type="textarea" :rows="2" placeholder="请输入团购活动标题" />
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label">素材预览</label>
          <div class="sup-qae-field">
            <div class="sup-preview-split">
              <div class="sup-phone-box">
                <div class="sup-phone-header">
                  <el-avatar :size="28">{{ account.nickName.slice(0, 1) }}</el-avatar>
                  <span>{{ account.nickName }}</span>
                </div>
                <div class="sup-phone-body">
                  <div class="sup-block-head">
                    <span>文字</span>
                    <span class="sup-block-tools">↑ ↓ ✛ + 🗑</span>
                  </div>
                  <div class="sup-block-preview">
                    {{ form.content || '请输入活动内容' }}
                  </div>
                  <div class="sup-block-chips">
                    <el-button size="small" @click="ElMessage.info('已添加文字模块')">文字</el-button>
                    <el-button size="small" @click="ElMessage.info('请上传大图素材')">大图</el-button>
                    <el-button size="small" @click="ElMessage.info('请上传小图素材')">小图</el-button>
                    <el-button size="small" @click="ElMessage.info('请上传视频素材')">视频</el-button>
                    <el-button size="small" @click="ElMessage.info('已添加标签模块')">标签</el-button>
                  </div>
                </div>
              </div>

              <div class="sup-editor-box">
                <div class="sup-editor-title">请输入活动内容</div>
                <el-input v-model="form.content" type="textarea" :rows="6" placeholder="请输入活动内容" />
              </div>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label">物流设置</label>
          <div class="sup-qae-field">
            <div class="sup-logistics-bar">
              <el-tag type="success">快递</el-tag>
              <el-checkbox v-model="form.defaultLogistics">设置为默认物流</el-checkbox>
              <span class="sup-muted">默认全国包邮 3项填写信息</span>
              <a href="javascript:;" class="sup-link" @click.prevent="logisticsExpanded = !logisticsExpanded">
                {{ logisticsExpanded ? '收起' : '展开' }}
              </a>
            </div>
            <div v-if="logisticsExpanded" class="sup-logistics-detail">
              <el-radio-group v-model="form.freightMode">
                <el-radio label="free">不使用运费模板默认全国包邮</el-radio>
                <el-radio label="template">使用运费模版</el-radio>
              </el-radio-group>
              <div class="sup-contact-fields">
                <div class="sup-cf-head">
                  <span>参与用户补充联系信息（最多可选20项，当前3/20）</span>
                  <span class="sup-muted">请勿违法违规收集个人信息</span>
                </div>
                <div class="sup-cf-tags">
                  <el-tag>联系人</el-tag>
                  <el-tag>联系电话</el-tag>
                  <el-tag>收货地址</el-tag>
                </div>
                <div class="sup-cf-btns">
                  <el-button size="small" @click="ElMessage.info('支持添加自定义填写项')">添加填写项</el-button>
                  <el-button size="small" @click="ElMessage.info('支持添加选择项')">添加选择项</el-button>
                  <el-button size="small" @click="ElMessage.info('支持添加上传图片选项')">添加上传图片选项</el-button>
                  <el-button size="small">重置</el-button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label">优惠设置</label>
          <div class="sup-qae-field sup-inline">
            <el-button size="small" @click="ElMessage.info('满减优惠配置')">创建满减优惠</el-button>
            <el-button size="small" @click="ElMessage.info('多件多折优惠配置')">创建多件多折</el-button>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label">其他设置</label>
          <div class="sup-qae-field">
            <div class="sup-inline">
              <el-radio-group v-model="form.minOrderType">
                <el-radio label="amount">起购金额</el-radio>
                <el-radio label="count">起购数量</el-radio>
              </el-radio-group>
              <span class="sup-muted">仅开团时自动填充，团长可在团购内进行修改</span>
            </div>
            <div class="sup-inline" style="margin-top: 8px">
              <span>跟团满</span>
              <el-input v-model="form.minOrderVal" style="width: 100px" />
              <span>{{ form.minOrderType === 'amount' ? '元' : '件' }} 起购</span>
              <el-switch v-model="form.requireEveryTime" style="margin-left: 16px" />
              <span>每次跟团均需达到起购价</span>
              <span class="sup-muted">（若关闭，仅需首次跟团达到起购价）</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 选择品牌商品 -->
      <div class="sup-qae-section">
        <div class="sup-qae-sec-head">
          <span class="sup-bar-title">选择品牌商品</span>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>开团卖点</label>
          <div class="sup-qae-field">
            <div class="sup-muted" style="margin-bottom: 8px">
              请至少添加一个卖点，预览效果可
              <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('卖点将在团长选品页展示')">查看图示</a>
            </div>
            <div class="sup-sp-list">
              <div class="sup-sp-item"><span>卖点1</span><el-input v-model="form.sellingPoint1" placeholder="请简短描述团购卖点" /></div>
              <div class="sup-sp-item"><span>卖点2</span><el-input v-model="form.sellingPoint2" placeholder="请简短描述团购卖点" /></div>
              <div class="sup-sp-item"><span>卖点3</span><el-input v-model="form.sellingPoint3" placeholder="请简短描述团购卖点" /></div>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>认证品牌</label>
          <div class="sup-qae-field">
            <el-select v-model="form.brandId" placeholder="请选择已认证的品牌" no-data-text="无结果" style="width: 260px" />
            <div class="sup-muted" style="margin-top: 6px">
              未找到需要的品牌？
              <a href="javascript:;" class="sup-link" @click.prevent="router.push('/supplier/identity/brand_list')">点击申请</a>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>品牌商品</label>
          <div class="sup-qae-field">
            <div class="sup-inline">
              <el-button @click="importModalVisible = true">从品牌商品库导入</el-button>
              <span class="sup-muted">仅支持选择同一品牌的商品，最多可选择200个</span>
            </div>
            <div class="sup-zero-tip">品牌商品库中有0件商品</div>
          </div>
        </div>
      </div>
    </div>

    <div class="sup-sticky-footer">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
      <el-button @click="router.push('/supplier/quick_activity/list')">取消</el-button>
    </div>

    <!-- 从品牌商品库导入弹窗 -->
    <el-dialog v-model="importModalVisible" title="从品牌商品库导入" width="760px">
      <div class="sup-imp-tip">品牌商品库中有0件商品</div>
      <div class="sup-imp-filters">
        <el-input v-model="impFilter.brand" placeholder="所属品牌" style="width: 140px" />
        <el-input v-model="impFilter.category" placeholder="商品分类" style="width: 140px" />
        <el-input v-model="impFilter.name" placeholder="商品名称" style="width: 150px" />
        <el-input v-model="impFilter.code" placeholder="商品编码" style="width: 140px" />
        <el-button type="primary">查询</el-button>
        <el-button @click="impFilter.brand = impFilter.category = impFilter.name = impFilter.code = ''">重置</el-button>
      </div>
      <el-table :data="[]" border empty-text="暂无数据" style="margin-top: 12px">
        <el-table-column type="selection" width="46" />
        <el-table-column prop="goodsInfo" label="商品信息" />
        <el-table-column prop="category" label="分类" width="110" />
        <el-table-column prop="retailPrice" label="建议零售价" width="120" />
        <el-table-column prop="purchasePrice" label="采购价" width="110" />
      </el-table>
      <div class="sup-imp-total">共有 0 条</div>
      <template #footer>
        <div class="sup-imp-footer">
          <div class="sup-inline">
            <el-checkbox disabled>全选</el-checkbox>
            <el-button size="small" disabled>批量分类</el-button>
            <span class="sup-muted">已选0件</span>
          </div>
          <div>
            <el-button type="primary" @click="importModalVisible = false">确定</el-button>
            <el-button @click="importModalVisible = false">取消</el-button>
          </div>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { SUPPLIER_ACCOUNT } from '@/api/supplier/trackAData'

const router = useRouter()
const account = SUPPLIER_ACCOUNT

const activeTab = ref<'material' | 'goods'>('material')
const logisticsExpanded = ref(false)
const importModalVisible = ref(false)

const form = reactive({
  title: '',
  content: '',
  defaultLogistics: true,
  freightMode: 'free',
  minOrderType: 'amount',
  minOrderVal: '',
  requireEveryTime: false,
  sellingPoint1: '',
  sellingPoint2: '',
  sellingPoint3: '',
  brandId: '',
})

const impFilter = reactive({
  brand: '',
  category: '',
  name: '',
  code: '',
})

function handleSubmit() {
  if (!form.title.trim()) {
    ElMessage.error('请填写活动标题')
    return
  }
  if (!form.sellingPoint1.trim() && !form.sellingPoint2.trim() && !form.sellingPoint3.trim()) {
    ElMessage.error('请至少添加一个开团卖点')
    return
  }
  if (!form.brandId) {
    ElMessage.error('请选择已认证的品牌（当前账号品牌商品库中有0件商品）')
    return
  }
  ElMessage.success('配置校验通过（演示态未写入）')
}
</script>

<style scoped>
.sup-qae-page {
  padding-bottom: 70px;
}

.sup-qae-card {
  max-width: 980px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  padding: 12px 28px 28px;
}

.sup-qae-tabs {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid #eceef2;
  margin-bottom: 20px;
}

.sup-qae-tab {
  border: none;
  background: transparent;
  padding: 10px 2px;
  font-size: 14px;
  color: #555;
  cursor: pointer;
  position: relative;
}

.sup-qae-tab.active {
  color: #3a7afe;
  font-weight: 600;
}

.sup-qae-tab.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: #3a7afe;
}

.sup-qae-section {
  margin-bottom: 26px;
}

.sup-qae-sec-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.sup-bar-title {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  padding-left: 8px;
  border-left: 3px solid #3a7afe;
}

.sup-qae-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 16px;
}

.sup-qae-label {
  width: 84px;
  text-align: right;
  font-size: 13px;
  color: #555;
  padding-top: 6px;
  flex-shrink: 0;
}

.sup-qae-field {
  flex: 1;
  min-width: 0;
}

.req {
  color: #e64a3b;
  margin-right: 2px;
}

.sup-preview-split {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 16px;
  background: #f5f6f8;
  padding: 14px;
  border-radius: 4px;
}

.sup-phone-box {
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e6e8ec;
  min-height: 280px;
}

.sup-phone-header {
  background: linear-gradient(135deg, #27c258 0%, #16ad49 100%);
  color: #fff;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.sup-phone-body {
  padding: 12px;
}

.sup-block-head {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}

.sup-block-tools {
  color: #999;
  letter-spacing: 3px;
}

.sup-block-preview {
  border: 1px dashed #3a7afe;
  border-radius: 4px;
  padding: 10px;
  min-height: 60px;
  font-size: 12px;
  color: #666;
  margin-bottom: 12px;
}

.sup-block-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sup-editor-box {
  background: #fff;
  border-radius: 6px;
  padding: 14px;
  border: 1px solid #e6e8ec;
}

.sup-editor-title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 10px;
}

.sup-logistics-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.sup-logistics-detail {
  margin-top: 10px;
  padding: 12px;
  background: #f8f9fb;
  border-radius: 4px;
}

.sup-contact-fields {
  margin-top: 10px;
}

.sup-cf-head {
  display: flex;
  gap: 12px;
  font-size: 12px;
  margin-bottom: 8px;
}

.sup-cf-tags,
.sup-cf-btns {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.sup-sp-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 520px;
}

.sup-sp-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

.sup-sp-item span {
  width: 42px;
  color: #666;
}

.sup-inline {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.sup-muted {
  color: #999;
  font-size: 12px;
}

.sup-link {
  color: #3a7afe;
  text-decoration: none;
  font-size: 12px;
}

.sup-zero-tip {
  margin-top: 8px;
  font-size: 12px;
  color: #666;
}

.sup-sticky-footer {
  position: fixed;
  left: 152px;
  right: 0;
  bottom: 0;
  height: 58px;
  background: #fff;
  border-top: 1px solid #e8eaed;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 15;
}

.sup-imp-tip {
  font-size: 13px;
  color: #333;
  margin-bottom: 10px;
}

.sup-imp-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.sup-imp-total {
  text-align: right;
  font-size: 12px;
  color: #666;
  margin-top: 8px;
}

.sup-imp-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
