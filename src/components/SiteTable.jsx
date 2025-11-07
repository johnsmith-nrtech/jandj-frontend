import { useState } from "react";
import { TreeItem, SimpleTreeView } from "@mui/x-tree-view";
import {
  Box,
  Stack,
  Typography,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { siteDeleteApi, siteUpdate } from "../Redux/features/SiteSlice";
import useDeleteConfirmation from "../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "./DeleteConfirmationModal";

const SiteTable = ({
  inputField,
  handleAddSiteAbove,
  handleAddSiteBelow,
  handleAddUser,
  triggerSiteUpdate,
  fetchData,
}) => {
  const dispatch = useDispatch();
  const { sitesUser, siteDeleteLoader, siteUpdateLoader } = useSelector(
    (state) => state.sites
  );
  const [openEdit, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const renderChildren = (data, index) => (
    <TreeItem
      key={index}
      sx={{
        "& .MuiTreeItem-content": {
          borderTop: "1px solid #BFC6D4",
          minHeight: 47,
          backgroundColor: "white",
          "&:hover, &:focus, &:visited": {
            backgroundColor: "white",
          },
          padding: 0,

          "&.Mui-selected": {
            backgroundColor: "white",
            "&:hover, &:focus, &:visited": {
              backgroundColor: "white",
            },
            padding: 0,
          },
        },
        "& .MuiTreeItem-selected, .MuiTreeItem-expanded": {
          backgroundColor: "white",
          "&:hover, &:focus, &:visited": {
            backgroundColor: "white",
          },
          padding: 0,
        },
        "& .MuiTreeItem-iconContainer": {},
        minHeight: 47,
      }}
      itemId={data.name}
      label={
        <Stack direction="row" alignItems={"center"} pl={1.5}>
          <Stack
            height={"100%"}
            sx={{
              width: "70%",
            }}
          >
            {data.name}
          </Stack>
          <Stack
            height={"100%"}
            alignItems={"center"}
            justifyContent={"center"}
            sx={{
              width: "calc(10% + 0rem)",
            }}
          >
            0
          </Stack>
          <Stack
            direction={"row"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Button
              sx={{ textTransform: "none", color: "#4740D4" }}
              onClick={() => handleAddSiteAbove(data.id)}
            >
              <KeyboardArrowUpIcon fontSize="small" />
            </Button>
            <Button
              sx={{ textTransform: "none", color: "#4740D4" }}
              onClick={() => handleAddSiteBelow(data.id)}
            >
              <KeyboardArrowDownIcon fontSize="small" />
            </Button>
            <Button
              sx={{ textTransform: "none", color: "#4740D4" }}
              onClick={() => handleAddUser(data.id)}
            >
              <PersonAddIcon fontSize="small" />
            </Button>
            <Button
              sx={{ color: "#4740D4" }}
              onClick={() => triggerSiteUpdate(data.id)}
            >
              <EditIcon fontSize="small" />
            </Button>

            <LoadingButton
              // loading={
              //   clickedAction.id === data.id &&
              //   clickedAction.action === "delete" &&
              //   siteDeleteLoader
              // }
              sx={{ textTransform: "none", color: "#C62F35" }}
              onClick={() => openConfirmation({ id: data.id })}
            >
              <DeleteIcon fontSize="small" />
            </LoadingButton>
          </Stack>
        </Stack>
      }
    >
      {data?.children?.length > 0 &&
        data.children.map((children, index) => renderChildren(children, index))}
    </TreeItem>
  );

  const handleDelete = async ({ id }) => {
    await dispatch(siteDeleteApi(id));
  };

  const handleEdit = async (id) => {
    setEditId(id);
    setEditOpen(true);
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const site = formJson.site;

    const siteData = {
      ...sitesUser.find((site) => site.id === editId),
      name: site,
    };
    await dispatch(siteUpdate({ editId, siteData }));
    setEditOpen(false);
    fetchData();
  };

  const {
    isOpen,
    openConfirmation,
    closeConfirmation,
    confirmDelete,
    itemToDelete,
  } = useDeleteConfirmation(handleDelete);

  return (
    <>
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={siteDeleteLoader}
      />
      <Dialog
        maxWidth="xs"
        fullWidth
        open={openEdit}
        onClose={() => setEditOpen(false)}
        PaperProps={{
          component: "form",
          onSubmit: handleFormSubmit,
        }}
      >
        <DialogTitle>Update Site</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="site"
            fullWidth
            variant="standard"
            label="Site Name"
            type="text"
            defaultValue={
              sitesUser.find((site) => site.id === editId)?.name || ""
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <LoadingButton
            type="submit"
            loading={siteUpdateLoader}
            variant="contained"
          >
            Done
          </LoadingButton>
        </DialogActions>
      </Dialog>
      <Stack>
        <Stack
          direction={"row"}
          bgcolor={"#E9EEF6"}
          border={1}
          borderColor={"rgb(191, 198, 212)"}
          pl={8}
          minHeight={47}
          alignItems={"center"}
        >
          <Stack
            direction={"row"}
            justifyContent={"start"}
            sx={{ flex: "1 1 60%" }}
            ml={5}
          >
            <Typography sx={{ fontWeight: "600" }}>Site name</Typography>
          </Stack>

          <Stack
            direction={"row"}
            justifyContent={"center"}
            sx={{ flex: "1 1 10%" }}
          >
            <Typography sx={{ fontWeight: "600" }}>Members</Typography>
          </Stack>
          <Stack direction={"row"} justifyContent={"center"} minWidth={320}>
            <Typography sx={{ fontWeight: "600" }}>Actions</Typography>
          </Stack>
        </Stack>
        <Box border={1} borderColor={"rgb(191, 198, 212)"}>
          {inputField}
          <SimpleTreeView
            sx={{
              "& .MuiTreeItem-iconContainer": {
                padding: "19px 28px",
                height: "100%",
                borderTop: "1px solid #BFC6D4",
                borderRight: "1px solid #BFC6D4",
                backgroundColor: "#E9EEF6",
                display: "flex",
                alignItems: "center",
                margin: "0 !important",
                marginRight: 0,
              },
              margin: 0,
              padding: 0,
            }}
          >
            {sitesUser?.map((row, index) => (
              <TreeItem
                key={index}
                sx={{
                  "& .MuiTreeItem-content": {
                    borderTop: "1px solid #BFC6D4",

                    minHeight: 47,
                    backgroundColor: "white",
                    "&:hover, &:focus, &:visited": {
                      backgroundColor: "white",
                    },
                    padding: 0,

                    "&.Mui-selected": {
                      backgroundColor: "white",
                      "&:hover, &:focus, &:visited": {
                        backgroundColor: "white",
                      },
                      padding: 0,
                    },
                  },
                  "& .MuiTreeItem-selected, .MuiTreeItem-expanded": {
                    backgroundColor: "white",
                    "&:hover, &:focus, &:visited": {
                      backgroundColor: "white",
                    },
                    padding: 0,
                  },
                  "& .MuiTreeItem-iconContainer": {},
                  minHeight: 47,
                }}
                itemId={row.name}
                label={
                  <Stack
                    direction="row"
                    alignItems={"center"}
                    justifyContent={"end"}
                    pl={1.5}
                  >
                    <Stack
                      height={"100%"}
                      sx={{
                        width: "72%",
                      }}
                    >
                      {row.name}
                    </Stack>
                    <Stack
                      height={"100%"}
                      alignItems={"center"}
                      justifyContent={"center"}
                      sx={{
                        width: "10%",
                      }}
                    >
                      {row.site_users.length}
                    </Stack>
                    <Stack
                      direction={"row"}
                      alignItems={"center"}
                      justifyContent={"center"}
                    >
                      <Button
                        sx={{ textTransform: "none", color: "#4740D4" }}
                        onClick={() => handleAddSiteAbove(row.id)}
                      >
                        <KeyboardArrowUpIcon fontSize="small" />
                      </Button>
                      <Button
                        sx={{ textTransform: "none", color: "#4740D4" }}
                        onClick={() => handleAddSiteBelow(row.id)}
                      >
                        <KeyboardArrowDownIcon fontSize="small" />
                      </Button>
                      <Button
                        sx={{ textTransform: "none", color: "#4740D4" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddUser(row.id);
                        }}
                      >
                        <PersonAddIcon fontSize="small" />
                      </Button>
                      <Button
                        sx={{ color: "#4740D4" }}
                        // onClick={() => triggerSiteUpdate(row.id)}
                        onClick={() => handleEdit(row.id)}
                      >
                        <EditIcon fontSize="small" />
                      </Button>

                      <LoadingButton
                        // loading={
                        //   clickedAction.id === row.id &&
                        //   clickedAction.action === "delete" &&
                        //   siteDeleteLoader
                        // }
                        sx={{ textTransform: "none", color: "#C62F35" }}
                        onClick={() => openConfirmation({ id: row?.id })}
                      >
                        <DeleteIcon fontSize="small" />
                      </LoadingButton>
                    </Stack>
                  </Stack>
                }
              >
                {row?.children?.map((data1, index1) =>
                  renderChildren(data1, index1)
                )}
              </TreeItem>
            ))}
          </SimpleTreeView>
        </Box>
      </Stack>
    </>
  );
};

SiteTable.propTypes = {
  inputField: PropTypes.node,
  handleAddSiteAbove: PropTypes.func,
  handleAddSiteBelow: PropTypes.func,
  handleAddUser: PropTypes.func,
  triggerSiteUpdate: PropTypes.func,
  fetchData: PropTypes.func,
};

export default SiteTable;
