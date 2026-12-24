<template>
  <div class="sup-ge-page">
    <!-- 基本信息 -->
    <section class="sup-ge-card">
      <div class="sup-ge-section-title">基本信息</div>

      <div class="sup-ge-form">
        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>商品名称</label>
          <div class="sup-ge-field">
            <el-input v-model="form.goodsName" placeholder="品牌名+商品描述+规格" />
            <div v-if="errors.goodsName" class="sup-err">{{ errors.goodsName }}</div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">商品描述</label>
          <div class="sup-ge-field">
            <el-input
              v-model="form.goodsDesc"
              type="textarea"
              :rows="4"
              maxlength="2000"
              show-word-limit
              placeholder="请输入商品简介"
            />
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>商品图片</label>
          <div class="sup-ge-field">
            <div class="sup-img-row">
              <div v-for="(img, idx) in form.images" :key="idx" class="sup-img-tile">
                <img :src="img" alt="商品图" />
                <button type="button" class="sup-img-del" @click="form.images.splice(idx, 1)">×</button>
              </div>
              <label v-if="form.images.length < 9" class="sup-upload-tile">
                <input type="file" accept=".jpg,.jpeg,.png" multiple hidden @change="onImageSelect" />
                <el-icon :size="22" color="#bbb"><Camera /></el-icon>
                <span>添加图片</span>
                <span class="sup-upload-cnt">({{ form.images.length }}/9)</span>
              </label>
            </div>
            <div v-if="errors.images" class="sup-err">{{ errors.images }}</div>
            <div class="sup-hint">此处请上传商品主图（轮播图），建议尺寸750×750像素，最多可添加9张</div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">商品视频</label>
          <div class="sup-ge-field">
            <label class="sup-upload-tile sup-upload-video">
              <input type="file" accept="video/mp4" hidden @change="onVideoSelect" />
              <el-icon :size="22" color="#bbb"><VideoCamera /></el-icon>
              <span>{{ form.videoName || '添加视频' }}</span>
            </label>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>品牌</label>
          <div class="sup-ge-field">
            <div class="sup-brand-select-row">
              <el-select v-model="form.brandType" style="width: 120px">
                <el-option label="品牌" value="brand" />
                <el-option label="经营许可证" value="licence" />
              </el-select>
              <el-select
                v-model="form.brandId"
                filterable
                placeholder="请输入品牌名称搜索"
                no-data-text="无结果"
                style="width: 240px"
              />
              <el-tooltip content="仅展示已通过品牌资质认证的品牌或经营许可证" placement="top">
                <el-icon class="sup-q-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div v-if="errors.brandId" class="sup-err">{{ errors.brandId }}</div>
            <div class="sup-hint">
              未找到需要的品牌/经营许可证?
              <a href="javascript:;" class="sup-link" @click.prevent="router.push('/supplier/identity/brand_list')">点击申请</a>
            </div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>商品分类</label>
          <div class="sup-ge-field">
            <div class="sup-cat-line">
              <span>{{ currentCategory ? currentCategory.category_name : '未分类' }}</span>
              <a href="javascript:;" class="sup-link" @click.prevent="catModalVisible = true">修改分类</a>
            </div>
            <div v-if="errors.category" class="sup-err">{{ errors.category }}</div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>商品属性</label>
          <div class="sup-ge-field">
            <template v-if="!currentCategory">
              <div class="sup-prop-empty">请选择商品分类</div>
              <div v-if="errors.properties" class="sup-err">{{ errors.properties }}</div>
            </template>
            <div v-else class="sup-prop-panel">
              <div class="sup-prop-grid">
                <div v-for="prop in currentCategory.goods_property_list" :key="prop.name" class="sup-prop-item">
                  <label class="sup-prop-label">
                    <span v-if="prop.is_required" class="req">*</span>{{ prop.name }}
                  </label>
                  <div class="sup-prop-input">
                    <el-date-picker
                      v-if="prop.name === '生产日期'"
                      v-model="form.properties[prop.name]"
                      type="date"
                      value-format="YYYY-MM-DD"
                      placeholder="选择日期"
                      style="width: 100%"
                    />
                    <el-input
                      v-else-if="prop.name === '保质期'"
                      v-model="form.properties[prop.name]"
                      placeholder="请输入"
                    >
                      <template #append>天</template>
                    </el-input>
                    <el-input
                      v-else
                      v-model="form.properties[prop.name]"
                      placeholder="请输入"
                    />
                    <div v-if="errors['prop_' + prop.name]" class="sup-err">
                      {{ errors['prop_' + prop.name] }}
                    </div>
                  </div>
                </div>
              </div>

              <div v-for="(cp, idx) in form.customProps" :key="idx" class="sup-custom-prop-row">
                <el-input v-model="cp.name" placeholder="属性名" style="width: 160px" />
                <el-input v-model="cp.value" placeholder="属性值" style="width: 240px" />
                <el-button link type="danger" @click="form.customProps.splice(idx, 1)">删除</el-button>
              </div>

              <el-button
                size="small"
                :disabled="form.customProps.length >= 10"
                @click="addCustomProp"
              >
                + 添加自定义属性（{{ form.customProps.length }}/10）
              </el-button>
            </div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label"><span class="req">*</span>商品类型</label>
          <div class="sup-ge-field">
            <el-radio-group v-model="form.goodsType" class="sup-goods-type-group" @change="delete errors.goodsType">
              <el-radio label="public">公开商品</el-radio>
              <el-radio label="private">非公开商品</el-radio>
            </el-radio-group>
            <div v-if="errors.goodsType" class="sup-err">{{ errors.goodsType }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 价格与库存 -->
    <section class="sup-ge-card">
      <div class="sup-ge-section-title">价格与库存</div>

      <div class="sup-ge-form">
        <div class="sup-ge-row">
          <label class="sup-ge-label">商品规格</label>
          <div class="sup-ge-field">
            <div class="sup-spec-box">
              <div class="sup-spec-head">
                <el-select
                  v-model="form.specName"
                  filterable
                  allow-create
                  placeholder="请添加或选择商品规格，如：颜色、尺码等"
                  style="width: 300px"
                >
                  <el-option
                    v-for="s in predefinedSpecs"
                    :key="s.spec_name"
                    :label="s.spec_name"
                    :value="s.spec_name"
                  />
                </el-select>
                <el-checkbox v-model="form.specWithImg">
                  添加图片（仅支持为第一组规格设置规格图片）
                </el-checkbox>
              </div>
              <div class="sup-spec-links">
                <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('请先选择规格名称后添加子规格')">添加子规格</a>
                <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('支持添加多组商品规格')">+ 继续添加规格</a>
                <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('暂无多规格可排序')">调整规格排序</a>
              </div>
            </div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">规格管理</label>
          <div class="sup-ge-field sup-sku-grid">
            <div class="sup-sku-field">
              <label>库存</label>
              <div class="sup-inline-flex">
                <el-input v-model="form.stock" placeholder="请输入" style="width: 160px" />
                <el-checkbox v-model="form.outOfStock">标记缺货</el-checkbox>
              </div>
            </div>
            <div class="sup-sku-field">
              <label><span class="req">*</span>建议零售价</label>
              <el-input v-model="form.retailPrice" placeholder="消费者（团员）购买该商品的价格" style="width: 280px" />
            </div>
            <div class="sup-sku-field">
              <label><span class="req">*</span>采购价</label>
              <el-input v-model="form.purchasePrice" placeholder="团长向供货商采购该商品的价格" style="width: 280px" />
            </div>
            <div class="sup-sku-field">
              <label>专属采购价</label>
              <el-button size="small" @click="ElMessage.info('当前暂无已合作团长可设置可见范围')">设置可见团长</el-button>
            </div>
            <div class="sup-sku-field">
              <label>商品编码</label>
              <el-input v-model="form.goodsCode" placeholder="请输入" style="width: 240px" />
            </div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">开启控价</label>
          <div class="sup-ge-field sup-inline-flex">
            <el-switch v-model="form.enablePriceControl" />
            <span class="sup-hint-inline">限制团员下单的零售价</span>
            <a href="javascript:;" class="sup-link" @click.prevent="priceCtrlInfoVisible = true">更多说明</a>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">设置控佣</label>
          <div class="sup-ge-field">
            <div class="sup-inline-flex">
              <el-checkbox v-model="form.enableCommission">设置帮卖团长佣金比例</el-checkbox>
              <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('帮卖佣金按建议零售价比例计算')">查看示例</a>
            </div>
            <div class="sup-inline-flex" style="margin-top: 8px">
              <span>比例</span>
              <el-input v-model="form.commissionRate" :disabled="!form.enableCommission" style="width: 120px">
                <template #append>%</template>
              </el-input>
            </div>
          </div>
        </div>

        <div class="sup-ge-row">
          <label class="sup-ge-label">设置限购</label>
          <div class="sup-ge-field">
            <el-checkbox v-model="form.enableLimit">设置团员下单时可购买的商品数量</el-checkbox>
            <div class="sup-inline-flex" style="margin-top: 8px">
              <span>商品数量</span>
              <el-input v-model="form.limitCount" :disabled="!form.enableLimit" style="width: 120px">
                <template #append>件</template>
              </el-input>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 售后设置 -->
    <section class="sup-ge-card">
      <div class="sup-ge-section-title">售后设置</div>
      <div class="sup-ge-row">
        <label class="sup-ge-label">退货地址</label>
        <div class="sup-ge-field">
          <div class="sup-addr-bar">
            <el-input
              v-model="addrKeyword"
              placeholder="搜索收件人姓名/手机号/地址"
              style="width: 260px"
              clearable
            />
            <el-button @click="addrSearchText = addrKeyword">查询</el-button>
            <el-button @click="addAddrVisible = true">+添加地址</el-button>
            <span class="sup-hint-inline">可在导航「售后设置」中管理商品的退货地址</span>
          </div>

          <el-table :data="filteredAddresses" border style="width: 100%; margin-top: 10px">
            <el-table-column width="46" align="center">
              <template #default="{ row }">
                <el-radio v-model="form.returnAddressId" :label="row.address_id">&nbsp;</el-radio>
              </template>
            </el-table-column>
            <el-table-column prop="name" label="收件人" width="140" />
            <el-table-column prop="mobile" label="联系电话" width="160" />
            <el-table-column label="收件地址">
              <template #default="{ row }">
                {{ row.province_name }}{{ row.city_name }}{{ row.district_name }}{{ row.address }}
              </template>
            </el-table-column>
          </el-table>
          <div class="sup-addr-total">共有 {{ filteredAddresses.length }} 条</div>
        </div>
      </div>
    </section>

    <div class="sup-sticky-footer">
      <el-button type="primary" @click="validateAndSubmit('publish')">确认发布</el-button>
      <el-button @click="validateAndSubmit('draft')">保存草稿</el-button>
    </div>

    <!-- 修改分类弹窗 -->
    <el-dialog v-model="catModalVisible" title="请选择商品分类" width="440px" align-center>
      <div class="sup-cat-sub">商品分类（可再次修改）</div>
      <div class="sup-cat-grid">
        <button
          v-for="cat in categories"
          :key="cat.category_id"
          type="button"
          class="sup-cat-chip"
          :class="{ selected: tempCategoryId === cat.category_id }"
          @click="tempCategoryId = cat.category_id"
        >
          {{ cat.category_name }}
        </button>
      </div>
      <template #footer>
        <el-button type="primary" @click="applyCategory">确认</el-button>
        <el-button @click="catModalVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 控价说明弹窗 -->
    <el-dialog v-model="priceCtrlInfoVisible" title="开启控价说明" width="440px">
      <p style="margin: 0; line-height: 1.7; color: #555">
        开启控价后，团长开团时将默认使用供货商设置的建议零售价作为团员下单价格，保障品牌价格体系稳定。
      </p>
      <template #footer>
        <el-button type="primary" @click="priceCtrlInfoVisible = false">我知道了</el-button>
      </template>
    </el-dialog>

    <!-- 添加地址弹窗 -->
    <el-dialog v-model="addAddrVisible" title="添加退货地址" width="480px">
      <el-form :model="newAddr" label-width="88px">
        <el-form-item label="收件人"><el-input v-model="newAddr.name" placeholder="请输入收件人姓名" /></el-form-item>
        <el-form-item label="联系电话"><el-input v-model="newAddr.mobile" placeholder="请输入联系电话" /></el-form-item>
        <el-form-item label="详细地址"><el-input v-model="newAddr.address" placeholder="请输入省市区及详细地址" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addAddrVisible = false">取消</el-button>
        <el-button type="primary" @click="saveNewAddr">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  GOODS_CATEGORY_LIST,
  PREDEFINED_SPEC_LIST,
  INITIAL_DRAFT_LIST,
  type GoodsCategorySpec,
  type ReturnAddressItem,
} from '@/api/supplier/trackAData'
import {
  createSupplierReturnAddressApi,
  fetchSupplierAftersaleSettings,
  fetchSupplierReturnAddresses,
} from '@/api/dtt/remainingOps'
import {
  createSupplierGoodsApi,
  fetchSupplierCategories,
  fetchSupplierGoodsDetail,
  updateSupplierGoodsApi,
  uploadImageFile,
} from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'

