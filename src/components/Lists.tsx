import type { List } from "../entities/List";
import { NewListForm } from "./NewListForm";

interface Props {
  lists: List[];
  onChange: (lists: List[]) => void;
}

export const Lists: React.FC<Props> = ({ lists, onChange }) => {
  const handleListCreate = (list: List) => {
    onChange([...lists, list]);
  };

  return (
    <div>
      <NewListForm onCreate={handleListCreate} />
    </div>
  );
};
