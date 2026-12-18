<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-06 21:12:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-16 12:35:48
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-page style="height: 100%" class="flex flex-center">
    <q-card style="width: 60vw; min-width: 300px" :flat="!$q.screen.gt.xs">
      <q-card-section :horizontal="$q.screen.gt.xs">
        <!-- horizontal=true make col inactive -->
        <q-card-section class="col-8">
          <!-- horizontal true make col doesn't works -->
          <LottiePlayer animation-link="json/working-on-laptop.json" />
        </q-card-section>
        <q-card-section class="col-4" align="center">
          <div style="height: 100%" class="column justify-center">
            <div class="text-h3 q-ma-md text-primary">
              {{ $t('S.APP_NAME') }}
            </div>
            <QFormLogin />
            <div class="bg-language q-mt-md q-mb-md">
              <SelectLanguage />
            </div>
          </div>
        </q-card-section>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup vapor>
import LottiePlayer from '@/components/Lottie/LottiePlayer.vue'
import QFormLogin from '@/components/QForm/QFormLogin.vue'
import SelectLanguage from '@/components/QSelect/QSelectLanguage.vue'
</script>

<style lang="scss" scoped>
.bg-language {
  background: linear-gradient(to right, $secondary, $primary);
  transition: all 0.3s ease-in-out;
  background-size: 200% auto;
}
</style>
