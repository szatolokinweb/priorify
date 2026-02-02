import type { Item } from "../entities/Item";

interface Props {
  list: Item[];
  onItemDelete: (item: Item) => void;
}

export const List: React.FC<Props> = (props) => {
  const renderItem = (item: Item) => {
    const handleDeleteClick = () => {
      props.onItemDelete(item);
    };

    return (
      <div key={item.id}>
        <span>{item.name}</span>
        <button onClick={handleDeleteClick}>Delete</button>
      </div>
    );
  };

  return <div>{props.list.map(renderItem)}</div>;
};
