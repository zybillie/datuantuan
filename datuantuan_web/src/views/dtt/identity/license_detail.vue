<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">账号管理</h3>
            <el-tabs v-model="activeTab" style="margin-top: 8px">
                <el-tab-pane label="主体信息" name="subject" />
                <el-tab-pane label="团长经营许可证" name="permit" />
                <el-tab-pane label="品牌资质" name="brand" />
            </el-tabs>

            <!-- 主体信息 -->
            <template v-if="activeTab === 'subject'">
                <el-alert
                    :title="`最新审核状态：${state.auditStatus}`"
                    type="success"
                    :closable="false"
                    show-icon
                    style="margin-bottom: 16px"
                />

                <div class="section-card">
                    <div class="section-head">
                        <span class="section-title">个人实名信息</span>
                        <el-button size="small" type="primary" plain @click="certVisible = true">开具开店证明</el-button>
                    </div>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="账号所有人姓名">{{ state.ownerName }}</el-descriptions-item>
                        <el-descriptions-item label="账号所有人证件号">{{ state.ownerIdNo }}</el-descriptions-item>
                        <el-descriptions-item label="主体类型">{{ state.subjectType }}</el-descriptions-item>
                        <el-descriptions-item label="免登声明状态">{{ state.exemptionLabel }}</el-descriptions-item>
                    </el-descriptions>
                    <div class="btn-row">
                        <el-button type="primary" @click="openEditSubject">主体信息修改</el-button>
                        <el-button @click="changeSubjectVisible = true">主体变更</el-button>
                        <el-button @click="recordsVisible = true">审核记录</el-button>
                    </div>
                </div>

                <div class="section-card" style="margin-top: 16px">
                    <div class="section-head">
                        <span class="section-title">免登声明</span>
                        <el-button size="small" type="primary" plain @click="exemptionVisible = true">去选择</el-button>
                    </div>
                    <p class="exemption-text">
                        根据《电子商务法》及《网络交易监督管理办法》要求，您的账户需要公示营业执照信息或者勾选“属于不需要办理市场主体登记的情形”。
                    </p>
                </div>
            </template>

            <!-- 团长经营许可证 -->
            <template v-else-if="activeTab === 'permit'">
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <span class="muted-text">涉及预包装食品、生鲜农副产品等特殊类目时，可在此上传对应经营许可证。</span>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button type="primary" @click="addPermitVisible = true">新增许可证</el-button>
                    </div>
                </div>
                <el-table :data="state.permits" border stripe empty-text="暂未上传经营许可证">
                    <el-table-column prop="name" label="许可证名称" min-width="180" />
                    <el-table-column prop="licenseNo" label="证件编号" min-width="180" />
                    <el-table-column prop="expireDate" label="有效期至" width="140" align="center" />
                    <el-table-column prop="status" label="审核状态" width="120" align="center">
                        <template #default="{ row }">
                            <el-tag type="success" size="small">{{ row.status }}</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
            </template>

            <!-- 品牌资质 -->
            <template v-else>
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <span class="muted-text">售卖品牌授权商品时，可上传商标注册证或品牌授权书。</span>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button type="primary" @click="addBrandVisible = true">新增品牌资质</el-button>
                    </div>
                </div>
                <el-table :data="state.brands" border stripe empty-text="暂未上传品牌资质">
                    <el-table-column prop="brandName" label="品牌名称" min-width="160" />
                    <el-table-column prop="authType" label="资质类型" width="140" />
                    <el-table-column prop="expireDate" label="有效期至" width="140" align="center" />
                    <el-table-column prop="status" label="状态" width="120" align="center">
                        <template #default="{ row }">
                            <el-tag type="success" size="small">{{ row.status }}</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
        </div>

        <!-- 开具开店证明 -->
        <el-dialog v-model="certVisible" title="开店证明预览" width="480px">
            <div class="cert-box">
                <h4>大团团平台经营证明</h4>
                <p>兹证明 <strong>{{ state.ownerName }}</strong>（证件号：{{ state.ownerIdNo }}）在大团团社群团购平台依法合规开展经营活动，当前主体审核状态：{{ state.auditStatus }}。</p>
                <p style="text-align: right; color: #909399; margin-top: 16px">开具日期：2026-12-23</p>
            </div>
            <template #footer>
                <el-button @click="certVisible = false">关闭</el-button>
                <el-button type="primary" @click="ElMessage.success('开店证明已生成并下载'); certVisible = false">下载证明</el-button>
            </template>
        </el-dialog>

        <!-- 主体信息修改 -->
        <el-dialog v-model="editSubjectVisible" title="主体信息修改" width="440px">
            <el-form :model="subjectForm" label-width="120px">
                <el-form-item label="账号所有人姓名">
                    <el-input v-model="subjectForm.ownerName" />
                </el-form-item>
                <el-form-item label="账号所有人证件号">
                    <el-input v-model="subjectForm.ownerIdNo" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="editSubjectVisible = false">取消</el-button>
                <el-button type="primary" @click="saveSubject">提交审核</el-button>
            </template>
        </el-dialog>

        <!-- 主体变更 -->
        <el-dialog v-model="changeSubjectVisible" title="主体变更" width="460px">
            <el-form label-width="100px">
                <el-form-item label="目标主体类型">
                    <el-radio-group v-model="targetSubjectType">
                        <el-radio label="个人实名主体">个人实名主体</el-radio>
                        <el-radio label="个体工商户">个体工商户</el-radio>
                        <el-radio label="企业主体">企业主体</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="changeSubjectVisible = false">取消</el-button>
                <el-button type="primary" @click="submitSubjectChange">确认变更</el-button>
            </template>
        </el-dialog>

        <!-- 审核记录 -->
        <el-dialog v-model="recordsVisible" title="主体审核记录" width="560px">
            <el-table :data="state.auditRecords" border>
                <el-table-column prop="action" label="提交事项" />
                <el-table-column prop="result" label="审核结果" width="110" align="center" />
                <el-table-column prop="time" label="审核时间" width="170" align="center" />
            </el-table>
        </el-dialog>

        <!-- 免登声明选择 -->
        <el-dialog v-model="exemptionVisible" title="免登声明设置" width="500px">
            <el-radio-group v-model="exemptionDraft" style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start">
                <el-radio label="已公示营业执照信息">已公示营业执照信息</el-radio>
                <el-radio label="属于不需要办理市场主体登记的情形（个人销售自产农副产品/零星小额交易）">
                    属于不需要办理市场主体登记的情形（个人销售自产农副产品/零星小额交易）
                </el-radio>
            </el-radio-group>
            <template #footer>
                <el-button @click="exemptionVisible = false">取消</el-button>
                <el-button type="primary" @click="saveExemption">保存声明</el-button>
            </template>
        </el-dialog>

        <!-- 新增许可证 -->
        <el-dialog v-model="addPermitVisible" title="新增团长经营许可证" width="440px">
            <el-form :model="permitForm" label-width="96px">
                <el-form-item label="许可证名称"><el-input v-model="permitForm.name" placeholder="如：食品经营许可证" /></el-form-item>
                <el-form-item label="证件编号"><el-input v-model="permitForm.licenseNo" placeholder="请输入编号" /></el-form-item>
                <el-form-item label="有效期至"><el-date-picker v-model="permitForm.expireDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" /></el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="addPermitVisible = false">取消</el-button>
                <el-button type="primary" @click="submitPermit">保存</el-button>
            </template>
        </el-dialog>

        <!-- 新增品牌资质 -->
        <el-dialog v-model="addBrandVisible" title="新增品牌资质" width="440px">
            <el-form :model="brandForm" label-width="96px">
                <el-form-item label="品牌名称"><el-input v-model="brandForm.brandName" placeholder="请输入品牌名" /></el-form-item>
                <el-form-item label="资质类型">
                    <el-select v-model="brandForm.authType" style="width: 100%">
                        <el-option label="商标注册证" value="商标注册证" />
                        <el-option label="品牌授权书" value="品牌授权书" />
                    </el-select>
                </el-form-item>
                <el-form-item label="有效期至"><el-date-picker v-model="brandForm.expireDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" /></el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="addBrandVisible = false">取消</el-button>
                <el-button type="primary" @click="submitBrand">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const STORAGE_KEY = 'identity_license_detail'

