

<template>
    <div id="two">
        <label for="r1">修改颜色</label>
        <input type="checkbox" v-model="use" id="r1">
        <br><br>
        <div v-bind:class="{'calss1': use}">
            v-bind:class 指令
        </div>
    </div>
</template>

<script>
export default {
    name: 'Two',
    data() {
        return {
            use: false
        }
    }
}
</script>

<style scoped>
#two {
    padding: 20px;
}

.calss1 {
    color: red;
    font-weight: bold;
}
</style>