<script setup>
defineProps({
  recipes: { type: Array, required: true },
})

const emit = defineEmits(['delete'])
</script>

<template>
  <section class="recipe-list">
    <p v-if="recipes.length === 0" class="empty">No recipes yet</p>
    <article v-for="recipe in recipes" :key="recipe.id" class="recipe">
      <header>
        <h3>{{ recipe.title }}</h3>
        <button type="button" @click="emit('delete', recipe.id)">Delete</button>
      </header>
      <ul v-if="recipe.ingredients.length">
        <li v-for="(item, i) in recipe.ingredients" :key="i">{{ item }}</li>
      </ul>
      <p v-if="recipe.instructions" class="instructions">{{ recipe.instructions }}</p>
    </article>
  </section>
</template>

<style scoped>
.recipe-list {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.empty {
  color: #777;
  font-style: italic;
}

.recipe {
  padding: 1rem;
  background: #fff;
  border: 1px solid #e6dfd4;
  border-radius: 8px;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

h3 {
  margin: 0;
}

header button {
  padding: 0.25rem 0.75rem;
  background: none;
  color: #a33;
  border: 1px solid #a33;
  border-radius: 4px;
}

.instructions {
  white-space: pre-line;
  margin-bottom: 0;
}
</style>
