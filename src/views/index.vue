<template>

  <div
      class="h-100 flex flex-col items-center justify-center"
  >
    <!-- 大标题 -->
    <h1 class="animate-text text-4xl md:text-6xl font-bold text-gray-800 mb-4">
      鸡缘巧合
    </h1>

    <!-- 小标题 -->
    <p class="animate-text text-lg md:text-2xl text-gray-600 mb-10 text-center">
      吃厌了预制菜？看看冰箱里的材料，跟着老乡鸡一起做！
    </p>

    <!-- 按钮区 -->
    <div class="flex flex-col md:flex-row gap-4 w-full max-w-md">
      <v-btn
          variant="flat"
          class="flex-1 rounded-xl text-lg bg-deep-purple text-white rounded-pill"
          to="/dishFromCategory"
      >
        按菜名找菜
      </v-btn>
      <v-btn
          variant="flat"
          class="flex-1 rounded-xl text-lg bg-pink lighten-2 text-white rounded-pill"
          to="/ingredientFinder"
      >
        按原料找菜
      </v-btn>
    </div>
  </div>
</template>

<script setup>
// 不需要特别逻辑，路由跳转交给 Vue Router 即可
</script>

<style scoped>
.animate-text {
  background: linear-gradient(
      270deg,
      #ff9a9e,
      #fad0c4,
      #fbc2eb,
      #a1c4fd,
      #c2e9fb
  );
  background-size: 1000% 1000%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 20s ease infinite;
}

@keyframes gradientFlow {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
</style>
