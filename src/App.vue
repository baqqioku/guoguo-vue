<script>
import one from './components/one.vue'
import two from './components/two.vue'
import three from './components/three.vue'
import six from './components/six.vue'
import eight from './components/eight.vue'
import night from './components/night.vue'
import ten from './components/ten.vue'
import eleven from './components/eleven.vue'
import twelve from './components/twelve.vue'
import thirteen from './components/thirteen.vue'

export default {
  name: 'App',
  components: {
    one,
    two,
    three,
    six,
    eight,
    night,
    ten,
    eleven,
    twelve,
    thirteen
  }
}
</script>

<template>
  <div id="app">
    <h1>Vue App Test</h1>
    <p>If you see this, Vue is working!</p>
    
    <one msg="You did it!" />
    <!-- <two />
    <three/>
    <six/>
    <eight/>
    <night/>
    <ten/> -->
    <eleven/>
    <twelve/>
    <thirteen/>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
