<!-- <script>
export default {
  name: 'TodoOptionsAPI',
  data() {
    return {
      newTask: '',
      tasks: [],
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim()) {
        this.tasks.push({ text: this.newTask, done: false })
        this.newTask = ''
      }
    },
    toggleTask(index) {
      this.tasks[index].done = !this.tasks[index].done
    },
    removeTask(index) {
      this.tasks.splice(index, 1)
    },
  },
}
</script>

<template>
  <div class="todo-app">
    <h2>My To-Do List: Using options API</h2>
    <input v-model="newTask" @keyup.enter="addTask" placeholder="Add a task" />
    <ul>
      <li v-for="(task, index) in tasks" :key="index">
        <span :class="{ done: task.done }" @click="toggleTask(index)">
          {{ task.text }}
        </span>
        <button @click="removeTask(index)">Del</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.todo-app {
  max-width: 400px;
  margin: auto;
  font-family: sans-serif;
  color: green;
}
input {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  color: green;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.done {
  text-decoration: line-through;
  color: gray;
  cursor: pointer;
}
button {
  background: none;
  border: none;
  color: red;
  cursor: pointer;
  border: red 1px solid;
}
</style> -->
<script setup lang="ts">
import { ref } from 'vue'

const message = ref('')
const message_long = ref('')
const checked = ref(false)
const checkedNames = ref([])
</script>

<template>
  <main>
    <p>Message is: {{ message }}{{ message_long }}</p>
    <input v-model="message" placeholder="edit me" />
    <textarea v-model="message_long"></textarea>
    <input type="checkbox" id="checkbox" v-model="checked" />
    <label for="checkbox">{{ checked }}</label>
    <div>Checked names: {{ checkedNames }}</div>

    <input type="checkbox" id="jack" value="Jack" v-model="checkedNames" />
    <label for="jack">Jack</label>

    <input type="checkbox" id="john" value="John" v-model="checkedNames" />
    <label for="john">John</label>

    <input type="checkbox" id="mike" value="Mike" v-model="checkedNames" />
    <label for="mike">Mike</label>
  </main>
</template>

<style>
main {
  color: green;
}
</style>
