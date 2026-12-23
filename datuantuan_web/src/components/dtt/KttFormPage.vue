<template>
  <div class="dtt-page ktt-form-page">
    <div class="ktt-page-header">
      <h2 class="ktt-page-title">{{ pageTitle }}</h2>
      <div class="ktt-page-header-actions">
        <slot name="header-actions" />
      </div>
    </div>

    <el-tabs
      v-if="effectiveTabs.length > 0"
      v-model="activeTab"
      class="ktt-tabs"
      @tab-change="(t) => emit('tab-change', String(t))"
    >
      <el-tab-pane v-for="tab in effectiveTabs" :key="tab" :label="tab" :name="tab" />
    </el-tabs>

    <el-card shadow="never" class="ktt-form-card">
      <el-form :model="formModel" label-width="140px" class="ktt-form-body">
        <slot name="form-fields" :model="formModel">
          <template v-if="effectiveFields.length > 0">
            <el-form-item
              v-for="field in effectiveFields"
              :key="field.key"
              :label="field.label"
              :required="field.required"
            >
              <el-switch v-if="field.type === 'switch'" v-model="formModel[field.key]" />
              <el-input
                v-else-if="field.type === 'textarea'"
                v-model="formModel[field.key]"
                type="textarea"
                :rows="3"
                :placeholder="field.placeholder || `请输入${field.label}`"
                style="max-width: 480px"
              />
              <el-select
                v-else-if="field.type === 'select'"
                v-model="formModel[field.key]"
                :placeholder="field.placeholder || `请选择${field.label}`"
                style="width: 300px"
              >
                <el-option
                  v-for="opt in field.options || []"
                  :key="String(opt.value)"
                  :label="opt.label"
                  :value="opt.value"
                />
              </el-select>
              <el-input
                v-else
                v-model="formModel[field.key]"
                :placeholder="field.placeholder || `请输入${field.label}`"
                style="max-width: 420px"
              />
            </el-form-item>
          </template>
          <el-empty v-else :description="`${pageTitle}配置项已按规格挂载，可直接通过 #form-fields 插槽补全业务字段`" />
        </slot>

        <el-form-item v-if="!hideFooter" class="ktt-form-actions">
          <slot name="form-actions" :save="handleSave" :reset="handleCancel">
            <el-button type="primary" @click="handleSave">{{ saveText }}</el-button>
            <el-button @click="handleCancel">取消</el-button>
          </slot>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { KttFormFieldSpec, KttPageSpec } from '@/types/kttSpec'
import { getKttSpec } from '@/ktt-specs/loader'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const props = withDefaults(defineProps<{
  specKey?: string
  spec?: KttPageSpec
  title?: string
  tabs?: string[]
  fields?: KttFormFieldSpec[]
  initialData?: Record<string, any>
  saveText?: string
  hideFooter?: boolean
}>(), {
  saveText: '保存设置',
  hideFooter: false
})

const emit = defineEmits<{
  (e: 'save', model: Record<string, any>): void
  (e: 'cancel'): void
  (e: 'tab-change', tab: string): void
}>()

const resolvedSpec = computed<KttPageSpec | undefined>(() => {
  if (props.spec) return props.spec
  if (props.specKey) return getKttSpec(props.specKey)
  return undefined
})

const pageTitle = computed(() => props.title || resolvedSpec.value?.title || '配置页')
const effectiveTabs = computed(() => props.tabs ?? resolvedSpec.value?.tabs ?? [])
const effectiveFields = computed(() => props.fields ?? resolvedSpec.value?.formFields ?? [])
const activeTab = ref(effectiveTabs.value[0] || '')

const storageKey = computed(() => `ktt_form_${resolvedSpec.value?.key || 'default'}`)
const formModel = reactive<Record<string, any>>({})

function initModel() {
  const defaults: Record<string, any> = { ...(props.initialData || {}) }
  for (const f of effectiveFields.value) {
    if (!(f.key in defaults)) {
      defaults[f.key] = f.defaultValue ?? (f.type === 'switch' ? false : '')
    }
  }
  const saved = loadMockData<Record<string, any>>(storageKey.value, defaults)
  for (const k of Object.keys(formModel)) delete formModel[k]
  Object.assign(formModel, defaults, saved)
}

watch([storageKey, effectiveFields], initModel, { immediate: true })

function handleSave() {
  saveMockData(storageKey.value, { ...formModel })
  emit('save', { ...formModel })
  ElMessage.success('设置已保存')
}

function handleCancel() {
  initModel()
  emit('cancel')
  ElMessage.info('已恢复为上次保存的值')
}

defineExpose({ formModel, handleSave, handleCancel })
</script>

<style scoped lang="scss">
.ktt-form-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ktt-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.ktt-page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}
.ktt-tabs {
  background: #fff;
  padding: 0 16px;
  border-radius: 6px;
  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}
.ktt-form-card {
  border-radius: 6px;
  border: 1px solid #ebeef5;
}
.ktt-form-body {
  max-width: 780px;
  padding-top: 8px;
}
.ktt-form-actions {
  margin-top: 16px;
}
</style>