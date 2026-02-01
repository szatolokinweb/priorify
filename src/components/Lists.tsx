import type { List } from "../entities/List";

interface Props {
  lists: List[];
  onChange: (lists: List[]) => void;
}

export const Lists: React.FC<Props> = () => <div></div>;
