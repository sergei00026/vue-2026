<template>
  <div
      class="item-card"
      :class="{
      'item-card--selected': selected,
      'item-card--empty': empty
    }"
      @click="handleClick"
      @keydown.enter="handleClick"
      @keydown.space="handleClick"
      role="button"
      tabindex="0"
      :aria-pressed="selected"
      :aria-label="empty ? 'Empty slot' : name"
  >
    <span v-if="empty" class="item-card__empty-text">
      Empty
    </span>
    <span v-else class="item-card__name">
      {{ name }}
    </span>
  </div>
<!--  some changes-->
</template>

<script setup lang="ts">

interface Props {
  name: string;
  selected?: boolean;
  empty?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  empty: false
});

const emit = defineEmits<{
  click: [];
}>();

const handleClick = () => {
  if (!props.empty) {
    emit('click');
  }
};
</script>

<style scoped>
.item-card {
  padding: 12px 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: white;
  user-select: none;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-card:hover:not(.item-card--empty) {
  border-color: #2196f3;
  background-color: #e3f2fd;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.2);
}

.item-card--selected {
  border-color: #4caf50;
  background-color: #f0f8f0;
  font-weight: 600;
  color: #2e7d32;
}

.item-card--selected:hover {
  border-color: #388e3c;
  background-color: #e8f5e9;
}

.item-card--empty {
  border-color: #e0e0e0;
  background-color: #fafafa;
  color: #9e9e9e;
  cursor: default;
}

.item-card__name {
  font-size: 14px;
  line-height: 1.4;
}

.item-card__empty-text {
  font-size: 13px;
  color: #bdbdbd;
  font-style: italic;
}

.item-card:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3);
}
</style>