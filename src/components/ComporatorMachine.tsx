import { useState } from "react";
import type { Item } from "../entities/Item";
import type { Relation } from "../entities/Relation";
import { getTwoRandomItems } from "../utils/getTwoRandomItems";
import { Comporator } from "./Сomparator";

interface Props {
  list: Item[];
  onCreate: (relation: Relation) => void;
}

export const ComporatorMachine: React.FC<Props> = (props) => {
  const [[item1, item2], setItems] = useState(getTwoRandomItems(props.list));

  const handleCompare = (relation: Relation) => {
    props.onCreate(relation);
    setItems(getTwoRandomItems(props.list));
  };

  const handleSkip = () => {
    setItems(getTwoRandomItems(props.list));
  };

  return (
    <Comporator
      item1={item1}
      item2={item2}
      onCompare={handleCompare}
      onSkip={handleSkip}
    />
  );
};
