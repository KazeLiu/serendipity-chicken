<script setup>
import {computed} from 'vue';
import {useRoute} from 'vue-router';
import {menuTree} from '@/constant/menuTree.js';
import router from "@/router/index.js";

const route = useRoute();

const dish = computed(() => {
  const dishName = route.query.name;
  if (!dishName) {
    return null;
  }
  return menuTree.find(item => item.name === dishName);
});

// 创建一个包含所有复合材料名称的集合，方便快速查找
const compositeNames = computed(() => {
  if (!dish.value || !dish.value.composites) {
    return new Set();
  }
  const names = dish.value.composites.flatMap(composite => Object.keys(composite));
  return new Set(names);
});

// 一个小函数，用来判断某个原料是不是复合材料
const isCompositeIngredient = (ingredientName) => {
  return compositeNames.value.has(ingredientName);
};


// 用来高亮数字和单位
const highlightMeasurements = (text) => {
  if (!text) return '';
  // 正则表达式，用来寻找数字(包括小数)和它们后面跟着的常见单位
  const regex = /(\d+(\.\d+)?\s*(?:g|kg|ml|l|勺|克|千克|毫升|升|分钟|小时|秒|袋|盒|段))/g;
  // 将找到的匹配项包裹在一个 strong 标签里，并用 Tailwind CSS 添加样式
  return text.replace(regex, (match) => {
    return `<strong class="tw-text-deep-purple-500 tw-font-semibold">${match}</strong>`;
  });
};

function back() {
  router.back();
}
</script>

<template>
  <v-container>
    <div v-if="dish">
      <v-card>
        <v-card-title>
          <div class="flex justify-space-between align-center w-100">
            <div>{{ dish.name }}</div>
            <v-icon start icon="mdi-arrow-u-left-top" size="20" @click="back"/>
          </div>
        </v-card-title>
        <v-card-subtitle>
          <div class="flex gap-4 justify-start">
            <v-chip class="cursor-default" color="teal" text-color="white" prepend-icon="mdi-silverware-fork-knife">
              {{ dish.flavor }}
            </v-chip>
            <v-chip class="cursor-default" color="orange" text-color="white" prepend-icon="mdi-account-group">
              {{ dish.servings }} 份
            </v-chip>
            <v-chip class="cursor-default" color="blue" text-color="white" prepend-icon="mdi-chef-hat">
              {{ dish.cookingMethod }}
            </v-chip>
            <v-chip class="cursor-default" color="grey" prepend-icon="mdi-tag-outline">{{ dish.type }}</v-chip>
          </div>
        </v-card-subtitle>
        <v-divider class="my-3"></v-divider>
        <v-card-text>
          <div class="text-xl flex flex-wrap gap-4">
            <v-chip
                v-for="ingredient in dish.ingredients"
                :key="ingredient"
                :color="isCompositeIngredient(ingredient) ? 'cyan-darken-1' : 'primary'"
            >
              <v-tooltip text="复合材料" location="bottom" v-if="isCompositeIngredient(ingredient)">
                <template v-slot:activator="{ props }">
                  <v-icon start icon="mdi-beaker-outline"></v-icon>
                  <span v-bind="props" class="cursor-default"> {{ ingredient }}</span>
                </template>
              </v-tooltip>
              <span class="cursor-default" v-else>{{ ingredient }}</span>
            </v-chip>
          </div>
          <v-divider class="my-3" v-if="dish.composites?.length"></v-divider>
          <v-expansion-panels class="w-2/3" v-if="dish.composites?.length">
            <v-expansion-panel
                title="复合材料列表">
              <v-expansion-panel-text>
                <div class="flex flex-column gap-2">
                  <v-card v-for="(composite, index) in dish.composites" :key="index">
                    <v-card-text v-for="(items, name) in composite" :key="name"
                                 class="flex flex-nowrap align-center gap-6">
                      <p class="tw-font-bold tw-mb-2">{{ name }}:</p>
                      <div class="flex flex-nowrap align-center gap-4">
                        <v-chip class="cursor-default" v-for="item in items" :key="item" size="small" variant="tonal"
                                color="secondary">
                          {{ item }}
                        </v-chip>
                      </div>
                    </v-card-text>
                  </v-card>
                </div>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
          <v-divider class="my-3"></v-divider>
          <v-timeline side="end" align="start" truncate-line="both" class="justify-start">
            <v-timeline-item
                v-for="(process,index) in dish.process"
                :key="index"
                size="small"
                dot-color="#673AB7"
            >
              <div class="tw-text-base tw-text-gray-800 tw-leading-relaxed flex flex-wrap flex-column justify-start">
                <strong class="tw-font-semibold tw-text-gray-900 text-left">步骤 {{ index + 1 }}:</strong>
                <span class="flex flex-wrap mt-2" v-html="highlightMeasurements(process)"></span>
              </div>
            </v-timeline-item>
          </v-timeline>

        </v-card-text>
      </v-card>
    </div>

    <div v-else class="tw-text-center tw-mt-16">
      <v-icon size="64" color="grey-lighten-1">mdi-magnify-remove-outline</v-icon>
      <h2 class="tw-mt-4 tw-text-2xl tw-text-gray-500">未找到菜品</h2>
      <p class="tw-text-gray-400">请检查URL中的菜名是否正确, 或返回首页重新搜索。</p>
      <v-btn to="/" color="primary" class="tw-mt-6">返回首页</v-btn>
    </div>
  </v-container>
</template>
<style scoped lang="scss">
$card-item-align-items: flex-start;
</style>