import { ref, computed } from 'vue';
import type { Item, ItemList } from '@/types';

interface UseSelectionOptions {
  maxSelections?: number;
  allowMultiple?: boolean;
}

export function useSelection(options: UseSelectionOptions = {}) {
  const {
    maxSelections = 6,
    allowMultiple = true
  } = options;

  const selectedItems = ref<ItemList>([]);
  const selectedSingleItem = ref<Item | null>(null);

  // Computed
  const selectedCount = computed(() => selectedItems.value.length);
  const hasReachedLimit = computed(() => selectedCount.value >= maxSelections);
  const isEmpty = computed(() => selectedCount.value === 0 && !selectedSingleItem.value);

  // Methods
  const toggleItem = (item: Item): void => {
    if (!allowMultiple) {
      selectedSingleItem.value = item;
      return;
    }

    const index = selectedItems.value.findIndex(i => i.id === item.id);

    if (index > -1) {
      selectedItems.value.splice(index, 1);
    } else if (!hasReachedLimit.value) {
      selectedItems.value.push({ ...item });
    }
  };

  const removeItem = (id: number): void => {
    if (allowMultiple) {
      selectedItems.value = selectedItems.value.filter(item => item.id !== id);
    } else {
      selectedSingleItem.value = null;
    }
  };

  const clearSelection = (): void => {
    selectedItems.value = [];
    selectedSingleItem.value = null;
  };

  const isSelected = (id: number): boolean => {
    if (allowMultiple) {
      return selectedItems.value.some(item => item.id === id);
    }
    return selectedSingleItem.value?.id === id;
  };

  return {
    // State
    selectedItems,
    selectedSingleItem,

    // Computed
    selectedCount,
    hasReachedLimit,
    isEmpty,

    // Methods
    toggleItem,
    removeItem,
    clearSelection,
    isSelected,
  };
}