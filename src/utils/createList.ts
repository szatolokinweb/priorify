import type { List } from "../entities/List";
import { generateId } from "./generateId";

export const createList = (name: string): List => ({
  id: generateId(),
  name,
  items: [],
});
