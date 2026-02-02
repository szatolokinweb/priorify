import type { Item } from "../entities/Item";
import type { Relation } from "../entities/Relation";
import type { Graph } from "./Graph";

export const sortList = (
  list: Item[],
  relations: Relation[],
  graph: Graph<Item>,
): Item[] => {
  graph.vertexes = list.map((item) => ({
    id: item.id,
    data: item,
  }));

  graph.edges = relations.map((relation) => ({
    id: `${relation.item1Id}:${relation.item2Id}`,
    vertex1Id: relation.item1Id,
    vertex2Id: relation.item2Id,
    value: {
      "<": -1,
      "=": 0,
      ">": 1,
    }[relation.value],
  }));

  console.log(graph.weights);

  return graph.vertexes
    .slice()
    .sort(
      (vertex1, vertex2) =>
        (graph.weights.get(vertex1.id) ?? 0) -
        (graph.weights.get(vertex2.id) ?? 0),
    )
    .map((vertex) => vertex.data);
};
