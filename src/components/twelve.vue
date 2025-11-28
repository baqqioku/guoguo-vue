<template>
    <div id="twelve" v-cloak v-on:click="hideTooltip">

        <h1 :class="titleClass">Make me red</h1>

        <div class="tooltip" v-on:click.stop v-if="show_tooltip">
            <input type="text" v-model="text_content"></input>
        </div>
        <p v-on:click.stop="toggleTooltip">{{text_content }}</p>

        <input type="text" ref="input"/>
        <button @click="focusInput">Focus</button>

        
    </div>



</template>


<script setup>
import { ref } from 'vue'

const titleClass = ref('title')
const input = ref(null)

const show_tooltip = ref(false)
const text_content = ref('点我，并编辑内容')

const focusInput = () => {
  input.value?.focus()
}

const hideTooltip = () => {
  show_tooltip.value = false
}

const toggleTooltip = () => {
  show_tooltip.value = !show_tooltip.value
}
</script>

<style>
    .title {
        color: red;
    }
</style>