<template>
  <div class="dtt-page">
    <el-card shadow="never">
      <div class="page-head">
        <h2 class="page-title">直播记录</h2>
        <div class="head-actions">
          <el-button @click="tutorialVisible = true">操作教程</el-button>
          <el-button type="primary" plain @click="obsDialogVisible = true">obs直播工具下载</el-button>
        </div>
      </div>

      <el-table :data="liveRows" border empty-text="暂无数据">
        <el-table-column prop="content" label="直播内容" min-width="260" />
        <el-table-column prop="stats" label="直播数据" min-width="240" />
        <el-table-column label="操作" width="160" fixed="right" align="center" />
      </el-table>
    </el-card>

    <el-dialog v-model="tutorialVisible" title="直播操作教程" width="520px">
      <ol class="guide-list">
        <li>在团长小程序端创建直播预告并绑定需要讲解的团购商品。</li>
        <li>复制开播推流地址与推流码，填入 OBS Studio 推流设置中。</li>
        <li>点击开始推流并在本页「直播记录」实时查看开播状态与成交数据。</li>
      </ol>
      <template #footer>
        <el-button type="primary" @click="tutorialVisible = false">我知道了</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="obsDialogVisible" title="obs直播工具下载" width="480px">
      <p class="obs-desc">
        推荐使用 OBS Studio 桌面端进行高清推流，支持 Windows / macOS 双平台。
      </p>
      <div class="obs-actions">
        <el-button type="primary" @click="ElMessage.success('已开始下载 Windows 版 OBS 直播工具')">Windows 64位下载</el-button>
        <el-button @click="ElMessage.success('已开始下载 macOS 版 OBS 直播工具')">macOS 版下载</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const liveRows = ref<Array<{ content: string; stats: string }>>([])
const tutorialVisible = ref(false)
const obsDialogVisible = ref(false)
</script>

<style scoped lang="scss">
.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}
.head-actions {
  display: flex;
  gap: 10px;
}
.guide-list {
  margin: 0;
  padding-left: 20px;
  line-height: 1.9;
  color: #374151;
}
.obs-desc {
  margin: 0 0 16px;
  font-size: 14px;
  color: #4b5563;
}
.obs-actions {
  display: flex;
  gap: 12px;
}
</style>
