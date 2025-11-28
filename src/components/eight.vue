
<template>

    <div id="eight">
        <p>input 元素</p>

        <input v-model="message" placeholder="编辑我.."/>
        <p>this message is: {{ message }}</p>
        <p>textarea element:</p>
        <p style="white-space:pre">{{ message2 }}</p>

        <textarea v-model="message2" placeholder="多行文本输入....">
        
        </textarea>

    </div>

</template>

<script>
    export default {
        data(){
            return {
                message:'guoguo',
                message2:"guoguo2"
            }
        }
    }
</script>