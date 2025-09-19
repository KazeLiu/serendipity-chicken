<script setup>
// 这个布局组件比较简单，暂时不需要逻辑代码
</script>

<template>
  <v-app>
    <v-app-bar app color="white" flat class="px-6">
      <div>LOGO</div>
      <div class="flex align-center ml-4">
        <v-btn text to="/">首页</v-btn>
        <v-btn text to="/dishFromCategory">看菜点菜</v-btn>
        <v-btn text to="/ingredientFinder">材料做菜</v-btn>
        <!--        <v-btn text to="/ingredientFinder">料理方式</v-btn>-->
      </div>

      <v-spacer></v-spacer>

      <v-btn
          icon
          href="https://github.com/KazeLiu/serendipity-chicken"
          target="_blank"
          title="查看项目源码"
      >
        <v-icon>mdi-github</v-icon>
      </v-btn>
    </v-app-bar>
    <div style="height: calc(100vh - 64px);margin-top: 64px;">
      <router-view/>
    </div>
  </v-app>
</template>

<style scoped>
/* Vuetify 3 的 flat app-bar 默认没有边框，我们手动加一个淡淡的边框会更好看 */

.v-app {
  display: flex;
  flex-direction: column;
  height: 100vh;
}


.v-app-bar {
  border-bottom: 1px solid #e0e0e0 !important;
}

</style>
