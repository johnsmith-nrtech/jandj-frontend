/* eslint-disable no-unused-vars */
/* eslint-disable no-prototype-builtins */
import { arrayMove } from "@dnd-kit/sortable";

export const iOS = /iPad|iPhone|iPod/.test(navigator.platform);

function getDragDepth(offset, indentationWidth) {
  return Math.round(offset / indentationWidth);
}

export function getProjection(
  items,
  activeId,
  overId,
  dragOffset,
  indentationWidth
) {
  const overItemIndex = items.findIndex(({ id }) => id === overId);
  const activeItemIndex = items.findIndex(({ id }) => id === activeId);
  const activeItem = items[activeItemIndex];
  const newItems = arrayMove(items, activeItemIndex, overItemIndex);
  const previousItem = newItems[overItemIndex - 1];
  const nextItem = newItems[overItemIndex + 1];
  const dragDepth = getDragDepth(dragOffset, indentationWidth);
  const projectedDepth = activeItem.depth + dragDepth;
  const maxDepth = getMaxDepth({
    previousItem,
  });
  const minDepth = getMinDepth({ nextItem });
  let depth = projectedDepth;

  if (projectedDepth >= maxDepth) {
    depth = maxDepth;
  } else if (projectedDepth < minDepth) {
    depth = minDepth;
  }

  return { depth, maxDepth, minDepth, parentId: getParentId() };

  function getParentId() {
    if (depth === 0 || !previousItem) {
      return null;
    }

    if (depth === previousItem.depth) {
      return previousItem.parentId;
    }

    if (depth > previousItem.depth) {
      return previousItem.id;
    }

    const newParent = newItems
      .slice(0, overItemIndex)
      .reverse()
      .find((item) => item.depth === depth)?.parentId;

    return newParent ?? null;
  }
}

function getMaxDepth({ previousItem }) {
  if (previousItem) {
    return previousItem.depth + 1;
  }

  return 0;
}

function getMinDepth({ nextItem }) {
  if (nextItem) {
    return nextItem.depth;
  }

  return 0;
}

function flatten(items, parentId = null, depth = 0) {
  return items.reduce((acc, item, index) => {
    return [
      ...acc,
      { ...item, parentId, depth, index },
      ...flatten(item.children, item.id, depth + 1),
    ];
  }, []);
}

export function flattenTree(items) {
  return flatten(items);
}

export function buildTree(flattenedItems) {
  const root = { id: "root", children: [] };
  const nodes = { [root.id]: root };
  const items = flattenedItems.map((item) => ({ ...item, children: [] }));

  for (const item of items) {
    const { id, children } = item;
    const parentId = item.parentId ?? root.id;
    const parent = nodes[parentId] ?? findItem(items, parentId);

    nodes[id] = { id, children };
    parent.children.push(item);
  }

  return root.children;
}

export function findItem(items, itemId) {
  return items.find(({ id }) => id === itemId);
}

export function findItemDeep(items, itemId) {
  for (const item of items) {
    const { id, children } = item;

    if (id === itemId) {
      return item;
    }

    if (children.length) {
      const child = findItemDeep(children, itemId);

      if (child) {
        return child;
      }
    }
  }

  return undefined;
}

export function removeItem(items, id) {
  const newItems = [];

  console.log("items", items, id);
  for (const item of items) {
    if (item.id === id) {
      continue;
    }

    if (item.children.length) {
      item.children = removeItem(item.children, id);
    }

    newItems.push(item);
  }

  return newItems;
}

export function setItemTitle(items, id, value) {
  const newItems = [];
  for (let item of items) {
    if (item.id === id) {
      item = {
        ...item,
        title: value,
      };
    }
    if (item.children.length) {
      item.children = setItemTitle(item.children, id, value);
    }

    newItems.push(item);
  }

  return newItems;
}

export function setItemTargetValues(items, id, target, value) {
  const newItems = [];
  for (let item of items) {
    if (item.id === id) {
      item = {
        ...item,
        [target]: value,
      };
    }
    if (item.children.length) {
      item.children = setItemTargetValues(item.children, id, target, value);
    }

    newItems.push(item);
  }

  return newItems;
}

export function setItemType(items, id, value) {
  const newItems = [];
  for (let item of items) {
    if (item.id === id) {
      item = {
        ...item,
        type_id: value.id,
        data: value.data,
        type: value.type,
      };
    }
    if (item.children.length) {
      item.children = setItemType(item.children, id, value);
    }

    newItems.push(item);
  }
  return newItems;
}

