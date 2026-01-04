<script setup lang="ts">
import { useCustomTag } from './useCustomTag';

import { onUnmounted } from 'vue';

const attrs = useCustomTag()

</script>
<template>
    <div style="border-color: red; border-width: 2px; border-style: dotted;">{{ attrs.node.content }}</div>
</template>