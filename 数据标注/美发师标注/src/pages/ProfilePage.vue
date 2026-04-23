<template>
  <section class="page-stack">
    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>个人信息</h3>
          <p class="text-muted">标注师账号与结算信息</p>
        </div>
      </div>

      <div class="profile-grid">
        <div class="profile-item">
          <p class="text-muted">用户ID</p>
          <p>{{ profile.userId }}</p>
        </div>
        <div class="profile-item">
          <p class="text-muted">姓名</p>
          <p>{{ profile.name }}</p>
        </div>
        <div class="profile-item">
          <p class="text-muted">角色</p>
          <p>{{ profile.role }}</p>
        </div>
        <div class="profile-item">
          <p class="text-muted">手机号</p>
          <p>{{ profile.phone }}</p>
        </div>
        <div class="profile-item">
          <p class="text-muted">城市</p>
          <p>{{ profile.city }}</p>
        </div>
      </div>
    </article>

    <div class="two-column-layout profile-layout">
      <article class="card-card">
        <div class="card-head">
          <h3>余额信息</h3>
        </div>

        <div class="money-grid">
          <div class="money-card earned">
            <p>可提现余额</p>
            <h4>¥{{ availableBalanceText }}</h4>
            <span>可直接提现到银行卡</span>
          </div>
          <div class="money-card frozen">
            <p>冻结金额</p>
            <h4>¥{{ frozenBalanceText }}</h4>
            <span>待审核任务对应收益</span>
          </div>
        </div>

        <div class="table-wrap profile-table-gap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>银行卡</th>
                <th>持卡人</th>
                <th>卡号</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="card in profile.bankCards" :key="card.id">
                <td>{{ card.bankName }}</td>
                <td>{{ card.cardHolder }}</td>
                <td>{{ card.cardNo }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="card-card decision-card">
        <div class="card-head">
          <h3>银行卡提现</h3>
        </div>

        <label>
          选择银行卡
          <select v-model="withdrawForm.cardId">
            <option value="">请选择银行卡</option>
            <option v-for="card in profile.bankCards" :key="card.id" :value="card.id">
              {{ card.bankName }}（{{ card.cardNo }}）
            </option>
          </select>
        </label>

        <label>
          提现金额（元）
          <input v-model="withdrawForm.amount" type="number" min="1" step="0.01" placeholder="请输入提现金额" />
        </label>

        <label>
          支付密码
          <input
            v-model="withdrawForm.password"
            type="password"
            maxlength="6"
            placeholder="输入6位数字密码"
          />
        </label>

        <div class="action-row">
          <button class="btn btn-primary" @click="submitWithdraw">发起提现</button>
        </div>
      </article>
    </div>

    <article class="card-card">
      <div class="card-head card-head-compact">
        <h3>提现记录</h3>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>流水号</th>
              <th>金额</th>
              <th>银行卡</th>
              <th>状态</th>
              <th>时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in withdrawHistory" :key="item.id">
              <td>{{ item.id }}</td>
              <td class="price-col">¥{{ formatMoney(item.amount) }}</td>
              <td>{{ item.bankName }}（{{ item.cardNo }}）</td>
              <td>{{ item.status }}</td>
              <td>{{ item.time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { profileDemo } from '../mock/data'

const profile = reactive({
  ...profileDemo,
  bankCards: [...profileDemo.bankCards]
})
const withdrawHistory = ref([...profile.withdrawHistory])

const withdrawForm = reactive({
  cardId: '',
  amount: '',
  password: ''
})

const availableBalanceText = computed(() => formatMoney(profile.availableBalance))
const frozenBalanceText = computed(() => formatMoney(profile.frozenBalance))

function submitWithdraw() {
  const amount = Number(withdrawForm.amount)

  if (!withdrawForm.cardId) {
    window.alert('请选择银行卡')
    return
  }

  if (!amount || amount <= 0) {
    window.alert('请输入正确的提现金额')
    return
  }

  if (amount > profile.availableBalance) {
    window.alert('提现金额不能超过可提现余额')
    return
  }

  if (!/^\d{6}$/.test(withdrawForm.password)) {
    window.alert('请输入6位数字支付密码')
    return
  }

  const card = profile.bankCards.find((item) => item.id === withdrawForm.cardId)
  if (!card) {
    window.alert('银行卡信息不存在')
    return
  }

  profile.availableBalance = Number((profile.availableBalance - amount).toFixed(2))

  const now = new Date()
  const id = `WD-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}-${String(withdrawHistory.value.length + 1).padStart(2, '0')}`

  withdrawHistory.value.unshift({
    id,
    amount,
    bankName: card.bankName,
    cardNo: card.cardNo,
    status: '处理中',
    time: formatDateTime(now)
  })

  withdrawForm.amount = ''
  withdrawForm.password = ''

  window.alert('提现申请已提交')
}

function formatDateTime(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d} ${h}:${min}`
}

function formatMoney(value) {
  return Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>
