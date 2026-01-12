export interface Item {
  id: number;
  name: string;
}

export type ItemList = Item[];

export interface SelectionState {
  selectedUserItems: Item[];
  selectedAvailableItem: Item | null;
}