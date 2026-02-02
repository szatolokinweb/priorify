import type { Item } from "../entities/Item";
import type { Relation } from "../entities/Relation";
import { getRandomIndex } from "./getRandomIndex";

const getTwoRandomRandomItems = (items: Item[]): [Item, Item] => {
  const index1 = getRandomIndex(items.length);

  let index2 = getRandomIndex(items.length);
  while (index2 === index1) {
    index2 = getRandomIndex(items.length);
  }

  return [items[index1], items[index2]];
};

export const getTwoRandomItems = (
  items: Item[],
  relations: Relation[],
): [Item, Item] => {
  let twoItems = getTwoRandomRandomItems(items);
  let count = 1;

  while (
    relations.some(
      (relation) =>
        (relation.item1Id === twoItems[0].id &&
          relation.item2Id === twoItems[1].id) ||
        (relation.item1Id === twoItems[1].id &&
          relation.item2Id === twoItems[0].id),
    ) &&
    count++ <= 10000
  ) {
    twoItems = getTwoRandomRandomItems(items);
  }

  return twoItems;
};
