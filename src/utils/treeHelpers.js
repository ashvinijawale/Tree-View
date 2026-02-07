// Update a specific node in the tree

export const updateNode = (tree, nodeId, callback) => {
  return tree.map((node) => {
    if (node.id === nodeId) {
      return callback(node);
    }

    if (node.children && node.children.length > 0) {
      return {
        ...node,
        children: updateNode(node.children, nodeId, callback),
      };
    }

    return node;
  });
};


export const deleteNode = (tree, nodeId) => {
  return tree
    .filter((node) => node.id !== nodeId)
    .map((node) => ({
      ...node,
      children: deleteNode(node.children || [], nodeId),
    }));
};


export const findAndRemoveNode = (tree, nodeId) => {
  let removedNode = null;

  const newTree = tree
    .filter((node) => {
      if (node.id === nodeId) {
        removedNode = node;
        return false;
      }
      return true;
    })
    .map((node) => ({
      ...node,
      children: findAndRemoveNode(node.children || [], nodeId).tree,
    }));

  return { tree: newTree, removed: removedNode };
};
