import type { Relation } from "../entities/Relation";

export const garbageRelations = (
  itemId: string,
  relations: Relation[],
): Relation[] =>
  relations.filter(
    (relation) => relation.item1Id !== itemId && relation.item2Id !== itemId,
  );
