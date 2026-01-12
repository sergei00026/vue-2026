<template>
  <div class="app">

    <header class="app-header">
      <h1 class="app-title">Item Selector</h1>
      <div class="app-stats">
        <span class="stat-item">
          Selected: {{ selectedUserItemsCount }}/6
        </span>
        <span class="stat-item">
          Available: {{ selectedAvailableItem ? '1/1' : '0/1' }}
        </span>
      </div>
    </header>

    <!-- Main Content -->
    <main class="app-main">

      <section class="section section--top">
        <!-- User Selected Items -->
        <div class="panel">
          <h2 class="panel-title">
            Your Selected Items
            <span class="panel-subtitle">
              ({{ selectedUserItemsCount }} of 6)
            </span>
          </h2>
          <div class="selected-grid">
            <ItemCard
                v-for="item in selectedUserItems"
                :key="`selected-${item.id}`"
                :name="item.name"
                selected
                @click="removeUserItem(item.id)"
            />
            <ItemCard
                v-for="n in emptyUserSlots"
                :key="`empty-${n}`"
                name=""
                empty
            />
          </div>
        </div>


        <div class="panel">
          <h2 class="panel-title">
            Selected Available Item
          </h2>
          <div class="selected-single">
            <ItemCard
                v-if="selectedAvailableItem"
                :name="selectedAvailableItem.name"
                selected
                @click="clearAvailableSelection"
            />
            <ItemCard
                v-else
                name=""
                empty
            />
          </div>
        </div>
      </section>


      <section class="section section--bottom">

        <div class="panel">
          <h2 class="panel-title">
            Your Items
            <span class="panel-subtitle">
              ({{ userItems.length }} total)
            </span>
          </h2>
          <div class="items-grid">
            <ItemCard
                v-for="item in userItems"
                :key="`user-${item.id}`"
                :name="item.name"
                :selected="isUserItemSelected(item.id)"
                @click="toggleUserItem(item)"
            />
          </div>
        </div>

        <!-- Available Items -->
        <div class="panel">
          <h2 class="panel-title">
            Available Items
            <span class="panel-subtitle">
              ({{ availableItems.length }} total)
            </span>
          </h2>
          <div class="items-grid">
            <ItemCard
                v-for="item in availableItems"
                :key="`available-${item.id}`"
                :name="item.name"
                :selected="isAvailableItemSelected(item.id)"
                @click="selectAvailableItem(item)"
            />
          </div>
        </div>
      </section>
    </main>


    <footer class="app-footer">
      <div class="footer-info">
        <p class="footer-text">
          Select up to 6 items from "Your Items" and 1 item from "Available Items"
        </p>
      </div>
      <div class="footer-actions">
        <button
            class="btn btn--secondary"
            @click="resetSelection"
            :disabled="!hasSelections"
        >
          Reset All
        </button>
        <button
            class="btn btn--primary"
            @click="confirmSelection"
            :disabled="!isSelectionValid"
        >
          Confirm Selection
        </button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import ItemCard from './components/ItemCard.vue';
import type { Item, ItemList } from './types';

// Constants
const MAX_USER_SELECTIONS = 6;

// Data
const userItems = ref<ItemList>([
  { id: 1, name: "Shoes 1" },
  { id: 2, name: "Shoes 2" },
  { id: 3, name: "Shoes 3" },
  { id: 4, name: "Shoes 4" },
  { id: 5, name: "T-shirt 1" },
  { id: 6, name: "T-shirt 2" },
  { id: 7, name: "T-shirt 3" },
  { id: 8, name: "T-shirt 4" }
]);

const availableItems = ref<ItemList>([
  { id: 11, name: "Jacket 1" },
  { id: 12, name: "Jacket 2" },
  { id: 13, name: "Jacket 3" },
  { id: 14, name: "Jacket 4" },
  { id: 15, name: "Hoodie 1" },
  { id: 16, name: "Hoodie 2" },
  { id: 17, name: "Hoodie 3" },
  { id: 18, name: "Hoodie 4" }
]);

// State
const selectedUserItems = ref<ItemList>([]);
const selectedAvailableItem = ref<Item | null>(null);

