export const hasNotEmptyKeysAndValues = (obj) => {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (!obj[key]) {
        return false;
      }
    }
  }
  return true;
};

export const hasNotEmptyKeys = (obj) => {
  return Object.keys(obj).length !== 0;
};

export const generateUUID = () => {
  // Public Domain/MIT
  var d = new Date().getTime(); //Timestamp
  var d2 =
    (typeof performance !== "undefined" &&
      performance.now &&
      performance.now() * 1000) ||
    0; //Time in microseconds since page-load or 0 if unsupported
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = Math.random() * 16; //random number between 0 and 16
    if (d > 0) {
      //Use timestamp until depleted
      r = (d + r) % 16 | 0;
      d = Math.floor(d / 16);
    } else {
      //Use microseconds since page-load if supported
      r = (d2 + r) % 16 | 0;
      d2 = Math.floor(d2 / 16);
    }
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
};

// FMEA calculate Computed Level
export const calculateComputedLevel = (
  occuranceLevel,
  setDropdownFormulaValues
) => {
  if (
    occuranceLevel.p1 === "Extremely Unlikely" &&
    occuranceLevel.p2 === "Always"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Extremely Unlikely" &&
    occuranceLevel.p2 === "Sometimes"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Extremely Unlikely" &&
    occuranceLevel.p2 === "Unusual"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Extremely Unlikely" &&
    occuranceLevel.p2 === "Extremely rare"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (occuranceLevel.p1 === "Remote" && occuranceLevel.p2 === "Always") {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Remote",
    });
  } else if (
    occuranceLevel.p1 === "Remote" &&
    occuranceLevel.p2 === "Sometimes"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Remote" &&
    occuranceLevel.p2 === "Unusual"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Remote" &&
    occuranceLevel.p2 === "Extremely rare"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Occasional" &&
    occuranceLevel.p2 === "Always"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Occasional",
    });
  } else if (
    occuranceLevel.p1 === "Occasional" &&
    occuranceLevel.p2 === "Sometimes"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Remote",
    });
  } else if (
    occuranceLevel.p1 === "Occasional" &&
    occuranceLevel.p2 === "Unusual"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Occasional" &&
    occuranceLevel.p2 === "Extremely rare"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Reasonably Probable" &&
    occuranceLevel.p2 === "Always"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Reasonably Probable",
    });
  } else if (
    occuranceLevel.p1 === "Reasonably Probable" &&
    occuranceLevel.p2 === "Sometimes"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Occasional",
    });
  } else if (
    occuranceLevel.p1 === "Reasonably Probable" &&
    occuranceLevel.p2 === "Unusual"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Remote",
    });
  } else if (
    occuranceLevel.p1 === "Reasonably Probable" &&
    occuranceLevel.p2 === "Extremely rare"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Extremely Unlikely",
    });
  } else if (
    occuranceLevel.p1 === "Frequent" &&
    occuranceLevel.p2 === "Always"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Frequent",
    });
  } else if (
    occuranceLevel.p1 === "Frequent" &&
    occuranceLevel.p2 === "Sometimes"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Reasonably Probable",
    });
  } else if (
    occuranceLevel.p1 === "Frequent" &&
    occuranceLevel.p2 === "Unusual"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Occasional",
    });
  } else if (
    occuranceLevel.p1 === "Frequent" &&
    occuranceLevel.p2 === "Extremely rare"
  ) {
    setDropdownFormulaValues({
      risk_control: occuranceLevel.risk_control,
      value: "Remote",
    });
  }
};

// FMEA calculate Risk Level
export const calculateRiskLevel = (riskLevel, setDropdownFormulaValues) => {
  if (riskLevel.p1 === "Frequent" && riskLevel.p2 === "No Consequence") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (riskLevel.p1 === "Frequent" && riskLevel.p2 === "Limited") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (riskLevel.p1 === "Frequent" && riskLevel.p2 === "Reversible") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Frequent" &&
    riskLevel.p2 === "Intervention Necessary"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (riskLevel.p1 === "Frequent" && riskLevel.p2 === "Permanent") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Frequent" &&
    riskLevel.p2 === "Life-Threatening"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "No Consequence"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "Limited"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "Reversible"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "Intervention Necessary"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "Permanent"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Reasonably Probable" &&
    riskLevel.p2 === "Life-Threatening"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Occasional" &&
    riskLevel.p2 === "No Consequence"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (riskLevel.p1 === "Occasional" && riskLevel.p2 === "Limited") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (riskLevel.p1 === "Occasional" && riskLevel.p2 === "Reversible") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Occasional" &&
    riskLevel.p2 === "Intervention Necessary"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (riskLevel.p1 === "Occasional" && riskLevel.p2 === "Permanent") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (
    riskLevel.p1 === "Occasional" &&
    riskLevel.p2 === "Life-Threatening"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "MR",
    });
  } else if (riskLevel.p1 === "Remote" && riskLevel.p2 === "No Consequence") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (riskLevel.p1 === "Remote" && riskLevel.p2 === "Limited") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (riskLevel.p1 === "Remote" && riskLevel.p2 === "Reversible") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Remote" &&
    riskLevel.p2 === "Intervention Necessary"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (riskLevel.p1 === "Remote" && riskLevel.p2 === "Permanent") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (riskLevel.p1 === "Remote" && riskLevel.p2 === "Life-Threatening") {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "No Consequence"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "Limited"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "Reversible"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "Intervention Necessary"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "BA",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "Permanent"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  } else if (
    riskLevel.p1 === "Extremely Unlikely" &&
    riskLevel.p2 === "Life-Threatening"
  ) {
    setDropdownFormulaValues({
      risk_control: riskLevel.risk_control,
      value: "ALAP",
    });
  }
};
