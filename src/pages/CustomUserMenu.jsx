/* eslint-disable react/prop-types */
import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const optionsDefault = [
  { key: "option", name: "option", action: () => {} },
  { key: "option1", name: "option1", action: () => {} },
  { key: "option2", name: "option2", action: () => {} },
  { key: "option3", name: "option3", action: () => {} },
];

const ITEM_HEIGHT = 48;

export default function CustomUserMenu({
  options = optionsDefault,
  allActions = () => {},
  selected = "option",
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const performAction = () => {
    handleClose();
    allActions();
  };

  return (
    <>
      <IconButton
        aria-label="more"
        id="long-button"
        aria-controls={open ? "long-menu" : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="long-menu"
        MenuListProps={{
          "aria-labelledby": "long-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: "20ch",
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.key}
            selected={
              selected ? option.key === selected : option.key === "option"
            }
            onClick={option.action ? option.action : performAction}
          >
            {option.name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