const state = reactive(
    loadMockData(STORAGE_KEY, {
        auditStatus: '审核通过',
        ownerName: '尹*',
        ownerIdNo: '32**************38',
        subjectType: '个人实名主体',
        exemptionLabel: '待选择',
        auditRecords: [
            { action: '个人实名认证初审', result: '审核通过', time: '2026-12-20 14:22:00' }
        ],
        permits: [] as Array<{ name: string; licenseNo: string; expireDate: string; status: string }>,
        brands: [] as Array<{ brandName: string; authType: string; expireDate: string; status: string }>
    })
)

const activeTab = ref<'subject' | 'permit' | 'brand'>('subject')
const certVisible = ref(false)
const editSubjectVisible = ref(false)
const changeSubjectVisible = ref(false)
const recordsVisible = ref(false)
const exemptionVisible = ref(false)
const addPermitVisible = ref(false)
const addBrandVisible = ref(false)

const subjectForm = reactive({ ownerName: state.ownerName, ownerIdNo: state.ownerIdNo })
const targetSubjectType = ref(state.subjectType)
const exemptionDraft = ref(
    state.exemptionLabel === '待选择'
        ? '属于不需要办理市场主体登记的情形（个人销售自产农副产品/零星小额交易）'
        : state.exemptionLabel
)
const permitForm = reactive({ name: '', licenseNo: '', expireDate: '2028-12-31' })
const brandForm = reactive({ brandName: '', authType: '品牌授权书', expireDate: '2027-12-31' })

