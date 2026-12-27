<script setup lang="ts">
import { Button, TooltipHint } from '@myghf/ui'
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <TooltipHint text="Save and close the record" side="top">
      <Button size="sm">Save</Button>
    </TooltipHint>
    <TooltipHint text="Discard unsaved changes" side="bottom" :delay="150">
      <Button size="sm" variant="outline">Discard</Button>
    </TooltipHint>
  </div>
</template>
