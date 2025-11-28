
<template>

    <div id="seven" v-bind:class="classObject">
        
        
        2323
        <button id="no" v-on:click="greet">greet</button>
    </div>

   



</template>

<script>
    export default {
        name:"six",
        data(){
            return {
                isActive:true,
                error: {
                    value:true,
                    type:'fatal'
                }
            }
        },
        computed:{
            classObject:function(){
                return {
                    base:true,
                    active:this.isActive && !this.error.value,
                    'text-danger':this.error.value && this.error.type==='fatal'
                }
            }
        },
        methods:{
            greet:function(event){
                alert('hello');
                console.log(event);
                if(event){
                    alert(event.target.tagName);
                    alert(event.target.id);
                }
            }
        }
    }




</script>

<style>
    .base {
        width: 100px;
        height: 100px;
    }

    .active {
        background: green;
    }

    .text-danger {
        background: red;
    }

</style>