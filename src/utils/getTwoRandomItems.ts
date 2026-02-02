import type { Item } from "../entities/Item";
import { getRandomIndex } from "./getRandomIndex";

export const getTwoRandomItems = (items: Item[]): [Item, Item] => {
  const index1 = getRandomIndex(items.length);

  let index2 = getRandomIndex(items.length);
  while (index2 === index1) {
    index2 = getRandomIndex(items.length);
  }

  return [items[index1], items[index2]];
};
