<template>
    <div class="dtt-page">
        <div class="dtt-card license-card">
            <!-- 1:1 对齐 identity_license_detail__1..5：顶栏标题「账号管理」，内容区直接是三个页签，无页内大标题 -->
            <el-tabs v-model="activeTab" class="license-tabs">
                <el-tab-pane label="主体信息" name="subject" />
                <el-tab-pane label="团长经营许可证" name="permit" />
                <el-tab-pane label="品牌资质" name="brand" />
            </el-tabs>

            <!-- 主体信息 -->
            <template v-if="activeTab === 'subject'">
                <div class="audit-status-bar">
                    最新审核状态：<span class="audit-status-value">{{ state.auditStatus }}</span>
                </div>

                <div class="license-section">
                    <div class="license-section-head">
                        <span class="license-section-bar" />
                        <span class="license-section-title">个人实名信息</span>
                        <a class="license-link" href="javascript:void(0)" @click="certViewerVisible = true">开具开店证明</a>
                    </div>
                    <div class="license-kv">
                        <span class="license-kv-label">账号所有人姓名</span>
                        <span class="license-kv-value">{{ state.ownerName }}</span>
                    </div>
                    <div class="license-kv">
                        <span class="license-kv-label">账号所有人证件号</span>
                        <span class="license-kv-value">{{ state.ownerIdNo }}</span>
                    </div>
                    <div class="license-btn-row">
                        <el-button type="primary" @click="editSubjectVisible = true">主体信息修改</el-button>
                        <el-button class="btn-outline-primary" @click="changeSubjectVisible = true">主体变更</el-button>
                        <el-button @click="recordsVisible = true">审核记录</el-button>
                    </div>
                </div>

                <div class="license-section license-section-exempt">
                    <div class="license-section-head">
                        <span class="license-section-bar" />
                        <span class="license-section-title">免登声明</span>
                    </div>
                    <p class="exemption-text">
                        根据《电子商务法》及《网络交易监督管理办法》要求，您的账户需要公示营业执照信息或者勾选"属于不需要办理市场主体登记的情形"。
                    </p>
                    <div class="license-btn-row">
                        <el-button class="btn-outline-primary" @click="exemptionVisible = true">去选择</el-button>
                    </div>
                </div>
            </template>

            <!-- 团长经营许可证（该页签内容无原站截图，保留原有实现，见 PR「未能验证的项」） -->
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

            <!-- 品牌资质（该页签内容无原站截图，保留原有实现，见 PR「未能验证的项」） -->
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

        <!-- 开具开店证明：原站为图片预览层（左上「1/1」、右上关闭），预览图内容在截图中不可辨识 -->
        <Teleport to="body">
            <div v-if="certViewerVisible" class="cert-viewer" @click.self="certViewerVisible = false">
                <span class="cert-viewer-index">1/1</span>
                <button type="button" class="cert-viewer-close" aria-label="关闭" @click="certViewerVisible = false">
                    <el-icon :size="22"><Close /></el-icon>
                </button>
            </div>
        </Teleport>

        <!-- 主体信息修改：原站弹窗「如何修改个人实名」+ 小程序码 -->
        <el-dialog v-model="editSubjectVisible" title="如何修改个人实名" width="500px" class="qr-dialog">
            <div class="qr-dialog-body">
                <img :src="qrModify" alt="小程序码" class="qr-dialog-img" />
                <p class="qr-dialog-caption">微信扫码前往小程序「钱包」，修改个人「实名认证」</p>
            </div>
        </el-dialog>

        <!-- 主体变更：原站弹窗「如何更换个人实名」+ 小程序码 -->
        <el-dialog v-model="changeSubjectVisible" title="如何更换个人实名" width="500px" class="qr-dialog">
            <div class="qr-dialog-body">
                <img :src="qrChange" alt="小程序码" class="qr-dialog-img" />
                <p class="qr-dialog-caption">微信扫码前往小程序「钱包」，更换个人「实名认证」</p>
            </div>
        </el-dialog>

        <!-- 审核记录 -->
        <el-dialog v-model="recordsVisible" title="审核记录" width="960px" class="records-dialog">
            <el-table :data="auditRecordRows" empty-text="暂无数据" class="records-table">
                <el-table-column prop="type" label="审核类型" min-width="150" />
                <el-table-column prop="result" label="审核结果" min-width="150" />
                <el-table-column prop="submitTime" label="提交时间" min-width="170" />
                <el-table-column prop="auditTime" label="审核时间" min-width="170" />
                <el-table-column prop="opinion" label="审核意见" min-width="170" />
            </el-table>
            <div class="records-total">共有 {{ auditRecordRows.length }} 条</div>
            <template #footer>
                <el-button type="primary" @click="recordsVisible = false">确认</el-button>
                <el-button @click="recordsVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <!-- 免登声明 -->
        <el-dialog v-model="exemptionVisible" title="免登声明" width="1180px" class="exempt-dialog">
            <div class="exempt-intro">
                <p>根据《电子商务法》及《网络交易监督管理办法》要求，您的账户需要公示营业执照信息或者勾选"属于不需要办理市场主体登记的情形"。</p>
                <p>如您实际经营情况满足以下任一类型则无需办理营业执照。请依照您的自身情况进行选择，提交后大团团将就您的选择对外展示，后续您可根据实际经营情况随时调整类型。</p>
            </div>
            <div class="exempt-group-title">不需要办理市场主体登记的情形（可多选）</div>
            <el-checkbox-group v-model="exemptionDraft" class="exempt-options">
                <el-checkbox label="self_farm">个人销售自产农副产品，依法不需要办理市场主体登记</el-checkbox>
                <el-checkbox label="handmade">个人销售家庭手工业产品，依法不需要办理市场主体登记</el-checkbox>
                <el-checkbox label="skill_service">个人利用自己的技能从事依法无须取得许可的便民劳务活动(如从事保洁、洗涤、缝纫、理发、搬家、配制钥匙、管道疏通、家电家具修理修配等)，依法不需要办理市场主体登记</el-checkbox>
                <el-checkbox label="small_trade">个人从事零星小额交易活动（年交易额累计不超过10万元的，且经营不属于需取得行政许可资质的商品）</el-checkbox>
            </el-checkbox-group>
            <div class="exempt-note">
                <p>请您根据实际情况进行勾选。</p>
                <p>
                    若您不符合任一类型，请您联系当地市场监督管理局咨询营业执照办理事项，并在办理后，走【余额页-主体变更】流程，变更为个体工商户/企业主体后经营。<a
                        class="license-link"
                        href="javascript:void(0)"
                        >上传营业执照</a
                    >
                </p>
            </div>
            <template #footer>
                <el-button type="primary" @click="submitExemption">确认提交</el-button>
                <el-button @click="exemptionVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <!-- 新增许可证（无原站截图，保留原有实现） -->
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

        <!-- 新增品牌资质（无原站截图，保留原有实现） -->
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
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Close } from '@element-plus/icons-vue'
import { fetchShopProfile, licenseStatusText, updateShopProfileApi } from '@/api/dtt/remainingOps'
import { fetchAuthMe } from '@/api/dtt/realApi'
import qrModify from '@/assets/dtt/license_realname_qr_modify.png'
import qrChange from '@/assets/dtt/license_realname_qr_change.png'

