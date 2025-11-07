/* eslint-disable react/prop-types */
import {
  TextField,
  Box,
  Stack,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { DragIndicator } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useEffect, useState } from "react";
import { dataSet } from "../helpers/common";

const DndForm = ({
  items = [],
  setItems = () => {},
  mcq = false,
  group = false,
  isScoring = false,
  setSelected,
  selected,
}) => {
  const addNewItem = () => {
    // setItems((prev) => {
    //   return [...prev,{
    //     id: `item-${k}`,
    //     content: `item ${k}`,
    //     back_color: generateRandomColor()
    //   }]
    // });

    const oldItems = [...items];
    oldItems.push({
      id: `item-${items.length + 1}`,
      new: true,
      title: "new mcq",
      back_color: "grey",
      type_id: mcq ? mcq.id : "",
      sort_order:
        items.length > 1 && items[items.length - 1].sort_order
          ? items[items.length - 1].sort_order + 1
          : 1,
      data:
        mcq && group ? { group_by: group } : items.length ? dataSet(mcq) : "",
    });
    // if (isScoring) {
    //   oldItems.score = 1;
    // }

    // oldItems.push(oldItems);
    setItems(oldItems);
  };

  const [openPallete, setOpenPallete] = useState(false);

  // a little function to help us with reordering the result
  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    result.forEach((item, index) => {
      item.sort_order = index + 1;
    });

    return result;
  };

  const grid = 4;

  const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: "none",
    padding: grid,
    margin: `0 0 0 0`,

    // change background colour if dragging
    background: isDragging ? "#fbfbfd" : "white",
    borderBottom: isDragging ? "" : "1px solid #adadae",
    // styles we need to apply on draggables
    ...draggableStyle,
  });

  const getListStyle = (isDraggingOver) => ({
    background: isDraggingOver ? "lightblue" : "white",
    padding: grid,
    width: "100%",
    margin: "0 0 10px 0",
  });

  const onDragEnd = (result) => {
    // dropped outside the list
    if (!result.destination) {
      return;
    }

    const newItems = reorder(
      items,
      result.source.index,
      result.destination.index
    );

    setItems(newItems);
  };

  const ColorPalletes = (indexRow) => {
    const colorData = [
      { code: "#c60022" },
      { code: "#9c6d1e" },
      { code: "#fe8500" },
      { code: "#ffb000" },
      { code: "#81b532" },
      { code: "#13855f" },
      { code: "#00b6cb" },
      { code: "#648fff" },
      { code: "#0044a3" },
      { code: "#c22dd5" },
      { code: "#dc267f" },
      { code: "#707070" },
    ];

    return (
      <Stack
        style={{
          width: "265px",
          padding: "10px",
          background: "white",
          zIndex: "1",
          borderRadius: "20px",
          border: "2px solid black",
          boxShadow:
            " 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19) ",
          position: "absolute",
          right: 0,
          top: 0,
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          gap={1}
          style={{
            paddingTop: "10px",
            paddingBottom: "10px",
            width: "100%",
          }}
        >
          <Box
            style={{
              width: "2rem",
              height: "2rem",
              borderRadius: "20%",
              backgroundColor: items[indexRow].back_color,
            }}
            className="col-3"
          ></Box>
          <Box component={"span"} style={{ fontWeight: "bold" }}>
            Previous Selected
          </Box>
        </Stack>
        <Stack direction={"row"} flexWrap={"wrap"} gap={1}>
          {colorData.map((cd, index) => (
            <Box
              key={index}
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "20%",
                backgroundColor: cd.code,
              }}
              onClick={() => handleChangeData("back_color", cd.code, indexRow)}
            ></Box>
          ))}
        </Stack>
      </Stack>
    );
  };

  useEffect(() => {
    handleOpenPallete();
  }, [items]);

  const handleChangeData = (key, value, index) => {
    const newItems = [...items];
    items[index][key] = value;
    setItems(newItems);
  };

  const handleChangeScore = (key, value, index) => {
    const newItems = [...items];
    items[index][key] = Number(value);

    setItems(newItems);
  };

  const handleChangeFlagged = (key, value, index) => {
    console.log(key, value, index);
    const newItems = [...items];
    if (value) {
      items[index][key] = 1;
    } else {
      items[index][key] = 0;
    }
    // console.log(newItems);
    setItems(newItems);

    setSelected((prevData) => {
      const updatedSelectedMcq = [...prevData.data.selectedMcq];
      updatedSelectedMcq[1] = newItems; // Replace the second index with newItems

      return {
        ...prevData,
        data: {
          ...prevData.data,
          selectedMcq: updatedSelectedMcq,
          flagged_responses:
            newItems.filter((item) => item.flagged === 1).length === 0
              ? false
              : true,
          selected_flagged_responses: newItems.filter(
            (item) => item.flagged === 1
          ),
        },
      };
    });
  };

  const handleOpenPallete = (index = false) => {
    if (openPallete == false) {
      setOpenPallete(index);
    } else {
      setOpenPallete(false);
    }
  };

  // console.log(selected);
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="droppable">
        {(provided, snapshot) => (
          <Box
            {...provided.droppableProps}
            ref={provided.innerRef}
            style={getListStyle(snapshot.isDraggingOver)}
          >
            {items.map((item, index) => (
              <Draggable
                draggableId={item.id.toString()}
                key={item.id}
                index={index}
              >
                {(provided, snapshot) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    style={getItemStyle(
                      snapshot.isDragging,
                      provided.draggableProps.style
                    )}
                  >
                    <Stack>
                      <Stack direction={"row"} alignItems={"center"}>
                        <Box component="span" {...provided.dragHandleProps}>
                          <DragIndicator
                            className="dragIndicator"
                            sx={{ color: "orange" }}
                          />
                        </Box>
                        <Box component="span" className="questionInputMain">
                          <TextField
                            value={item.title}
                            onChange={(e) =>
                              handleChangeData("title", e.target.value, index)
                            }
                            className="questionInput"
                            size="small"
                            sx={{ width: "100%" }}
                          />
                        </Box>
                        <Stack position={"relative"}>
                          <Box
                            style={{
                              marginLeft: "10px",
                              width: "30px",
                              height: "30px",
                              borderRadius: "50%",
                              background: item.back_color,
                            }}
                            onClick={() => handleOpenPallete(index)}
                          ></Box>
                          {openPallete === index ? ColorPalletes(index) : ""}
                        </Stack>
                      </Stack>
                      {isScoring && (
                        <Stack
                          direction={"row"}
                          alignItems={"center"}
                          justifyContent={"end"}
                        >
                          <Box
                            sx={{
                              "&::after": {
                                margin: "0px 0.25rem",
                                content: '"|"',
                                padding: "0px 3px",
                                color: "rgb(191, 198, 212)",
                              },
                            }}
                          >
                            <FormControlLabel
                              sx={{ m: "0" }}
                              control={
                                <Checkbox
                                  checked={
                                    selected?.data
                                      ?.selected_flagged_responses &&
                                    selected?.data?.selected_flagged_responses?.some(
                                      (selectedItem) =>
                                        selectedItem.id === item.id
                                    )
                                  }
                                  // checked={item.flagged === 0 ? false : true}
                                  onChange={(e) =>
                                    handleChangeFlagged(
                                      "flagged",
                                      e.target.checked,
                                      index
                                    )
                                  }
                                />
                              }
                              label="Mark as flagged"
                            />
                          </Box>
                          <Stack
                            direction={"row"}
                            alignItems={"center"}
                            sx={{
                              "&::after": {
                                margin: "0px 0.25rem",
                                content: '"|"',
                                padding: "0px 3px",
                                color: "rgb(191, 198, 212)",
                              },
                            }}
                          >
                            <Box component="span">Score:</Box>
                            <TextField
                              defaultValue={item.score}
                              onChange={(e) =>
                                handleChangeScore(
                                  "score",
                                  e.target.value,
                                  index
                                )
                              }
                              type="number"
                              size="small"
                              sx={{ width: "4rem", py: "6px", ml: 1 }}
                            />
                          </Stack>
                          <DeleteIcon
                            sx={{
                              color: "rgb(84, 95, 112)",
                            }}
                          />
                        </Stack>
                      )}
                    </Stack>
                  </Box>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            <Box
              sx={{
                p: "1rem 1.5rem",
                display: "block",
                cursor: "pointer",
              }}
              component={"span"}
              onClick={() => addNewItem()}
            >
              + Add Response
            </Box>
          </Box>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DndForm;
