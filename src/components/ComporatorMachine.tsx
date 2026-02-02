import { useMemo, useState } from "react";
import type { Item } from "../entities/Item";
import type { Relation } from "../entities/Relation";
import { getTwoRandomItems } from "../utils/getTwoRandomItems";
import { Comporator } from "./Сomparator";

interface Props {
  list: Item[];
  relations: Relation[];
  onCreate: (relation: Relation) => void;
}

export const ComporatorMachine: React.FC<Props> = (props) => {
  const [count, setCount] = useState(0);

  const [item1, item2] = useMemo(
    () => getTwoRandomItems(props.list, props.relations),
    [props.list, props.relations, count],
  );

  const handleCompare = (relation: Relation) => {
    props.onCreate(relation);
    setCount((prevCount) => prevCount + 1);
  };

  const handleSkip = () => {
    setCount((prevCount) => prevCount + 1);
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
