<script setup>
import {ref} from 'vue';
import {menuTree} from '@/constant/menuTree.js';
import router from "@/router/index.js";

// 用来绑定搜索框的输入内容
const searchQuery = ref('');
const shuffled = [...menuTree].filter(x => x.type === '正餐菜品类').sort(() => 0.5 - Math.random());
const showCardList = shuffled.slice(0, 6);
const menuTitleList = menuTree.map(x => x.name);

function toDetail(item) {
  router.push({
    path: '/detail',
    query: {
      name: item.name
    }
  })
}
</script>

<template>
  <div class="flex flex-column gap-4 pa-8">
    <div class="text-3xl">
      通过菜单找菜
    </div>
    <div class="w-100">
      <v-combobox
          label="现在开始做菜？"
          class="max-w-3/4 text-center ma-auto"
          placeholder="输入菜名开始搜索..."
          autofocus
          autocomplete
          :items="menuTitleList"
          @click=""
          v-model="searchQuery"
      >
      </v-combobox>
    </div>

    <div class="grid grid-cols-2 gap-6">
      <v-card v-for="item in showCardList" class="cursor-pointer" hover @click="toDetail(item)">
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
                dot-color="#673AB7"
            >
              <v-alert class="text-left">
                {{ process }}
              </v-alert>
            </v-timeline-item>
          </v-timeline>
        </v-card-text>
      </v-card>
    </div>
  </div>
</template>

<style scoped>
/* 如果需要为这个组件添加特定样式，可以写在这里 */
</style>