// Computed Properties
const selectedUserItemsCount = computed(() => selectedUserItems.value.length);
const emptyUserSlots = computed(() => MAX_USER_SELECTIONS - selectedUserItemsCount.value);

const isUserItemSelected = computed(() => (id: number): boolean => {
  return selectedUserItems.value.some(item => item.id === id);
});

const isAvailableItemSelected = computed(() => (id: number): boolean => {
  return selectedAvailableItem.value?.id === id;
});

const hasSelections = computed(() => {
  return selectedUserItemsCount.value > 0 || selectedAvailableItem.value !== null;
});

const isSelectionValid = computed(() => {
  return selectedUserItemsCount.value <= MAX_USER_SELECTIONS;
});

const isMaxUserItemsSelected = computed(() => {
  return selectedUserItemsCount.value >= MAX_USER_SELECTIONS;
});

// Methods
const toggleUserItem = (item: Item): void => {
  const itemIndex = selectedUserItems.value.findIndex(i => i.id === item.id);

  if (itemIndex > -1) {
    // Remove if already selected
    selectedUserItems.value.splice(itemIndex, 1);
  } else {
    // Add if not reached limit
    if (!isMaxUserItemsSelected.value) {
      selectedUserItems.value.push({ ...item });
    } else {
      alert(`Maximum ${MAX_USER_SELECTIONS} items can be selected!`);
    }
  }
};

const selectAvailableItem = (item: Item): void => {
  selectedAvailableItem.value = { ...item };
};

const removeUserItem = (id: number): void => {
  selectedUserItems.value = selectedUserItems.value.filter(item => item.id !== id);
};

const clearAvailableSelection = (): void => {
  selectedAvailableItem.value = null;
};

const resetSelection = (): void => {
  selectedUserItems.value = [];
  selectedAvailableItem.value = null;
};

const confirmSelection = (): void => {
  const userItemsNames = selectedUserItems.value.map(item => item.name).join(', ');
  const availableItemName = selectedAvailableItem.value?.name || 'None';

  alert(`Selection confirmed!\n\nYour Items: ${userItemsNames}\nAvailable Item: ${availableItemName}`);


  console.log('Selected User Items:', selectedUserItems.value);
  console.log('Selected Available Item:', selectedAvailableItem.value);
};
</script>

<style scoped>
/* Base Styles */
.app {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  max-width: 100%;
  margin: 0 auto;
  padding: 24px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 32px;
  background-color: #f8fafc;
  color: #334155;
}

/* Header */
.app-header {
  text-align: center;
  padding-bottom: 24px;
  border-bottom: 2px solid #e2e8f0;
}

.app-title {
  margin: 0 0 12px 0;
  font-size: 32px;
  font-weight: 700;
  color: #1e293b;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.app-stats {
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 16px;
}

.stat-item {
  padding: 8px 16px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  font-weight: 500;
}

/* Main Content */
.app-main {
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex: 1;
}

.section {
  display: grid;
  gap: 24px;
}

.section--top {
  flex: 0 0 auto;
}

.section--bottom {
  flex: 1;
}

@media (min-width: 768px) {
  .section {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Panels */
.panel {
  flex: 1;
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.3s ease;
}

.panel:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.panel-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
  display: flex;
  align-items: center;
  gap: 8px;
}

.panel-subtitle {
  font-size: 14px;
  font-weight: normal;
  color: #64748b;
}

/* Grids */
.selected-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;
}

.selected-single {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;
}

@media (max-width: 1024px) {
  .items-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .selected-grid,
  .items-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .selected-grid,
  .items-grid {
    grid-template-columns: 1fr;
  }
}

/* Footer */
.app-footer {
  padding-top: 24px;
  border-top: 2px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.footer-info {
  text-align: center;
}

.footer-text {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.5;
}

.footer-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
}

.btn--primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.btn--secondary {
  background: white;
  color: #64748b;
  border: 1px solid #e2e8f0;
}

.btn--secondary:hover:not(:disabled) {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #475569;
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.app-main > * {
  animation: fadeIn 0.4s ease-out;
}
</style>