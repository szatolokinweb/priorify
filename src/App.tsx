import { useState } from "react";
import type { List } from "./entities/List";
import { Lists } from "./components/Lists";

function App() {
  const [lists, setLists] = useState<List[]>([]);

  return (
    <div>
      <h1>App</h1>
      <Lists lists={lists} onChange={setLists} />
    </div>
  );
}

export default App;
