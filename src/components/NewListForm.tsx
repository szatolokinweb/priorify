import type { List } from "../entities/List";
import "./NewListForm.css";

interface Props {
  onCreate: (list: List) => void;
}

export const NewListForm: React.FC<Props> = () => {
  return (
    <div className="NewListForm">
      <input type="text" />
      <button>Add</button>
    </div>
  );
};
