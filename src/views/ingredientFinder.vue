<script setup>
import {onMounted, reactive} from 'vue';
import {menuTree} from '@/constant/menuTree.js';
import router from "@/router/index.js";

// 用来绑定搜索框的输入内容;
const ingredientList = [...new Set(menuTree.flatMap(x => x.ingredients))];
const ingredientModel = reactive({
  showCardList: [],
  showCardDishList: [],
  init() {
    let shuffled = [...ingredientList].sort(() => 0.5 - Math.random());
    ingredientModel.getShowCardList(shuffled);
  },
  getShowCardList(shuffled) {
    ingredientModel.showCardList = shuffled.slice(0, 8).map(x => ({
      name: x,
      menu: menuTree.filter(y => y.ingredients.includes(x))
    }))
  },
  searchList: [],
  searchQuery(data) {
    ingredientModel.showCardDishList = menuTree.filter(recipe => data.every(requiredIngredient =>
        recipe.ingredients.includes(requiredIngredient)
    )) || [];
  }
})


function toDetail(item) {
  router.push({
    path: '/detail',
    query: {
      name: item.name
    }
  })
}

onMounted(ingredientModel.init)
</script>

<template>
  <div class="flex flex-column gap-4 pa-8">
    <div class="text-3xl">
      通过原料找菜
    </div>
    <!--    <v-btn><v-icon size="32" color="grey-lighten-1">mdi-atom-variant</v-icon>试试手气</v-btn>-->
    <!-- 搜索框区域 -->
    <div class="w-100">
      <v-combobox
          label="冰箱里面有什么？"
          class="max-w-3/4 text-center ma-auto"
          placeholder="输入食材开始搜索..."
          closable-chips
          clearable
          chips
          autocomplete
          v-model="ingredientModel.searchList"
          :items="ingredientList"
          multiple
          @update:modelValue="ingredientModel.searchQuery"
      >
      </v-combobox>
    </div>
    <div class="grid grid-cols-2 gap-6"
         v-if="ingredientModel.searchList.length===0">
      <v-card v-for="item in ingredientModel.showCardList" hover class="cursor-default">
        <v-card-item>
          <v-card-title>
            {{ item.name }}
          </v-card-title>
        </v-card-item>

        <v-card-text>
          <div class="flex justify-center gap-2 flex-wrap">
            <v-chip class="cursor-pointer bg-pink lighten-2" variant="flat" v-for="(menu) in item.menu"
                    @click="toDetail(menu)">
              {{ menu.name }}
            </v-chip>
          </div>
        </v-card-text>
      </v-card>
    </div>

    <div class="grid grid-cols-2 gap-6"
         v-else-if="ingredientModel.searchList.length > 0  && ingredientModel.showCardDishList?.length">
      <v-card v-for="item in ingredientModel.showCardDishList" class="cursor-pointer" hover @click="toDetail(item)">
        <v-card-item>
          <v-card-title>
            {{ item.name }}
          </v-card-title>

          <v-card-subtitle>
            {{ item.ingredients.join(',') }}
          </v-card-subtitle>
        </v-card-item>

        <v-card-text>
          <v-timeline side="end" truncate-line="both">
            <v-timeline-item
                v-for="(process,index) in item.process"
                :key="index"
                size="small"
                dot-color="#E91E63"
            >
              <v-alert class="text-left">
                {{ process }}
              </v-alert>
            </v-timeline-item>
          </v-timeline>
        </v-card-text>
      </v-card>
    </div>
    <div v-if-else="ingredientModel.searchList.length > 0">
      没有找到结果
    </div>
  </div>
</template>

<style scoped>
</style>
