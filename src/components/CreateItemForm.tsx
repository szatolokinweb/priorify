import { useState } from "react";
import type { Item } from "../entities/Item";

interface Props {
  onCreate: (item: Item) => void;
}

export const CreateItemForm: React.FC<Props> = (props) => {
  const [name, setName] = useState("");

  const isCreateDisabled = !name;

  const handleNameChange: React.ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    setName(event.target.value);
  };

  const handleCreateClick = () => {
    props.onCreate({
      id: crypto.randomUUID(),
      name,
    });
    setName("");
  };

  return (
    <div>
      <input value={name} onChange={handleNameChange} />
      <button disabled={isCreateDisabled} onClick={handleCreateClick}>
        Create
      </button>
    </div>
  );
};
