
<template>
   
    <div id="ten">
        <h1>网站列表</h1>
        <div v-for="site in sites">
            {{ site.name }}
        </div>

        <div id="eleven">
            <p style="font-size:25px;">计算器：{{counter}}</p>
            <button @click="counter++" style="font-size:25px;">点我</button>
        </div>
    </div>


</template>

<script>
import axios from 'axios'

export default {
    name: 'ten',
    data() {
        return {
            sites: [],
            counter:1
        }
    },
    mounted() {
        axios
            .get('/api/try/ajax/json_demo.json')
            .then(response => {
                console.log(response.data)
                this.sites = response.data.sites
            })
            .catch(error => {
                console.error(error)
            })
    },
    watch: {
        counter(newVal, oldVal) {
            alert("计算器值的变化：" + oldVal + " 变为 " + newVal)
        }
    }
}
</script>