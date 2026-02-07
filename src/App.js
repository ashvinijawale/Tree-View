import React from "react";
import TreeView from "./components/TreeView";
import "./styles.css";

const initialData = [
  {
    id: "1",
    name: "Level A",
    children: [],
    isExpanded: false,
    hasLoaded: false,
  },
];

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Tree View</h2>
      <TreeView data={initialData} />
    </div>
  );
}

export default App;