export function addItem(
  items,
  id = null,
  type = "section",
  count,
  deep = false,
  index = 0
) {
  console.log("additem", id, index, count);
  const newItems = [];
  let found = false;

  const oldItems = [...items];

  for (let item of oldItems) {
    if (item.children.length) {
      const newChildren = addItem(item.children, id, type, count, deep, index);
      item.children = newChildren;
    }

    if (deep && id && item.id === id) {
      let hasLogics = false;

      if (item.hasOwnProperty("data") && item?.data?.hasOwnProperty("logics")) {
        console.log("item noticed", item);
        item.data["logics"][index]["triggerQuestion"] = `question ${count}`;
        hasLogics = true;
      }

      item.children.unshift({
        id: `question ${count}`,
        title: "",
        description: "",
        sort_order: 1,
        type: "",
        parent_id: id,
        required: false,
        have_logic: hasLogics,
        run_time: count,
        children: [],
      });
    }

    newItems.push(item);

    if (!deep && id && item.id === id) {
      found = true;

      if (type === "question") {
        newItems.push({
          id: `question ${count}`,
          title: "",
          description: "",
          sort_order: 1,
          type: "",
          required: false,
          children: [],
        });
      } else {
        newItems.push({
          id: `section ${count}`,
          withSection: true,
          title: "",
          sort_order: 1,
          description: "",
          children: [
            {
              id: `question ${count}`,
              title: "",
              description: "",
              sort_order: 1,
              type: "",
              required: false,
              children: [],
            },
          ],
        });
      }
    }
  }

  if (!deep && !id && !found) {
    newItems.push({
      id: `question ${count}`,
      title: "",
      description: "",
      sort_order: 1,
      type: "",
      required: false,
      children: [],
    });
  }

  return newItems;
}

export function setProperty(items, id, property, setter = (value) => {}) {
  // console.log(items, id, property);
  for (const item of items) {
    if (item.id === id) {
      item[property] = setter(item[property]);
      continue;
    }

    if (item.children.length) {
      item.children = setProperty(item.children, id, property, setter);
    }
  }

  return [...items];
}

function countChildren(items, count = 0) {
  return items.reduce((acc, { children }) => {
    if (children.length) {
      return countChildren(children, acc + 1);
    }

    return acc + 1;
  }, count);
}

export function getChildCount(items, id) {
  if (!id) {
    return 0;
  }

  const item = findItemDeep(items, id);

  return item ? countChildren(item.children) : 0;
}

export function removeChildrenOf(items, ids) {
  const excludeParentIds = [...ids];

  return items.filter((item) => {
    if (item.parentId && excludeParentIds.includes(item.parentId)) {
      if (item.children.length) {
        excludeParentIds.push(item.id);
      }
      return false;
    }

    return true;
  });
}

export function forRepeatSection(
  type,
  value,
  duplicateQuestionId,
  questionDataForRepeat,
  setQuestionDataForRepeat,
  setLocalStorage,
  addFile,
  uFile
) {
  let newData;
  setQuestionDataForRepeat((prevData) => {
    const indexToUpdate = prevData?.data?.findIndex(
      (item) => item.dublicateId === duplicateQuestionId
    );

    if (indexToUpdate !== -1) {
      newData = [...prevData.data];
      if (type === "answer") {
        newData[indexToUpdate].answer = value;
      } else if (type === "signature") {
        newData[indexToUpdate].signature = value;
      } else if (type === "answerNote") {
        newData[indexToUpdate].answerNote = value;
      } else if (type === "media") {
        let updatedMedia;

        if (addFile) {
          updatedMedia = [...newData[indexToUpdate].media, uFile];
        } else {
          updatedMedia = [
            ...newData[indexToUpdate].media.filter((f) => f.id !== uFile),
          ];
        }
        newData[indexToUpdate].media = updatedMedia;
      }

      return {
        ...prevData,
        data: newData,
      };
    }

    return prevData;
  });

  setLocalStorage({
    ...questionDataForRepeat,
    data: newData,
  });
}

// versionCheck.js
export const checkVersionAndLogout = async (logout, resetState) => {
  const currentVersion = import.meta.env.VITE_APP_VERSION;
  const storedVersion = localStorage.getItem("app_version");

  if (storedVersion && storedVersion !== currentVersion) {
    await logout();
    await resetState();
    localStorage.setItem("app_version", currentVersion);
    window.location.reload(true);
    window.location.href = "/";
  } else {
    localStorage.setItem("app_version", currentVersion);
  }
};

export const saveCurrentVersion = () => {
  const currentVersion = import.meta.env.VITE_APP_VERSION;
  localStorage.setItem("app_version", currentVersion);
};
