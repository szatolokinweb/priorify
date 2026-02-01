import { useState } from "react";
import type { List } from "../entities/List";
import { createList } from "../utils/createList";
import "./NewListForm.css";

interface Props {
  onCreate: (list: List) => void;
}

export const NewListForm: React.FC<Props> = ({ onCreate }) => {
  const [name, setName] = useState("");
  const isCreateDisabled = !name;

  const handleNameChange: React.ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    setName(event.target.value);
  };

  const handleCreateClick = () => {
    onCreate(createList(name));
    setName("");
  };

  return (
    <div className="NewListForm">
      <input value={name} onChange={handleNameChange} />
      <button disabled={isCreateDisabled} onClick={handleCreateClick}>
        Create
      </button>
    </div>
  );
};
