import type { Relation } from "../entities/Relation";
import { checkIsSameRelations } from "./checkIsSameRelations";

export const addRelation = (
  relation: Relation,
  relations: Relation[],
): Relation[] => {
  return relations
    .filter(
      (currentRelation) => !checkIsSameRelations(currentRelation, relation),
    )
    .concat(relation);
};
