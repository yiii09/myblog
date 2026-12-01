<script setup lang="ts">
import SiteHeader from '../../components/SiteHeader.vue'
</script>

<template>
  <div class="min-h-screen bg-paper">
    <SiteHeader />
    <main class="mx-auto max-w-3xl px-4 py-16">
      <div class="rounded-2xl border border-stone-200 bg-white p-8 sm:p-12">
        <p class="text-xs tracking-widest text-accent">ABOUT</p>
        <h1 class="mt-3 text-3xl font-semibold text-ink">关于我</h1>
        <div class="mt-8 space-y-5 text-[15px] leading-8 text-stone-700">
          <p>你好，我是这个站点的博主。这里是我记录读书心得的地方。</p>
          <p>
            一本书读完，感触总会慢慢淡去。写下来，才能在很久以后回头看见当时的自己是怎么想的。
            这个站点就是为此而建——把散落的笔记按书归档，留下一份可以翻阅的阅读轨迹。
          </p>
          <p>如果你也在读同一本书，希望这里的某段文字能与你产生一点共鸣。</p>
        </div>
        <div class="mt-10 border-t border-stone-100 pt-6 text-xs text-stone-400">
          阅记 · 用文字留住读过的书
        </div>
      </div>
    </main>
  </div>
</template>
