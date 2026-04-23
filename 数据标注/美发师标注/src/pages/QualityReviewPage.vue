<template>
  <section class="page-stack">
    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>质量审核工作台</h3>
          <p class="text-muted">查看标注提交详情并执行通过/驳回</p>
        </div>
        <label class="record-select-inline">
          当前记录
          <select v-model="selectedRecordId">
            <option v-for="record in reviewQueue" :key="record.recordId" :value="record.recordId">
              {{ record.recordId }} - {{ record.barber }}
            </option>
          </select>
        </label>
      </div>
    </article>

    <div class="two-column-layout" v-if="currentRecord">
      <article class="card-card">
        <div class="card-head">
          <div>
            <h3>提交详情</h3>
            <p class="text-muted">任务 {{ currentRecord.taskId }} ｜ 提交人 {{ currentRecord.barber }}</p>
          </div>
        </div>

        <div class="photo-grid">
          <figure v-for="photo in currentRecord.photos" :key="photo.angle" class="photo-card">
            <img :src="photo.src" :alt="photo.angle" />
            <figcaption>{{ photo.angle }}</figcaption>
          </figure>
        </div>

        <div class="review-block-grid">
          <div class="review-block">
            <h4>最适合</h4>
            <div v-for="item in currentRecord.best" :key="`best-${item.style}-${item.reason}`" class="review-row">
              <p class="row-title">{{ item.style }}</p>
              <p class="text-muted">{{ item.reason }}</p>
            </div>
          </div>

          <div class="review-block">
            <h4>最不适合</h4>
            <div
              v-for="item in currentRecord.worst"
              :key="`worst-${item.style}-${item.reason}`"
              class="review-row"
            >
              <p class="row-title">{{ item.style }}</p>
              <p class="text-muted">{{ item.reason }}</p>
            </div>
          </div>
        </div>
      </article>

      <article class="card-card decision-card">
        <div class="card-head">
          <h3>审核决策</h3>
        </div>

        <div class="decision-actions">
          <button
            class="btn"
            :class="decision === 'passed' ? 'btn-success' : 'btn-plain'"
            @click="setDecision('passed')"
          >
            通过
          </button>
          <button
            class="btn"
            :class="decision === 'rejected' ? 'btn-danger' : 'btn-plain'"
            @click="setDecision('rejected')"
          >
            驳回
          </button>
        </div>

        <p class="text-muted">当前决策：{{ decisionText }}</p>

        <label v-if="decision === 'rejected'">
          驳回原因
          <textarea
            v-model="rejectReason"
            rows="6"
            placeholder="请说明驳回原因，例如：推荐理由不足、发型适配逻辑不清晰等。"
          ></textarea>
        </label>

        <div class="action-row">
          <button class="btn btn-primary" @click="submitReview">提交审核结果</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { reviewQueue } from '../mock/data'

const selectedRecordId = ref(reviewQueue[0]?.recordId ?? '')
const decision = ref('')
const rejectReason = ref('')

const currentRecord = computed(() =>
  reviewQueue.find((item) => item.recordId === selectedRecordId.value)
)

const decisionText = computed(() => {
  if (decision.value === 'passed') return '通过'
  if (decision.value === 'rejected') return '驳回'
  return '未选择'
})

const setDecision = (value) => {
  decision.value = value
}

const submitReview = () => {
  if (!decision.value) {
    window.alert('请先选择通过或驳回')
    return
  }
  if (decision.value === 'rejected' && !rejectReason.value.trim()) {
    window.alert('驳回时请填写原因')
    return
  }
  window.alert('审核结果已提交')
}
</script>
