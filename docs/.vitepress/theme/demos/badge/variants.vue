<script setup lang="ts">
import { Badge } from '@myghf/ui'
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge>Default</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="outline">Outline</Badge>
    <Badge variant="success">Stable</Badge>
    <Badge variant="warning">Review</Badge>
    <Badge variant="info">Info</Badge>
    <Badge variant="destructive">Critical</Badge>
    <Badge variant="accent">Cardiology</Badge>
  </div>
</template>
