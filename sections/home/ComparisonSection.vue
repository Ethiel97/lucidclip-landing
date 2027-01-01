<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {comparison} = landingContent
</script>

<template>
  <section id="comparison" class="wrap pb-20 sm:pb-32">
    <div class="border-t border-line pt-20 sm:pt-28">
      <SectionTitle :title="comparison.headline"/>

      <table class="mt-12 w-full border-collapse text-left">
        <caption class="sr-only">{{ comparison.headline }}</caption>
        <thead>
          <tr class="border-b-2 border-ink align-bottom">
            <th
              v-for="(column, index) in comparison.columns"
              :key="column.label"
              scope="col"
              class="pb-3 text-sm font-bold sm:text-base"
              :class="index ? 'w-[17%] px-1 text-center' : ''"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in comparison.rows" :key="row.title" class="border-b border-line">
            <th scope="row" class="py-3.5 pr-3 font-semibold">{{ row.title }}</th>
            <td v-for="(value, index) in row.values" :key="index" class="text-center" :class="{'bg-tint': index === 0}">
              <span v-if="value === 'soon'" class="text-sm font-bold text-iris">Soon</span>
              <template v-else>
                <UIcon
                  :name="value === 'yes' ? 'i-lucide-check' : 'i-lucide-minus'"
                  class="inline-block size-5 align-middle"
                  :class="value === 'no' ? 'text-soft' : index === 0 ? 'text-iris' : 'text-ink'"
                />
                <span class="sr-only">{{ value === 'yes' ? 'Yes' : 'No' }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
      <p class="mt-4 text-sm text-soft">{{ comparison.footnote }}</p>

      <NuxtLink :to="comparison.cta.href" class="btn btn-iris mt-8">{{ comparison.cta.label }}</NuxtLink>
    </div>
  </section>
</template>
