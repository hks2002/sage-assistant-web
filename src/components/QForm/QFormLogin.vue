<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-04-03 21:11:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-10 21:37:32
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-form>
    <q-banner dense style="min-height: 100px" class="bg-white text-red text-subtitle1">
      {{ $t('VAR_HOLD', { VAR_HOLD: loginMessage }) }}
    </q-banner>

    <q-input
      v-model="form.username"
      bottom-slots
      autocomplete="username"
      input-class="text-primary"
      standout="bg-teal text-white"
      :dense="false"
      :label="$t('S.LOGIN_NAME_NOTE')"
      @keyup.enter="doLogin"
    >
      <template #prepend>
        <q-icon name="person" />
      </template>
    </q-input>

    <q-input
      v-model="form.password"
      clearable
      bottom-slots
      class="login-input"
      input-class="text-primary"
      standout="bg-teal text-white"
      autocomplete="current-password"
      :dense="false"
      :label="$t('S.PASSWORD')"
      :type="isPwd ? 'password' : 'text'"
      @keyup.enter="doLogin"
    >
      <template #prepend>
        <q-icon name="key" />
      </template>
      <template #append>
        <q-icon class="cursor-pointer" :name="isPwd ? 'disabled_visible' : 'visibility'" @click="isPwd = !isPwd" />
      </template>
    </q-input>

    <q-btn
      unelevated
      text-color="white"
      style="font-size: large"
      class="login-btn bg-login-card-input"
      :dense="false"
      :loading="loading"
      @click="doLogin"
    >
      {{ $t('S.LOGIN') }}
    </q-btn>
  </q-form>
</template>

<script setup vapor>
import { useQuasar } from 'quasar'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { axiosGet, axiosPost } from '@/assets/axiosActions'
import { isEmail } from '@/assets/rules'
import { t } from '@/i18n/i18n'
import { useUserInfoStore } from '@/stores/UserInfoStore'

// common vars
const $q = useQuasar()
const router = useRouter()
const userInfoStore = useUserInfoStore()

// form vars
const form = reactive({
  username: '',
  password: ''
})
const isPwd = ref(true)
const loading = ref(false)
const loginMessage = ref('')

onMounted(() => {
  userInfoStore.$reset()
})

const doLogin = async () => {
  if (isEmail(form.username) === true) {
    $q.dialog({
      title: t('S.TIPS'),
      message: t('S.LOGIN_NAME_NOTE'),
      html: true,
      ok: {
        label: t('S.OK'),
        color: 'primary'
      }
    })
    return
  }

  const auth = { username: form.username, password: form.password }

  axiosPost('/sa-api/user/login', {}, auth)
    .then(val => {
      userInfoStore.userInfo = val.data

      // now get permission
      axiosGet('/sa-api/user/permission', {}, auth)
        .then(val2 => {
          userInfoStore.setPermissions(val2.data)
          router.push({ name: 'HomePage' })
          return
        })
        .catch(resp => {
          userInfoStore.$reset()
          if (resp.msg) {
            loginMessage.value = resp.msg
          } else {
            loginMessage.value = t('S.OOPS')
          }
        })
      return
    })
    .catch(resp => {
      userInfoStore.$reset()
      if (resp.msg) {
        loginMessage.value = resp.msg
      } else {
        loginMessage.value = t('S.OOPS')
      }
    })
    .finally(() => {
      loading.value = false
    })
}
</script>

<style lang="scss" scoped>
.login-btn {
  font-size: large;
  margin-top: 0px;
  margin-bottom: 20px;
  width: 100%;
}

.bg-login-card-input {
  background: linear-gradient(to right, $secondary, $primary);
  transition: all 0.3s ease-in-out;
  background-size: 200% auto;
}

.bg-login-card-input:hover {
  background-position: right center;
  box-shadow: 0 12px 20px -11px rgba(0, 0, 0, 0.7);
}
</style>
