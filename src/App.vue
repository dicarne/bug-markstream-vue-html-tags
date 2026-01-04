<script setup lang="ts">
import MarkdownRender, { getMarkdown, parseMarkdownToStructure } from 'markstream-vue'
import { ref, onMounted, watch } from 'vue'

const buffer = ref(`<new-question>A</new-question>
<sub-question>
B
</sub-question>

<sub-question>
C
</sub-question>`)



</script>

<template>
  <MarkdownRender :content="buffer" :custom-html-tags="['new-question', 'sub-question']" custom-id="docs" />
</template>

<style scoped>
.chat-card {
  background-color: white;
}
</style>