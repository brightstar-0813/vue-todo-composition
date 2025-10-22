<script setup lang="ts">
import { ref, computed } from 'vue'

interface Todo {
  id: number
  text: string
  completed: boolean
}

const newTodo = ref('')
const hideCompleted = ref(false)
const todos = ref<Todo[]>([])
const filteredTodos = computed(() => {
  return hideCompleted.value ? todos.value.filter((t) => !t.completed) : todos.value
})

function addTodo() {
  if (newTodo.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: newTodo.value,
      completed: false,
    })
    newTodo.value = ''
  }
}

function removeTodo(id: number) {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}
</script>

<template>
  <div class="todolist-wrapper">
    <h1>My Todo List: Using composition API</h1>
    <input class="add-todo" v-model="newTodo" @keyup.enter="addTodo" placeholder="Add a todo..." />
    <ul class="todos-wrapper">
      <li class="todo-wrapper" v-for="todo in filteredTodos" :key="todo.id">
        <label>
          <input type="checkbox" v-model="todo.completed" />
          <span :class="{ done: todo.completed }">{{ todo.text }}</span>
        </label>
        <button class="btn-del" @click="removeTodo(todo.id)">DEL</button>
      </li>
    </ul>
  </div>
  <div>
    <button class="btn-filter" @click="hideCompleted = !hideCompleted">
      {{ hideCompleted ? 'Show all' : 'Hide completed' }}
    </button>
  </div>
</template>

<style scoped>
.app {
  max-width: 500px;
  margin: auto;
  font-family: sans-serif;
}
.done {
  text-decoration: line-through;
  color: gray;
}

span {
  font-size: 1.5rem;
}
input[class='add-todo'] {
  border: 1px green solid;
  border-radius: 5px;
  padding: 1rem;
  font-size: large;
  color: green;
}

input[class='add-todo']::placeholder {
  color: rgb(107, 148, 107);
}

input[type='text'] {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
}

input[type='checkbox'] {
  margin-right: 1rem;
}

.todolist-wrapper {
  color: green;
}

.todo-wrapper {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}

.btn-del {
  border: 1px green solid;
  border-radius: 5px;
  color: green;
  padding: 0.5rem;
}

.btn-del:hover {
  border: 1px red solid;
  border-radius: 5px;
  color: red;
}

.btn-filter {
  margin-top: 1rem;
  border: 1px green solid;
  border-radius: 5px;
  color: green;
  padding: 0.5rem;
}

.btn-filter:hover {
  border: 1px green solid;
  border-radius: 5px;
  color: green;
  padding: 0.5rem;
  background-color: rgb(229, 229, 251);
}
</style>
