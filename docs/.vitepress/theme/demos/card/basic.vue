<script setup lang="ts">
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@myghf/ui'
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <Card>
      <CardHeader>
        <CardTitle>Referral volumes</CardTitle>
        <CardDescription>Cardiology procedures this quarter.</CardDescription>
      </CardHeader>
      <CardContent class="text-sm text-muted">
        128 referrals completed across the cardiology service.
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">Export</Button>
        <Button size="sm">Open report</Button>
      </CardFooter>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Patient satisfaction</CardTitle>
        <CardDescription>Post-visit survey responses.</CardDescription>
      </CardHeader>
      <CardContent class="text-sm text-muted">
        4.8 / 5 average from 96 responses this month.
      </CardContent>
      <CardFooter>
        <Button variant="soft" size="sm">View details</Button>
      </CardFooter>
    </Card>
  </div>
</template>
