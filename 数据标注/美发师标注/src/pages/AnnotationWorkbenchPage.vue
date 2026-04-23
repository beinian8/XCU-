<template>
  <section class="page-stack">
    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>标注任务信息</h3>
          <p class="text-muted">任务ID：{{ workbenchTask.id }} ｜ {{ workbenchTask.title }}</p>
        </div>
        <div class="header-pill">完成度：{{ completionRate }}%</div>
      </div>
    </article>

    <div class="two-column-layout">
      <article class="card-card sticky-sample-panel">
        <div class="card-head">
          <h3>样本展示区</h3>
        </div>

        <div class="photo-grid">
          <figure v-for="photo in workbenchPhotos" :key="photo.angle" class="photo-card">
            <img :src="photo.src" :alt="photo.angle" />
            <figcaption>{{ photo.angle }}</figcaption>
          </figure>
        </div>

        <div class="example-card">
          <h4>标注示例参考</h4>
          <p>{{ workbenchTask.sampleHint }}</p>
        </div>
      </article>

      <article class="card-card">
        <div class="card-head">
          <h3>标注操作区</h3>
        </div>

        <div class="form-section">
          <h4>最适合（3项）</h4>
          <div v-for="(row, idx) in form.best" :key="`best-${idx}`" class="form-row-card">
            <label>
              最适合-{{ idx + 1 }} 发型
              <select v-model="row.style">
                <option value="">请选择发型</option>
                <option v-for="style in hairstyleLibrary" :key="`best-${idx}-${style}`" :value="style">
                  {{ style }}
                </option>
              </select>
            </label>
            <label>
              选择理由
              <textarea
                v-model="row.reason"
                rows="3"
                placeholder="请填写该发型为何适合该用户脸型与轮廓。"
              ></textarea>
            </label>
          </div>
        </div>

        <div class="form-section">
          <h4>最不适合（3项）</h4>
          <div v-for="(row, idx) in form.worst" :key="`worst-${idx}`" class="form-row-card">
            <label>
              最不适合-{{ idx + 1 }} 发型
              <select v-model="row.style">
                <option value="">请选择发型</option>
                <option v-for="style in hairstyleLibrary" :key="`worst-${idx}-${style}`" :value="style">
                  {{ style }}
                </option>
              </select>
            </label>
            <label>
              选择理由
              <textarea
                v-model="row.reason"
                rows="3"
                placeholder="请填写该发型不适合的原因，如会放大脸型短板。"
              ></textarea>
            </label>
          </div>
        </div>

        <div class="action-row">
          <button class="btn btn-plain" @click="saveDraft">保存草稿</button>
          <button class="btn btn-primary" @click="submitAnnotation">提交标注</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { hairstyleLibrary, workbenchPhotos, workbenchTask } from '../mock/data'

const createRows = () => Array.from({ length: 3 }, () => ({ style: '', reason: '' }))

const form = reactive({
  best: createRows(),
  worst: createRows()
})

const filledCount = computed(() => {
  const rows = [...form.best, ...form.worst]
  return rows.filter((item) => item.style && item.reason.trim()).length
})

const completionRate = computed(() => Math.round((filledCount.value / 6) * 100))

const saveDraft = () => {
  window.alert('草稿已保存')
}

const submitAnnotation = () => {
  if (filledCount.value < 6) {
    window.alert('请先完整填写 6 条标注及理由后再提交')
    return
  }
  window.alert('标注已提交')
}
</script>
