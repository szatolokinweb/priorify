import type { Relation } from "../entities/Relation";

export const checkIsSameRelations = (
  relation1: Relation,
  relation2: Relation,
): boolean =>
  (relation1.item1Id === relation2.item1Id &&
    relation1.item2Id === relation2.item2Id) ||
  (relation1.item1Id === relation2.item2Id &&
    relation1.item2Id === relation2.item1Id);
