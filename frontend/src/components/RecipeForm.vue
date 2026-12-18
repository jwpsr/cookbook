<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const title = ref('')
const ingredients = ref('')
const instructions = ref('')

function submit() {
  if (!title.value.trim()) return
  emit('add', {
    title: title.value.trim(),
    // One ingredient per line; ignore blank lines.
    ingredients: ingredients.value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    instructions: instructions.value.trim(),
  })
  title.value = ''
  ingredients.value = ''
  instructions.value = ''
}
</script>

<template>
  <form class="recipe-form" @submit.prevent="submit">
    <h2>Add a recipe</h2>
    <label>
      Title
      <input v-model="title" name="title" required />
    </label>
    <label>
      Ingredients <small>(one per line)</small>
      <textarea v-model="ingredients" name="ingredients" rows="4" />
    </label>
    <label>
      Instructions
      <textarea v-model="instructions" name="instructions" rows="4" />
    </label>
    <button type="submit">Add recipe</button>
  </form>
</template>

<style scoped>
.recipe-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: #fff;
  border: 1px solid #e6dfd4;
  border-radius: 8px;
}

h2 {
  margin: 0;
  font-size: 1.1rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-weight: 600;
}

small {
  font-weight: normal;
  color: #777;
}

input,
textarea {
  font: inherit;
  padding: 0.4rem 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  align-self: flex-start;
  padding: 0.5rem 1rem;
  background: #8a3b12;
  color: #fff;
  border: none;
  border-radius: 4px;
}
</style>