const route = useRoute()
const router = useRouter()

const categories = ref<GoodsCategorySpec[]>(GOODS_CATEGORY_LIST)
const predefinedSpecs = PREDEFINED_SPEC_LIST
const editingGoodsId = ref<string>('')

const defaultCat =
  categories.value.find((c) => String(c.category_id) === String(route.query.categoryId)) ||
  categories.value.find((c) => c.category_name === '百货家清') ||
  categories.value[0]

const currentCategoryId = ref<number | null>(route.query.draft_id ? null : defaultCat.category_id)
const tempCategoryId = ref<number>(defaultCat.category_id)
const catModalVisible = ref(false)
const priceCtrlInfoVisible = ref(false)
const addAddrVisible = ref(false)

const currentCategory = computed(() => {
  if (currentCategoryId.value === null) return null
  return categories.value.find((c) => c.category_id === currentCategoryId.value) || null
})

const addresses = ref<ReturnAddressItem[]>([])
const addrKeyword = ref('')
const addrSearchText = ref('')

const filteredAddresses = computed(() => {
  const kw = addrSearchText.value.trim()
  if (!kw) return addresses.value
  return addresses.value.filter(
    (a) =>
      a.name.includes(kw) ||
      a.mobile.includes(kw) ||
      (a.province_name + a.city_name + a.district_name + a.address).includes(kw),
  )
})

