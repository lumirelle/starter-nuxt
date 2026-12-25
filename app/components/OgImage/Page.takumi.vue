<!-- This is port from https://github.com/npmx-dev/npmx.dev/blob/eafa727d13b1296938fb9f6d1ca0d8899f6bdf93/app/components/OgImage/Page.takumi.vue -->
<!-- Thanks to npmx.dev! -->

<script setup lang="ts">
const { title, description } = defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <OgLayout>
    <div class="flex h-full flex-col justify-center gap-12 px-15 py-12">
      <OgBrand :height="48" />

      <div v-if="title" class="flex max-w-full flex-col gap-3">
        <div
          class="font-mono text-5xl leading-none tracking-tighter lg:text-7xl"
          :style="{ lineClamp: 1, textOverflow: 'ellipsis' }"
        >
          {{ title }}
        </div>
      </div>

      <div
        v-if="description"
        class="pt-3 text-3xl opacity-70 lg:text-4xl"
        :style="{ lineClamp: 2, textOverflow: 'ellipsis' }"
      >
        {{ description }}
      </div>
    </div>
  </OgLayout>
</template>
