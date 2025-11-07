/* eslint-disable no-undef */
import { Message } from "@mui/icons-material";

export const getTypeOptionsGroupBy = (items) => {
  // console.log(items);
  return items.reduce(
    (
      groupedOptions,
      { data, title, back_color, sort_order, id, score, flagged }
    ) => {
      const groupKey = data["group_by"];

      if (!groupedOptions[groupKey]) {
        groupedOptions[groupKey] = [];
      }
      groupedOptions[groupKey].push({
        title,
        back_color,
        sort_order,
        id,
        score,
        flagged,
      });
      return groupedOptions;
    },
    {}
  );
};

export const findLastCount = (data) => {
  let lastCount = 0;

  const traverse = (items) => {
    items.forEach((item) => {
      const currentCount = parseInt(item.id.split(" ")[1], 10);
      lastCount = Math.max(lastCount, currentCount);

      if (item.children && item.children.length > 0) {
        traverse(item.children);
      }
    });
  };

  traverse(data);

  return lastCount;
};

export const isNotNull = (data) =>
  Object.values(data).every((v) =>
    v === null || v === "" || v === undefined ? false : true
  );

export const templateType = (given) => given === id.split(" ")[0];

export const parseString = (input) => {
  // console.log("input string", input);

  // Define a regular expression to match the conditions pattern
  const regex =
    /\{\s*conditions\s*:\s*\[([^\]]*)\]\s*,\s*matching\s*:\s*\[([^\]]*)\]\s*\}/;

  // Extract the conditions part from the input string using the regular expression
  const match = input.match(regex);

  // Check if there is a match and extract conditions and matching parts
  const conditionsPart = match && match[1];
  const matchingPart = match && match[2];
  // const optionsPart = match && match[3];

  // Split the conditions and matching parts into arrays
  const conditions = conditionsPart ? conditionsPart.split(/\s*,\s*/) : [];
  const matching = matchingPart ? matchingPart.split(/\s*,\s*/) : [];
  // const options = optionsPart ? optionsPart.split(/\s*,\s*/) : [];
  const ifAnswerPart = input.split("{{")[0].trim();
  const triggerPart = input.split("}}")[1].trim();

  // return conditions;
  return { matching, conditions, ifAnswerPart, triggerPart };
};

export const logicOptions = [
  { key: "ask_questions", name: "Ask Questions", logo: Message },
];

export const isObjectInArray = (array, obj) => {
  return array.some((item) => {
    // Perform custom comparison based on your requirements
    return item.id === obj.id;
  });
};

export const getFormData = (obj = {}, formData, key = "") => {
  if (![Array, File, Object].includes(obj.constructor)) {
    return formData;
  }

  // Handle File recursively
  if (obj instanceof File) {
    formData.append(key, obj);
    return formData;
  }

  for (const prop in obj) {
    if (
      obj[prop] &&
      ![String, Number, Boolean, Array, Object, File].includes(
        obj[prop].constructor
      )
    ) {
      continue;
    }

    const deepKey = key ? key + `[${prop}]` : prop;

    if (Array.isArray(obj[prop])) {
      obj[prop].forEach((item, index) => {
        getFormData(item, formData, `${deepKey}[${index}]`);
      });
      continue;
    }

    // console.log("object props", prop, obj[prop], typeof obj[prop]);

    if (
      obj[prop] !== null &&
      typeof obj[prop] === "object" &&
      prop !== "data"
    ) {
      getFormData(obj[prop], formData, deepKey); // Handle object
    } else {
      const value = [undefined, null].includes(obj[prop]) ? "" : obj[prop];

      if (prop === "data" && typeof value === "object") {
        formData.append(deepKey, JSON.stringify(value));
      } else {
        formData.append(deepKey, value);
      }
    }
  }

  return formData;
};

export const dataSet = (mcqType) => {
  return {
    group_by: mcqType
      ? parseInt(mcqType.options[mcqType.options.length - 1].data.group_by) + 1
      : "",
  };
};

export const getOldDataSetValues = (mcqType, id) => {
  return {
    group_by: mcqType
      ? mcqType.options.find((op) => op.id === id).data.group_by
      : "",
  };
};

export const getQuestionData = (data) => {
  if (data && typeof data == "string") {
    return JSON.parse(data);
  } else if (data) {
    return data;
  } else {
    return null;
  }
};

export const alignData = (data, labels) => {
  const sortedData = data.sort((a, b) => {
    if (a.parent_id === b.parent_id) {
      return a.id - b.id;
    } else if (a.parent_id === null) {
      return -1;
    } else if (b.parent_id === null) {
      return 1;
    } else {
      return a.parent_id - b.parent_id;
    }
  });

  const parentChildrenMap = {};
  sortedData.forEach((item, index) => {
    const parentId = item.parent_id;
    if (!parentChildrenMap[parentId]) {
      parentChildrenMap[parentId] = [];
    }
    item["key"] = index;
    parentChildrenMap[parentId].push(item);
  });

  const buildHierarchy = (items, parentId = null, counting = 0) => {
    const newItems = items
      .filter((item) => item.parent_id === parentId)
      .map((item) => ({
        ...item,
        children: buildHierarchy(items, item.id, counting + 1),
        level: labels[counting] ? labels[counting].name : "",
        // level: labels.reverse()[counting] ? labels[counting].name : "",
      }));
    return newItems;
  };
  return buildHierarchy(sortedData, null, 0);
};
