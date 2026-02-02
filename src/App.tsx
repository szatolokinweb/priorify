import { useEffect, useMemo, useRef, useState } from "react";
import { CreateItemForm } from "./components/CreateItemForm";
import type { Item } from "./entities/Item";
import { List } from "./components/List";
import type { Relation } from "./entities/Relation";
import { ComporatorMachine } from "./components/ComporatorMachine";
import { addRelation } from "./utils/addRelation";
import { garbageRelations } from "./utils/garbageRelations";
import { Graph } from "./utils/Graph";
import { sortList } from "./utils/sortList";
import "./App.css";

function App() {
  const graph = useRef<Graph<Item>>(
    new Graph({
      vertexes: [],
      edges: [],
    }),
  ).current;

  const [list, setList] = useState<Item[]>([]);
  const [relations, setRelations] = useState<Relation[]>([]);

  const preparedList = useMemo(
    () => sortList(list, relations, graph).reverse(),
    [list, relations],
  );

  // TODO: remove.
  useEffect(() => {
    console.log(list, relations);
  }, [list, relations]);

  const handleItemCreate = (item: Item) => {
    setList((prevList) => [...prevList, item]);
  };

  const handleItemDelete = (item: Item) => {
    setList((prevList) =>
      prevList.filter((currentItem) => currentItem !== item),
    );
    setRelations((prevRelations) => garbageRelations(item.id, prevRelations));
  };

  const handleRelationCreate = (relation: Relation) => {
    setRelations((prevRelations) => addRelation(relation, prevRelations));
  };

  const handleClearRelationsClick = () => {
    setRelations([]);
  };

  return (
    <div className="App">
      <CreateItemForm onCreate={handleItemCreate} />
      <List list={preparedList} onItemDelete={handleItemDelete} />
      {list.length > 1 ? (
        <ComporatorMachine
          list={list}
          relations={relations}
          onCreate={handleRelationCreate}
        />
      ) : null}
      {relations.length > 0 ? (
        <button onClick={handleClearRelationsClick}>Clear relations</button>
      ) : null}
    </div>
  );
}

export default App;
