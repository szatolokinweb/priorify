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
  const [skipCount, setSkipCount] = useState(0);
  const [compareCount, setCompareCount] = useState(0);

  const [item1, item2] = useMemo(
    () => getTwoRandomItems(props.list, props.relations),
    [props.list, props.relations, skipCount, compareCount],
  );

  const handleCompare = (relation: Relation) => {
    props.onCreate(relation);
    setCompareCount((prevCount) => prevCount + 1);
  };

  const handleSkip = () => {
    setSkipCount((prevCount) => prevCount + 1);
  };

  const maxCompareCount = (() => {
    let result = 0;

    for (let i = 1; i < props.list.length; i++) {
      result += i;
    }

    return result;
  })();

  return (
    <div>
      <div>
        {Math.min(compareCount, maxCompareCount)} / {maxCompareCount}
      </div>
      <Comporator
        item1={item1}
        item2={item2}
        onCompare={handleCompare}
        onSkip={handleSkip}
      />
    </div>
  );
};
