<template>
  <div id="app">
    <header>
      <h1>🎉 欢迎来到 Guoguo Vue!</h1>
      <p>这是一个由 baqqioku 创建的 Vue.js 项目</p>
    </header>
    
    <main>
      <div class="counter-section">
        <h2>计数器示例</h2>
        <div class="counter">
          <button @click="decrement">-</button>
          <span class="count">{{ count }}</span>
          <button @click="increment">+</button>
        </div>
        <p>当前计数: {{ count }}</p>
      </div>
      
      <div class="features">
        <h2>项目特性</h2>
        <ul>
          <li>✅ Vue 3 Composition API</li>
          <li>✅ Vite 构建工具</li>
          <li>✅ 热重载开发</li>
          <li>✅ 现代化开发体验</li>
        </ul>
      </div>
    </main>
    
    <footer>
      <p>© 2024 baqqioku - Guoguo Vue Project</p>
    </footer>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'App',
  setup() {
    const count = ref(0)
    
    const increment = () => {
      count.value++
    }
    
    const decrement = () => {
      count.value--
    }
    
    return {
      count,
      increment,
      decrement
    }
  }
}
</script> 