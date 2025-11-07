// styles.js
export const customSelectStyle = {
  transition: "background-color 0.2s linear 0s",
  border: "none",
  "& .MuiSvgIcon-root": {
    // display: "none",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    // border: "none",
  },
  "&:hover, &.Mui-focused": {
    backgroundColor: "rgb(248, 249, 252)",
  },
};

export const customInputLabelStyle = {
  fontSize: "0.875rem",
  color: "rgb(84, 95, 112)",
  flex: "0 1 20%",
};

export const customInputStyle = {
  style: { borderRadius: "1rem" },
};

export const customDateInputStyle = {
  width: "100%",
  border: "none",
  "& .MuiOutlinedInput-root": {
    border: "none",
    "& .MuiInputBase-input": {
      padding: "8.5px 14px",
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
  },
  "&:hover, &.Mui-focused": {
    backgroundColor: "rgb(248, 249, 252)",
  },
};

export const cutsomRepeatsTitle = {
  fontSize: "0.875rem",
  color: "rgb(84, 95, 112)",
  marginBottom: "0.5rem",
};
