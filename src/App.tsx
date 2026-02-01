import { useState } from "react";
import type { List } from "./entities/List";

function App() {
  const [lists, setLists] = useState<List[]>([]);

  return <div>App</div>;
}

export default App;