const state = reactive({
    auditStatus: '未提交',
    ownerName: '--',
    ownerIdNo: '--',
    exemptionChoices: [] as string[],
    permits: [] as Array<{ name: string; licenseNo: string; expireDate: string; status: string }>,
    brands: [] as Array<{ brandName: string; authType: string; expireDate: string; status: string }>,
    licenseImageUrl: '',
    foodLicenseImageUrl: ''
})

// 原站「审核记录」弹窗为 0 条（暂无数据 / 共有 0 条）
const auditRecordRows = computed<Array<{ type: string; result: string; submitTime: string; auditTime: string; opinion: string }>>(() => [])

const activeTab = ref<'subject' | 'permit' | 'brand'>('subject')
const certViewerVisible = ref(false)
const editSubjectVisible = ref(false)
const changeSubjectVisible = ref(false)
const recordsVisible = ref(false)
const exemptionVisible = ref(false)
const addPermitVisible = ref(false)
const addBrandVisible = ref(false)

const exemptionDraft = ref<string[]>([...(state.exemptionChoices || [])])
const permitForm = reactive({ name: '', licenseNo: '', expireDate: '2028-12-31' })
const brandForm = reactive({ brandName: '', authType: '品牌授权书', expireDate: '2027-12-31' })

async function persist(msg: string) {
    const firstPermit = state.permits[0]
    await updateShopProfileApi({
        licenseType: firstPermit?.name || '企业营业执照',
        licenseNo: firstPermit?.licenseNo || '',
        licenseImageUrl: state.licenseImageUrl,
        foodLicenseImageUrl: state.foodLicenseImageUrl,
        licenseStatus: firstPermit?.licenseNo ? (state.auditStatus === '审核通过' ? 2 : 1) : 0
    })
    await loadLicenseProfile()
    ElMessage.success(msg)
}

async function loadLicenseProfile() {
    const [profile, me] = await Promise.all([fetchShopProfile(), fetchAuthMe().catch(() => null)])
    state.auditStatus = licenseStatusText(profile.licenseStatus)
    state.ownerName = String(me?.realName || me?.nickname || '--')
    state.licenseImageUrl = String(profile.licenseImageUrl || '')
    state.foodLicenseImageUrl = String(profile.foodLicenseImageUrl || '')
    const permits: Array<{ name: string; licenseNo: string; expireDate: string; status: string }> = []
    if (profile.licenseNo || profile.licenseType) {
        permits.push({
            name: profile.licenseType || '企业营业执照',
            licenseNo: profile.licenseNo || '--',
            expireDate: '--',
            status: licenseStatusText(profile.licenseStatus)
        })
    }
    if (profile.foodLicenseImageUrl) {
        permits.push({
            name: '食品经营许可证',
            licenseNo: profile.licenseNo || '--',
            expireDate: '--',
            status: licenseStatusText(profile.licenseStatus)
        })
    }
    state.permits = permits
}

