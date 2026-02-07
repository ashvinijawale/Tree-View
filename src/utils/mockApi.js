// Simulate API call for lazy loading

export const fetchChildren = (parentId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: parentId + "-1",
          name: "Child A",
          children: [],
          isExpanded: false,
          hasLoaded: true,
        },
        {
          id: parentId + "-2",
          name: "Child B",
          children: [],
          isExpanded: false,
          hasLoaded: true,
        },
      ]);
    }, 800); 
  });
};
