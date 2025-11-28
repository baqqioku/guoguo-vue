
<template>
    <div id="eleven">
        <nav v-bind:class="{ active: active === 'home' }" @click.prevent>
            <a href="#" class="home" @click="makeActive('home')">home</a>
            <a href="#" class="projects" @click="makeActive('projects')">projects</a>
            <a href="#" class="services" @click="makeActive('services')">services</a>
            <a href="#" class="contact" @click="makeActive('contact')">contact</a>
        </nav>
        <p>您选择了{{active }}菜单</p>
    </div>
</template>

<script>
export default {
    name: 'eleven',
    data() {
        return {
            active: 'home'
        }
    },
    methods: {
        makeActive(item) {
            this.active = item
        }
    }
}
</script>