const form = reactive({
  goodsName: '',
  goodsDesc: '',
  images: [] as string[],
  videoName: '',
  brandType: 'brand',
  brandId: '',
  properties: {} as Record<string, string>,
  customProps: [] as { name: string; value: string }[],
  goodsType: 'private',
  specName: '',
  specWithImg: false,
  stock: '',
  outOfStock: false,
  retailPrice: '',
  purchasePrice: '',
  goodsCode: '',
  enablePriceControl: false,
  enableCommission: false,
  commissionRate: '',
  enableLimit: false,
  limitCount: '',
  returnAddressId: '',
})

const errors = reactive<Record<string, string>>({})

function applyDraftIfPresent(draftId: unknown) {
  if (!draftId) return
  const draft = INITIAL_DRAFT_LIST.find((d) => d.draft_id === String(draftId))
  if (!draft) return
  form.goodsName = draft.goods_name
  form.goodsDesc = draft.goods_desc
  form.images = [...draft.detail_gallery]
  currentCategoryId.value = null
  form.goodsType = draft.goods_type || ''
  form.stock = String(draft.total_quantity)
  form.retailPrice = draft.retail_price
  form.goodsCode = draft.external_sku_id
  errors.category = '商品分类 不能为空'
  errors.properties = '商品属性 不能为空'
  if (!form.goodsType) {
    errors.goodsType = '商品类型 不能为空'
  }
}