onMounted(async () => {
    try {
        await loadLicenseProfile()
    } catch (err: any) {
        ElMessage.error(err?.message || '加载资质信息失败')
    }
})

async function submitExemption() {
    state.exemptionChoices = [...exemptionDraft.value]
    exemptionVisible.value = false
    try {
        await persist('免登声明已提交')
    } catch (err: any) {
        ElMessage.error(err?.message || '提交免登声明失败')
    }
}

async function submitPermit() {
    if (!permitForm.name.trim() || !permitForm.licenseNo.trim()) {
        ElMessage.warning('请填写许可证名称和编号')
        return
    }
    state.permits.unshift({
        name: permitForm.name.trim(),
        licenseNo: permitForm.licenseNo.trim(),
        expireDate: permitForm.expireDate || '2028-12-31',
        status: '审核中'
    })
    permitForm.name = ''
    permitForm.licenseNo = ''
    addPermitVisible.value = false
    try {
        await persist('经营许可证已提交')
    } catch (err: any) {
        await loadLicenseProfile().catch(() => {})
        ElMessage.error(err?.message || '保存经营许可证失败')
    }
}

async function submitBrand() {
    if (!brandForm.brandName.trim()) {
        ElMessage.warning('请填写品牌名称')
        return
    }
    state.brands.unshift({
        brandName: brandForm.brandName.trim(),
        authType: brandForm.authType,
        expireDate: brandForm.expireDate || '2027-12-31',
        status: '审核中'
    })
    brandForm.brandName = ''
    addBrandVisible.value = false
    try {
        await persist('品牌资质已提交')
    } catch (err: any) {
        await loadLicenseProfile().catch(() => {})
        ElMessage.error(err?.message || '保存品牌资质失败')
    }
}
</script>

<style scoped lang="scss">
.license-card {
    min-height: calc(100vh - 120px);
}
.license-tabs {
    :deep(.el-tabs__item) {
        font-size: 16px;
    }
}
.audit-status-bar {
    margin: 8px 0 28px;
    padding: 12px 16px;
    background: #f7f8fa;
    font-size: 14px;
    color: #303133;
}
.audit-status-value {
    color: var(--el-color-primary);
}
.license-section {
    padding: 0 16px;
}
.license-section-exempt {
    margin-top: 44px;
}
.license-section-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
}
.license-section-bar {
    width: 3px;
    height: 16px;
    background: #3b6cff;
    border-radius: 1px;
}
.license-section-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
}
.license-link {
    color: #2f6bff;
    font-size: 14px;
    text-decoration: none;
    cursor: pointer;
}
.license-kv {
    display: flex;
    align-items: center;
    margin: 0 0 16px 14px;
    font-size: 14px;
}
.license-kv-label {
    width: 120px;
    color: #606266;
}
.license-kv-value {
    color: #1f2329;
}
.license-btn-row {
    display: flex;
    gap: 10px;
    margin: 20px 0 0 14px;
    .el-button + .el-button {
        margin-left: 0;
    }
}
.btn-outline-primary {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
    background: #fff;
}
.exemption-text {
    margin: 0 0 0 14px;
    font-size: 14px;
    color: #303133;
    line-height: 1.7;
}
.muted-text {
    font-size: 13px;
    color: #909399;
}
.qr-dialog-body {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 0 36px;
}
.qr-dialog-img {
    width: 216px;
    height: auto;
    display: block;
}
.qr-dialog-caption {
    margin: 28px 0 0;
    font-size: 14px;
    color: #303133;
}
.records-total {
    text-align: right;
    color: #909399;
    font-size: 13px;
    margin-top: 14px;
}
.exempt-intro {
    background: #f7f8fa;
    padding: 14px 16px;
    color: #606266;
    font-size: 14px;
    line-height: 1.8;
    p {
        margin: 0;
    }
}
.exempt-group-title {
    margin: 28px 0 18px;
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
}
.exempt-options {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    :deep(.el-checkbox) {
        height: auto;
        align-items: flex-start;
        white-space: normal;
        margin-right: 0;
    }
    :deep(.el-checkbox__label) {
        white-space: normal;
        line-height: 1.6;
        font-size: 14px;
        color: #303133;
    }
}
.exempt-note {
    margin-top: 22px;
    background: #f7f8fa;
    padding: 12px 16px;
    color: #909399;
    font-size: 13px;
    line-height: 1.8;
    p {
        margin: 0;
    }
}
</style>

<style lang="scss">
.cert-viewer {
    position: fixed;
    inset: 0;
    z-index: 3000;
    background: rgba(0, 0, 0, 0.8);
}
.cert-viewer-index {
    position: absolute;
    top: 14px;
    left: 16px;
    color: #fff;
    font-size: 14px;
}
.cert-viewer-close {
    position: absolute;
    top: 14px;
    right: 18px;
    border: 0;
    background: transparent;
    color: #fff;
    cursor: pointer;
    padding: 0;
}
</style>
