<template>
    <div id="night">
        <p>单个复选框</p>
        <input type="checkbox" id="checkbox" v-model="checked" />
        <label for="checkbox">{{ checked }}</label>
        <p>多个复选框</p>
        <input type="checkbox" id="runoob" value="Runoob" v-model="checkedNames" />
        <label for="runoob">Runoob</label>
        <input type="checkbox" id="google" value="Google" v-model="checkedNames" />
        <label for="google">Google</label>
        <input type="checkbox" id="taobao" value="Taobao" v-model="checkedNames" />
        <label for="taobao">taobao</label>
        <br />
        <span>选择的值为: {{ checkedNames }}</span>
    </div>

    <div id="night1">
        <input type="radio" id="runoob1" value="Runoob1" v-model="picked" />
        <label for="runoob1">Runoob1</label>
        <br />

        <input type="radio" id="google1" value="Google1" v-model="picked" />
        <label for="google1">Google</label>
        <br />
        <span>选中的值: {{ picked }}</span>
        <br />

        <select v-model="selected" name="site">
            <option value="">选择一个网站</option>
            <option value="www.runoob.com">runoob</option>
            <option value="www.google.com">google</option>
        </select>

        <div id="output">选择的网站是: {{ selected }}</div>

        <h1>Hello app</h1>
        <p>
            <router-link to="/foo">Go to Foo</router-link>
            <router-link to="/bar">Go to Bar</router-link>
        </p>

        <router-view></router-view>
    </div>
</template>

<script>
export default {
    name: 'night',
    data() {
        return {
            checked: false,
            picked: 'Runoob1',
            checkedNames: [],
            selected: ''
        }
    }
}
</script>