applyDraftIfPresent(route.query.draft_id)
watch(
  () => route.query.draft_id,
  (val) => {
    applyDraftIfPresent(val)
  },
)

const newAddr = reactive({ name: '', mobile: '', address: '' })

async function onImageSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files || [])
  input.value = ''
  try {
    for (const f of files) {
      if (form.images.length >= 9) break
      const url = await uploadImageFile(f)
      form.images.push(url)
    }
    if (form.images.length > 0) delete errors.images
  } catch (err: any) {
    ElMessage.error(err?.message || '图片上传失败')
  }
}

function onVideoSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const f = input.files?.[0]
  if (f) form.videoName = f.name
  input.value = ''
}

function addCustomProp() {
  if (form.customProps.length < 10) {
    form.customProps.push({ name: '', value: '' })
  }
}

function applyCategory() {
  currentCategoryId.value = tempCategoryId.value
  delete errors.category
  delete errors.properties
  catModalVisible.value = false
}

async function loadReturnAddresses() {
  const list = await fetchSupplierReturnAddresses()
  addresses.value = list.map((row) => ({
    address_id: String(row.id),
    name: row.receiverName,
    mobile: row.receiverPhone,
    province_name: row.province,
    city_name: row.city,
    district_name: row.district,
    address: row.detailAddress,
    is_default: Boolean(row.isDefault),
  }))
  if (!form.returnAddressId) {
    const preferred = addresses.value.find((item) => item.is_default) || addresses.value[0]
    form.returnAddressId = preferred?.address_id || ''
  }
}

