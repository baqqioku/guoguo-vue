
<template>
    <div id="one">
        <img src="../assets/logo.svg"></img>
        <hello :msg="msg"></hello>
    </div>
</template>

<script>

    export default {
        name: 'one',
        components:{
            Hello
        },
        props: {
            msg: {
                type: String,
                default: 'Hello Vue'
            }
        }
    }
</script>

<style>
    #one {
        font-family: 'Avenir', Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    margin-top: 60px;
    }
</style>