async function persist(msg: string) {
    await dttRequest({ url: '/identity/license_detail/save', method: 'post', data: { ...state } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(state)))
        return true
    })
    ElMessage.success(msg)
}

function openEditSubject() {
    subjectForm.ownerName = state.ownerName
    subjectForm.ownerIdNo = state.ownerIdNo
    editSubjectVisible.value = true
}

function saveSubject() {
    state.ownerName = subjectForm.ownerName.trim() || state.ownerName
    state.ownerIdNo = subjectForm.ownerIdNo.trim() || state.ownerIdNo
    state.auditRecords.unshift({
        action: '主体信息修改',
        result: '审核通过',
        time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
    editSubjectVisible.value = false
    persist('主体信息已更新')
}

function submitSubjectChange() {
    state.subjectType = targetSubjectType.value
    state.auditRecords.unshift({
        action: `主体变更为${targetSubjectType.value}`,
        result: '审核通过',
        time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
    changeSubjectVisible.value = false
    persist('主体类型已变更')
}

function saveExemption() {
    state.exemptionLabel = exemptionDraft.value
    exemptionVisible.value = false
    persist('免登声明已保存')
}

function submitPermit() {
    if (!permitForm.name.trim() || !permitForm.licenseNo.trim()) {
        ElMessage.warning('请填写许可证名称和编号')
        return
    }
    state.permits.unshift({
        name: permitForm.name.trim(),
        licenseNo: permitForm.licenseNo.trim(),
        expireDate: permitForm.expireDate || '2028-12-31',
        status: '审核通过'
    })
    permitForm.name = ''
    permitForm.licenseNo = ''
    addPermitVisible.value = false
    persist('经营许可证已提交')
}

function submitBrand() {
    if (!brandForm.brandName.trim()) {
        ElMessage.warning('请填写品牌名称')
        return
    }
    state.brands.unshift({
        brandName: brandForm.brandName.trim(),
        authType: brandForm.authType,
        expireDate: brandForm.expireDate || '2027-12-31',
        status: '审核通过'
    })
    brandForm.brandName = ''
    addBrandVisible.value = false
    persist('品牌资质已提交')
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}
.section-card {
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 16px;
}
.section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}
.section-title {
    font-size: 15px;
    font-weight: 600;
}
.btn-row {
    margin-top: 14px;
    display: flex;
    gap: 10px;
}
.exemption-text {
    margin: 0;
    font-size: 13px;
    color: #606266;
    line-height: 1.7;
}
.muted-text {
    font-size: 13px;
    color: #909399;
}
.cert-box {
    border: 1px dashed #dcdfe6;
    border-radius: 8px;
    padding: 20px;
    line-height: 1.8;
    h4 {
        margin: 0 0 12px;
        text-align: center;
        font-size: 16px;
    }
}
</style>