async function saveNewAddr() {
  if (!newAddr.name || !newAddr.mobile || !newAddr.address) {
    ElMessage.warning('请填写完整的退货地址信息')
    return
  }
  try {
    const created = await createSupplierReturnAddressApi({
      receiverName: newAddr.name.trim(),
      receiverPhone: newAddr.mobile.trim(),
      detailAddress: newAddr.address.trim(),
    })
    await loadReturnAddresses()
    form.returnAddressId = String(created.id)
    newAddr.name = ''
    newAddr.mobile = ''
    newAddr.address = ''
    addAddrVisible.value = false
    ElMessage.success('退货地址已添加')
  } catch (err: any) {
    ElMessage.error(err?.message || '保存退货地址失败')
  }
}

async function validateAndSubmit(mode: 'publish' | 'draft') {
  Object.keys(errors).forEach((k) => delete errors[k])
  let ok = true
  if (!form.goodsName.trim()) {
    errors.goodsName = '商品名称 不能为空'
    ok = false
  }
  if (form.images.length === 0) {
    errors.images = '商品图片 不能为空'
    ok = false
  }
  if (!form.brandId) {
    errors.brandId = '品牌 不能为空'
    ok = false
  }
  if (!currentCategory.value) {
    errors.category = '商品分类 不能为空'
    errors.properties = '商品属性 不能为空'
    ok = false
  } else {
    for (const prop of currentCategory.value.goods_property_list) {
      if (prop.is_required && !String(form.properties[prop.name] || '').trim()) {
        errors['prop_' + prop.name] = '请填写' + prop.name
        ok = false
      }
    }
  }
  if (!form.goodsType) {
    errors.goodsType = '商品类型 不能为空'
    ok = false
  }
  if (!ok) {
    ElMessage.error('请完善必填项后再提交')
    return
  }
  try {
    const payload = {
      categoryId: Number(currentCategoryId.value),
      title: form.goodsName.trim(),
      coverUrl: form.images[0] || '',
      supplyPriceYuan: Number(form.purchasePrice || form.retailPrice || 0),
      retailPriceYuan: Number(form.retailPrice || form.purchasePrice || 0),
      stock: Number(form.stock || 0),
      properties: Object.entries(form.properties).map(([key, value]) => ({ key, value })),
    }
    if (!payload.categoryId) {
      ElMessage.error('请选择供应商品类')
      return
    }
    if (payload.supplyPriceYuan <= 0) {
      ElMessage.error('供货价必须大于 0')
      return
    }
    if (editingGoodsId.value) {
      await updateSupplierGoodsApi(editingGoodsId.value, {
        ...payload,
        auditStatus: mode === 'publish' ? 2 : 1,
      })
    } else {
      const created = await createSupplierGoodsApi(payload)
      if (mode === 'publish' && created?.id) {
        await updateSupplierGoodsApi(created.id, { auditStatus: 2 })
      }
    }
    ElMessage.success(mode === 'publish' ? '商品已发布' : '草稿已保存')
    router.push('/supplier/brand_goods/list')
  } catch (err: any) {
    ElMessage.error(err?.message || '保存供应商商品失败')
  }
}

