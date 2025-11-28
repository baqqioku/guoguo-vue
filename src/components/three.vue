<template>
    <div id="app">
        <p v-if="seen">现在你看到我了</p>
        <template v-if="ok">
            <h1>菜鸟教程</h1>
            <p>学的不仅是技术，更是梦想！</p>
            <p>哈哈哈，打字辛苦啊！！！</p>
        </template>
    </div>

    <div id="four">
        <div v-if="Math.random()>0.5">
            sorry
        </div>
        <div v-else>

            not sorry
        </div>
        
       <div v-if="type === 'a'">A</div>
        
       <div v-if="type=== 'b'"> B</div>

       <div v-if="type === 'c'"> C</div>

       <div v-else> not ABC</div>

    </div>

    <div id="five">
        <ol>
            <li v-for="site in sites" >
                {{ site.name }}
            </li>
        </ol>
    </div>

    <div id="six">

        <li v-for="(value, key) in guoguo">
            {{ key}} :{{ value}}
        </li>

        <div style="margin-top:8px">
            <input v-model="guoguo.name" placeholder="修改 guoguo 名称" />
            <button @click="incrementGuo">年龄 +1</button>
        </div>
    </div>   

    <div id="seven">
        <li v-for="(value,key,index) in guoguo">
            {{ index}} {{ key}} :{{ value}}
        </li>
    </div>
<!-- 
    <div id="eight">
        <ul>
            <li v-for="n in 10">
                {{ n }}
            </li>
        </ul>
    </div> -->
    

</template>


<script>

    export default {
        name:"three",
        data(){
            return {
                seen:false,
                ok:true,
                type:'c',
                sites:[
                    {name:"Runoob"},
                    {name:"Google"},
                    {name:"Taobao"}
                ],
                guoguo:{
                    name:"guoguo",
                    age:3,
                }
            }
        },
        methods: {
            incrementGuo(){
                this.guoguo.age++
            }
        },
        watch:{
            guoguo:{
                handler(newVal,oldVal){
                    console.log("guoguo changed from", oldVal,"to", newVal)
                },
                deep:true
            }
        }
    }
</script>

