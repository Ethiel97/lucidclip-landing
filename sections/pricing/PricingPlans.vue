<script setup lang="ts">
import type {PricingPlan} from '#shared/content/landing'
import {landingContent} from '#shared/content/landing'

const {plans} = landingContent.pricing
const annual = ref(false)

const findPlan = (name: string) => plans.items.find(plan => plan.name === name)
const visiblePlans = computed(() =>
  [findPlan('Free'), findPlan(annual.value ? 'Pro Annual' : 'Pro'), findPlan('Lifetime')]
    .filter((plan): plan is PricingPlan => !!plan)
)
const periods = [
  {label: 'Monthly', annual: false},
  {label: 'Yearly (−21%)', annual: true}
]
</script>

<template>
  <section id="plans" class="wrap py-20 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-8">
      <SectionTitle :title="plans.headline"/>
      <div class="flex rounded-xl border border-line p-1" role="group" aria-label="Billing period">
        <button
          v-for="period in periods"
          :key="period.label"
          type="button"
          class="min-h-11 cursor-pointer rounded-lg px-4 font-bold"
          :class="annual === period.annual ? 'bg-ink text-white' : 'text-soft hover:text-ink'"
          :aria-pressed="annual === period.annual"
          @click="annual = period.annual"
        >
          {{ period.label }}
        </button>
      </div>
    </div>

    <div class="mt-12 grid overflow-hidden rounded-3xl border border-line max-lg:divide-y lg:grid-cols-3 lg:divide-x divide-line">
      <article
        v-for="(plan, index) in visiblePlans"
        :key="index"
        class="flex flex-col p-7 sm:p-9"
        :class="{'bg-tint': index === 1}"
      >
        <h3 class="text-xl font-bold">{{ plan.name }}</h3>
        <p class="mt-3 flex items-baseline gap-2">
          <span class="text-5xl font-bold tracking-tight tabular-nums">{{ plan.price }}</span>
          <span class="text-soft">{{ plan.cadence }}</span>
        </p>
        <p class="mt-4 text-soft">{{ plan.description }}</p>
        <NuxtLink :to="plan.cta.href" class="btn mt-7" :class="index === 1 ? 'btn-iris' : 'btn-outline'">
          {{ plan.cta.label }}
          <span class="sr-only">({{ plan.name }})</span>
        </NuxtLink>
        <ul class="mt-7 space-y-3">
          <li
            v-for="feature in plan.features"
            :key="feature"
            class="flex gap-3"
            :class="{'font-bold': feature.endsWith(':')}"
          >
            <UIcon v-if="!feature.endsWith(':')" name="i-lucide-check" class="mt-1 size-4.5 shrink-0 text-iris"/>
            {{ feature }}
          </li>
        </ul>
      </article>
    </div>
    <p class="mt-6 text-soft">{{ plans.footnote }}</p>
  </section>
</template>
