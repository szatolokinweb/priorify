import type { Item } from "../entities/Item";
import type { Relation } from "../entities/Relation";

interface Props {
  item1: Item;
  item2: Item;
  onCompare: (relation: Relation) => void;
  onSkip: VoidFunction;
}

export const Comporator: React.FC<Props> = (props) => {
  const handleLessClick = () => {
    props.onCompare({
      item1Id: props.item1.id,
      item2Id: props.item2.id,
      value: "<",
    });
  };

  const handleMoreClick = () => {
    props.onCompare({
      item1Id: props.item1.id,
      item2Id: props.item2.id,
      value: ">",
    });
  };

  const handleEqualClick = () => {
    props.onCompare({
      item1Id: props.item1.id,
      item2Id: props.item2.id,
      value: "=",
    });
  };

  const handleSkipClick = () => {
    props.onSkip();
  };

  return (
    <div>
      <div>{props.item1.name}</div>
      <button onClick={handleLessClick}>&lt;</button>
      <button onClick={handleMoreClick}>&gt;</button>
      <button onClick={handleEqualClick}>=</button>
      <button onClick={handleSkipClick}>Skip</button>
      <div>{props.item2.name}</div>
    </div>
  );
};
