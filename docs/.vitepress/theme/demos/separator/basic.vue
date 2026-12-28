<script setup lang="ts">
import { Separator } from '@myghf/ui'
</script>

<template>
  <div class="grid max-w-xl gap-4">
    <div class="space-y-3">
      <p class="text-sm text-foreground">Cardiology referrals</p>
      <Separator />
      <p class="text-sm text-muted">A horizontal hairline divider between sections.</p>
    </div>

    <div class="flex items-center gap-4 text-sm">
      <span class="font-mono text-muted">128 ADMISSIONS</span>
      <Separator orientation="vertical" class="h-5" />
      <span class="font-mono text-muted">96 RESPONSES</span>
      <Separator orientation="vertical" class="h-5" />
      <span class="font-mono text-muted">4.8 AVG</span>
    </div>
  </div>
</template>
