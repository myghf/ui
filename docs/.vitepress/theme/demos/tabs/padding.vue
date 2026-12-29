<script setup lang="ts">
import { ref } from 'vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@myghf/ui'

const tab = ref('overview')
</script>

<template>
  <Tabs v-model="tab" class="max-w-md">
    <TabsList>
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="labs">Labs</TabsTrigger>
    </TabsList>

    <TabsContent value="overview" :padding="true">
      <p class="text-sm text-muted">Overview panel with <code>padding</code> enabled.</p>
    </TabsContent>
    <TabsContent value="labs" :padding="true">
      <p class="text-sm text-muted">Labs panel with <code>padding</code> enabled.</p>
    </TabsContent>
  </Tabs>
</template>