onMounted(async () => {
  try {
    await Promise.all([loadReturnAddresses(), fetchSupplierAftersaleSettings()])
    const catRes = await fetchSupplierCategories()
    if (Array.isArray(catRes.category_list) && catRes.category_list.length) {
      categories.value = catRes.category_list
    }
    const draftId = String(route.query.draft_id || '')
    if (draftId && /^\d+$/.test(draftId)) {
      const detail = await fetchSupplierGoodsDetail(draftId)
      editingGoodsId.value = String(detail.id)
      form.goodsName = String(detail.title || '')
      form.images = detail.cover_url ? [String(detail.cover_url)] : []
      form.stock = String(detail.stock || 0)
      form.purchasePrice = fenToYuanText(detail.supply_price_fen)
      form.retailPrice = fenToYuanText(detail.retail_price_fen)
      currentCategoryId.value = Number(detail.category_id || currentCategoryId.value)
    }
  } catch (err: any) {
    ElMessage.error(err?.message || '加载供应商商品失败')
  }
})
</script>

<style scoped>
.sup-ge-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 70px;
}

.sup-ge-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px 24px 22px;
}

.sup-ge-section-title {
  font-size: 15px;
  font-weight: 600;
  color: #222;
  margin-bottom: 18px;
}

.sup-ge-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sup-ge-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.sup-ge-label {
  width: 90px;
  text-align: right;
  font-size: 13px;
  color: #555;
  padding-top: 6px;
  flex-shrink: 0;
}

.sup-ge-field {
  flex: 1;
  min-width: 0;
}

.req {
  color: #e64a3b;
  margin-right: 2px;
}

.sup-err {
  color: #e64a3b;
  font-size: 12px;
  margin-top: 4px;
}

.sup-hint {
  color: #999;
  font-size: 12px;
  margin-top: 6px;
}

.sup-hint-inline {
  color: #999;
  font-size: 12px;
}

.sup-link {
  color: #3a7afe;
  text-decoration: none;
  font-size: 12px;
  margin-left: 4px;
}

.sup-link:hover {
  text-decoration: underline;
}

.sup-img-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.sup-upload-tile {
  width: 82px;
  height: 82px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background: #fafafa;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 12px;
  color: #888;
  cursor: pointer;
}

.sup-upload-tile:hover {
  border-color: #3a7afe;
}

.sup-upload-video {
  width: 118px;
  height: 82px;
}

.sup-upload-cnt {
  font-size: 11px;
  color: #aaa;
}

.sup-img-tile {
  position: relative;
  width: 82px;
  height: 82px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #e4e7ed;
}

.sup-img-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sup-img-del {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 18px;
  height: 18px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  cursor: pointer;
  line-height: 1;
}

.sup-brand-select-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sup-q-icon {
  color: #bbb;
}

.sup-cat-line {
  padding-top: 6px;
  font-size: 13px;
  color: #222;
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-prop-panel {
  background: #f5f6f8;
  border-radius: 4px;
  padding: 16px 18px;
}

.sup-prop-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px 20px;
  margin-bottom: 14px;
}

.sup-prop-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.sup-prop-label {
  width: 94px;
  text-align: right;
  font-size: 12px;
  color: #555;
  padding-top: 6px;
  flex-shrink: 0;
}

.sup-prop-input {
  flex: 1;
  min-width: 0;
}

.sup-custom-prop-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.sup-spec-box {
  background: #f8f9fb;
  border: 1px solid #eceef2;
  border-radius: 4px;
  padding: 14px;
}

.sup-spec-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.sup-spec-links {
  display: flex;
  gap: 16px;
}

.sup-sku-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-sku-field {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sup-sku-field label {
  width: 82px;
  font-size: 12px;
  color: #555;
}

.sup-inline-flex {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-addr-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.sup-addr-total {
  text-align: right;
  color: #666;
  font-size: 12px;
  margin-top: 8px;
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

.sup-cat-sub {
  font-size: 12px;
  color: #666;
  margin-bottom: 12px;
}

.sup-cat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.sup-cat-chip {
  height: 32px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  color: #333;
  font-size: 12px;
  cursor: pointer;
}

.sup-cat-chip.selected {
  border-color: #3a7afe;
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 600;
}

.sup-prop-empty {
  font-size: 13px;
  color: #666;
  padding-top: 6px;
}

.sup-goods-type-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding-top: 4px;
}
</style>
