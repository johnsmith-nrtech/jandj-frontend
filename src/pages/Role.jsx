import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Modal,
  Box,
  Stack,
  TextField,
  FormControlLabel,
  Checkbox,
  Container,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { fetchRoles, fetchRolesCreate } from "../Redux/features/RolesSlice";
import {
  RoleDelete,
  RolesUpdated,
  RolestEdit,
  RolestStore,
} from "../requests/services/rolesData";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { LoadingButton } from "@mui/lab";
// import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
// import { TreeItem } from "@mui/x-tree-view/TreeItem";

const Role = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, createRolesData, loading, createRoleDataLoading } = useSelector(
    (state) => state.roles
  );

  const [reloadPage, setReloadPage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [newItem, setNewItem] = useState({
    name: "",
    permissions: [],
  });

  // console.log(newItem);

  const handleAddClick = () => {
    setNewItem({
      name: "",
      permissions: [],
    }),
      setIsModalOpen(true);
    dispatch(fetchRolesCreate());
  };

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editItemId, setEditItemId] = useState(null);
  const [editloader, setEditloader] = useState(false);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditModalOpen(false);
    // setReloadPage(true)
  };

  const handleEditClick = (itemId) => {
    dispatch(fetchRolesCreate());
    setEditloader(true);

    setEditItemId(itemId);
    setIsEditModalOpen(true);

    RolestEdit(itemId)
      .then((response) => {
        if (response.status === 200) {
          const { role, permission } = response.data.data;

          const permissionIds = Object.keys(permission).map(Number);

          setNewItem({
            name: role.name,
            permissions: permissionIds,
          });
          setEditloader(false);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const handleAddItem = () => {
    if (newItem.name && newItem.permissions) {
      setIsLoading(true);

      if (editItemId !== null) {
        RolesUpdated(editItemId, newItem)
          .then((response) => {
            if (response.status === 200) {
              setIsLoading(false);
              setReloadPage(true);
              setNewItem({
                name: "",
                permissions: "",
              });
              toast.success(
                response.data.message ? "Role Edit Successfully" : ""
              );
              handleCloseModal();
            }
          })
          .catch((error) => {
            console.error("Error:", error);
          });

        setEditItemId(null);
      } else {
        setIsLoading(true);
        RolestStore(newItem)
          .then((response) => {
            if (response.status === 200) {
              setReloadPage(true);
              setNewItem({
                name: "",
                permissions: "",
              });
              setIsLoading(false);
              handleCloseModal();
              toast.success(
                response.data.message ? "Role Created Successfully" : ""
              );
            }
          })
          .catch((error) => {
            console.error("Error:", error);
            setIsLoading(false);
          });
      }
    }
  };

  useEffect(() => {
    dispatch(fetchRoles());
    if (reloadPage) {
      setReloadPage(false);
    }
  }, [dispatch, reloadPage]);

  const handleCheckboxChange = async (
    permissionId,
    checkedValue = false,
    isParent = false
  ) => {
    // console.log(permissionId, checkedValue, isParent);
    if (isParent) {
      const foundedRecord = createRolesData?.find(
        (item) => item.id == permissionId
      );
      const somethings = foundedRecord?.child?.map((item) => item.id);
      if (checkedValue) {
        if (foundedRecord) {
          setNewItem({
            ...newItem,
            permissions: somethings.length
              ? [...newItem.permissions, ...somethings, permissionId]
              : [...newItem.permissions, permissionId],
          });
        }
      } else {
        let copiedIds = [...newItem.permissions];
        let allIds = [...somethings, foundedRecord.id];

        allIds.forEach((id) => {
          let index = copiedIds.indexOf(id);

          copiedIds.splice(index, 1);
        });

        setNewItem({
          ...newItem,
          permissions: [...copiedIds],
        });
      }
    } else {
      if (checkedValue) {
        let parentRecord = {};
        // let childIds = [];
        createRolesData?.forEach((item) => {
          if (item?.child?.length) {
            item?.child?.forEach((childItem) => {
              if (childItem.id == permissionId) {
                parentRecord = item;
              }
            });
          }
        });

        // parentRecord?.child?.forEach((item) => {
        //   if (item.id !== permissionId) {
        //     childIds.push(item.id);
        //   }
        //   item.id;
        // });
        // console.log(permissionId);

        // console.log(parentRecord, childIds);

        // if (childIds.every((item) => newItem.permissions.includes(item))) {
        //   setNewItem({
        //     ...newItem,
        //     permissions: [
        //       ...newItem.permissions,
        //       parentRecord.id,
        //       permissionId,
        //     ],
        //   });
        // } else {
        setNewItem({
          ...newItem,
          permissions: [
            ...new Set([permissionId, parentRecord.id, ...newItem.permissions]),
          ],
        });
        // }
      } else {
        let copiedIds = [...newItem.permissions];

        copiedIds = copiedIds?.filter((id) => id !== permissionId);

        // let parentRecord = {};
        // let childIds = [];
        // createRolesData?.forEach((item) => {
        //   if (item?.child?.length) {
        //     item?.child?.forEach((childItem) => {
        //       if (childItem.id == permissionId) {
        //         parentRecord = item;
        //       }
        //     });
        //   }
        // });

        // childIds = parentRecord?.child?.map((item) => item.id);

        // if (!childIds.every((id) => copiedIds.includes(id))) {
        //   copiedIds = copiedIds.filter((id) => id !== parentRecord.id);
        //   setNewItem({
        //     ...newItem,
        //     permissions: [...copiedIds],
        //   });
        // } else {
        setNewItem({
          ...newItem,
          permissions: [...copiedIds],
        });
        // }
      }
    }
  };

  const handleDeleteClick = (roleId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this role?"
    );
    if (isConfirmed) {
      RoleDelete(roleId)
        .then((response) => {
          if (response.status === 200) {
            setReloadPage(true);
            toast.error(
              response.data.message ? "Role deleted Successfully" : ""
            );
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  return (
    <>
      <Box
        sx={{
          marginBottom: "50px",
          backgroundColor: "#E9EEF6",
          minHeight: "100vh",
        }}
      >
        <Button
          onClick={handleAddClick}
          variant="contained"
          color="primary"
          style={{
            marginBottom: 16,
            marginLeft: "55px",
            marginTop: "45px",
            padding: "10px",
          }}
        >
          Create Roles
        </Button>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "1%",
          }}
        >
          <TableContainer
            component={Paper}
            style={{ width: "90%", marginTop: 16 }}
          >
            <Table>
              <TableHead sx={{ backgroundColor: "#BCCFED", height: "60px" }}>
                <TableRow>
                  <TableCell align="center">ID</TableCell>
                  <TableCell align="center">Name</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading === "loading" ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      <Container
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: "200px", // Adjust as needed
                        }}
                      >
                        <Loader />
                      </Container>
                    </TableCell>
                  </TableRow>
                ) : (
                  data?.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell align="center">{item.id}</TableCell>
                      <TableCell
                        align="center"
                        sx={{ backgroundColor: "#ECF0FA" }}
                      >
                        {item.name}
                      </TableCell>
                      <TableCell align="center">
                        <Stack direction={"row"} justifyContent={"center"}>
                          <Button
                            sx={{ color: "#4740D4" }}
                            onClick={() => handleEditClick(item.id)}
                          >
                            <EditIcon fontSize="small" />
                          </Button>
                          <Button
                            sx={{ textTransform: "none", color: "#C62F35" }}
                            onClick={() => handleDeleteClick(item.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Add Modal */}

        <Modal open={isModalOpen} onClose={handleCloseModal}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              width: 700,
              borderRadius: 2,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            {createRoleDataLoading === "loading" ? (
              <Loader />
            ) : (
              <>
                <TextField
                  label="Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                />

                <Box
                  mt={2}
                  sx={{
                    width: "100%",
                    display: "flex",
                  }}
                >
                  <Box className="row">
                    {createRolesData?.map((permission, index) => (
                      <Box className="col-lg-6" key={index}>
                        <Box
                          sx={{
                            width: "300px",
                            border: "1px solid #ced4da",
                            marginBottom: 5,
                            padding: 3,
                            textAlign: "center",
                          }}
                        >
                          <FormControlLabel
                            label={permission.name}
                            control={
                              <Checkbox
                                checked={newItem.permissions.includes(
                                  permission.id
                                )}
                                onChange={(e) =>
                                  handleCheckboxChange(
                                    permission.id,
                                    e.target.checked,
                                    true
                                  )
                                }
                              />
                            }
                          />
                          {permission.child && permission.child.length > 0 && (
                            <Box
                              sx={{ display: "flex", flexDirection: "column" }}
                            >
                              {permission.child.map(
                                (childPermission, childIndex) => (
                                  <FormControlLabel
                                    key={childIndex}
                                    control={
                                      <Checkbox
                                        checked={newItem.permissions.includes(
                                          childPermission.id
                                        )}
                                        onChange={(e) =>
                                          handleCheckboxChange(
                                            childPermission.id,
                                            e.target.checked,
                                            false
                                          )
                                        }
                                      />
                                    }
                                    label={childPermission.name}
                                  />
                                )
                              )}
                            </Box>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* <Box sx={{ minHeight: 352, minWidth: 290 }}>
                  <SimpleTreeView checkboxSelection>
                    {createRolesData?.map((permission, index) => (
                      <TreeItem
                        itemId={`tree-view-${index}`}
                        label={permission.name}
                        key={index}
                      >
                        {permission.child &&
                          permission.child.length > 0 &&
                          permission.child.map(
                            (childPermission, childIndex) => (
                              <TreeItem
                                itemId={`tree-view-community-${childIndex}`}
                                label={childPermission.name}
                                key={childIndex}
                              />
                            )
                          )}
                      </TreeItem>
                    ))}
                  </SimpleTreeView>
                </Box> */}
                <LoadingButton
                  variant="contained"
                  loading={isLoading}
                  color="primary"
                  onClick={handleAddItem}
                  style={{ marginTop: 16, height: "40px" }}
                >
                  {"Assign Permissions"}
                </LoadingButton>
              </>
            )}
          </Box>
        </Modal>

        {/* Edit Modal */}
        <Modal open={isEditModalOpen} onClose={handleCloseModal}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              width: 700,
              borderRadius: 2,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            {editloader ? (
              <>
                <Loader />
              </>
            ) : (
              <>
                <TextField
                  label="Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                />

                <Box
                  mt={2}
                  sx={{
                    width: "100%",
                    display: "flex",
                  }}
                >
                  <Box className="row">
                    {createRolesData?.map((permission, index) => (
                      <Box className="col-lg-6" key={index}>
                        <Box
                          sx={{
                            width: "300px",
                            border: "1px solid #ced4da",
                            marginBottom: 5,
                            padding: 3,
                            textAlign: "center",
                          }}
                        >
                          <FormControlLabel
                            label={permission.name}
                            control={
                              <Checkbox
                                checked={newItem.permissions.includes(
                                  permission.id
                                )}
                                onChange={(e) =>
                                  handleCheckboxChange(
                                    permission.id,
                                    e.target.checked,
                                    true
                                  )
                                }
                              />
                            }
                          />
                          {permission.child && permission.child.length > 0 && (
                            <Box
                              sx={{ display: "flex", flexDirection: "column" }}
                            >
                              {permission.child.map(
                                (childPermission, childIndex) => (
                                  <FormControlLabel
                                    key={childIndex}
                                    control={
                                      <Checkbox
                                        checked={newItem.permissions.includes(
                                          childPermission.id
                                        )}
                                        onChange={(e) =>
                                          handleCheckboxChange(
                                            childPermission.id,
                                            e.target.checked,
                                            false
                                          )
                                        }
                                      />
                                    }
                                    label={childPermission.name}
                                  />
                                )
                              )}
                            </Box>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <LoadingButton
                  variant="contained"
                  loading={isLoading}
                  color="primary"
                  onClick={handleAddItem}
                  style={{ marginTop: 16 }}
                >
                  Update
                </LoadingButton>
              </>
            )}
          </Box>
        </Modal>
      </Box>
    </>
  );
};

export default Role;
