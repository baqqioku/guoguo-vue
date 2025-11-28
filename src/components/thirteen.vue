
<template>

    <div id="thirteen" style="border:4px solid red; padding:8px;">
        <p style="color:red; font-weight:bold; margin:0 0 8px">DEBUG: thirteen component rendered</p>
        <form id="thirteen-1" v-cloak>
            <h1>Services</h1>
            <ul>
                <li v-for="service in services" :key="service.name" @click="toggleActive(service)" :class="{ 'active': service.active }">
                    {{ service.name }} <span>{{ formatCurrency(service.price) }}</span>
                </li>
            </ul>

            <div class="total">
                Total: <span>{{ formatCurrency(total) }}</span>
            </div>
        </form>

    </div>


</template>

<script>
    export default {
        name: 'thirteen',
        data(){
            return {
                services:[
                    { name: 'Web Development', price: 300, active: true },
                    { name: 'Design', price: 400, active: false },
                    { name: 'Integration', price: 250, active: false },
                    { name: 'Training', price: 220, active: false }
                ]
            }
        },
        computed: {
            total() {
                return this.services.reduce((sum, s) => sum + (s.active ? s.price : 0), 0)
            }
        },
        mounted() {
            console.log('thirteen mounted', this.services)
        },
        methods: {
            toggleActive(s) {
                s.active = !s.active
            },
            formatCurrency(value) {
                // simple formatter; consider Intl.NumberFormat for i18n
                return '$' + Number(value).toFixed(2)
            }
        }
    }

</script>

<style>


 /*-------------------------
    	订单表单
    --------------------------*/

    form{
    	background-color: #61a1bc;
    	border-radius: 2px;
    	box-shadow: 0 1px 1px #ccc;
    	width: 400px;
    	padding: 35px 60px;
    	margin: 50px auto;
    }

    form h1{
    	color:#fff;
    	font-size:64px;
    	font-family:'Cookie', cursive;
    	font-weight: normal;
    	line-height:1;
    	text-shadow:0 3px 0 rgba(0,0,0,0.1);
    }

    form ul{
    	list-style:none;
    	color:#fff;
    	font-size:20px;
    	font-weight:bold;
    	text-align: left;
    	margin:20px 0 15px;
    }

    form ul li{
    	padding:20px 30px;
    	background-color:#e35885;
    	margin-bottom:8px;
    	box-shadow:0 1px 1px rgba(0,0,0,0.1);
    	cursor:pointer;
    }

    form ul li span{
    	float:right;
    }

    form ul li.active{
    	background-color:#8ec16d;
    }

    div.total{
    	border-top:1px solid rgba(255,255,255,0.5);
    	padding:15px 30px;
    	font-size:20px;
    	font-weight:bold;
    	text-align: left;
    	color:#fff;
    }

    div.total span{
    	float:right;
    }
</style>