import React, { useState } from "react";
import { fetchChildren } from "../utils/mockApi";
import {
  updateNode,
  deleteNode,
  findAndRemoveNode,
} from "../utils/treeHelpers";

const TreeNode = ({ node, treeData, setTreeData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  
  const toggleNode = async () => {
    if (!node.hasLoaded) {
      setLoading(true);

      const children = await fetchChildren(node.id);

      setTreeData((prev) =>
        updateNode(prev, node.id, (n) => ({
          ...n,
          children,
          hasLoaded: true,
          isExpanded: true,
        }))
      );

      setLoading(false);
    } else {
      setTreeData((prev) =>
        updateNode(prev, node.id, (n) => ({
          ...n,
          isExpanded: !n.isExpanded,
        }))
      );
    }
  };

 
  const addNode = () => {
    const name = prompt("Enter node name");
    if (!name) return;

    const newNode = {
      id: Date.now().toString(),
      name,
      children: [],
      isExpanded: false,
      hasLoaded: true,
    };

    setTreeData((prev) =>
      updateNode(prev, node.id, (n) => ({
        ...n,
        children: [...(n.children || []), newNode],
        isExpanded: true,
      }))
    );
  };

  
  const removeNode = () => {
    if (!window.confirm("Delete this node and its subtree?")) return;

    setTreeData((prev) => deleteNode(prev, node.id));
  };

  
  const handleEdit = (value) => {
    setTreeData((prev) =>
      updateNode(prev, node.id, (n) => ({
        ...n,
        name: value,
      }))
    );

    setIsEditing(false);
  };

 
  const handleDragStart = (e) => {
    e.dataTransfer.setData("nodeId", node.id);
  };

  
  const handleDrop = (e) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("nodeId");

    if (draggedId === node.id) return;

    setTreeData((prev) => {
      const { tree, removed } = findAndRemoveNode(prev, draggedId);
      if (!removed) return prev;

      return updateNode(tree, node.id, (n) => ({
        ...n,
        children: [...(n.children || []), removed],
        isExpanded: true,
      }));
    });
  };

  return (
    <div
      className="tree-node"
      draggable
      onDragStart={handleDragStart}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="node-content">
        <span className="expand-icon" onClick={toggleNode}>
          {node.children && node.children.length > 0
            ? node.isExpanded
              ? "▼"
              : "▶"
            : "•"}
        </span>

        
        {isEditing ? (
          <input
            defaultValue={node.name}
            autoFocus
            onBlur={(e) => handleEdit(e.target.value)}
          />
        ) : (
          <span onDoubleClick={() => setIsEditing(true)}>
            {node.name}
          </span>
        )}

     
        <button onClick={addNode}>＋</button>
        <button onClick={removeNode}>🗑</button>
      </div>

     
      {loading && <div style={{ marginLeft: 20 }}>Loading...</div>}

     
      {node.isExpanded &&
        node.children &&
        node.children.map((child) => (
          <div key={child.id} style={{ paddingLeft: 20 }}>
            <TreeNode
              node={child}
              treeData={treeData}
              setTreeData={setTreeData}
            />
          </div>
        ))}
    </div>
  );
};

export default TreeNode;
