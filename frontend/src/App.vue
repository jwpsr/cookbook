<script setup>
import { onMounted, ref } from 'vue'
import RecipeForm from './components/RecipeForm.vue'
import RecipeList from './components/RecipeList.vue'

// Recipes live only in memory for now: the list starts empty on every load.
const recipes = ref([])
const apiStatus = ref('checking…')

function addRecipe(recipe) {
  recipes.value.unshift({ id: crypto.randomUUID(), ...recipe })
}

function deleteRecipe(id) {
  recipes.value = recipes.value.filter((r) => r.id !== id)
}

onMounted(async () => {
  try {
    const res = await fetch('/api/health')
    const data = await res.json()
    apiStatus.value = data.status === 'ok' ? 'ok' : 'offline'
  } catch {
    apiStatus.value = 'offline'
  }
})
</script>

<template>
  <main class="container">
    <h1>Cookbook</h1>
    <RecipeForm @add="addRecipe" />
    <RecipeList :recipes="recipes" @delete="deleteRecipe" />
    <footer class="status">API: {{ apiStatus }}</footer>
  </main>
</template>

<style scoped>
.container {
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

h1 {
  margin-top: 0;
  color: #8a3b12;
}

.status {
  margin-top: 2rem;
  font-size: 0.85rem;
  color: #777;
}
</style>
