import type { List } from "../entities/List";
import { NewListForm } from "./NewListForm";

interface Props {
  lists: List[];
  onChange: (lists: List[]) => void;
}

export const Lists: React.FC<Props> = () => (
  <div>
    <NewListForm onCreate={console.log} />
  </div>
);
