import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPermissions } from "../Redux/features/permissionsSlice";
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
  TextField,
  Select,
  MenuItem,
  InputLabel,
  Container,
} from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import SiteTablePremission from "./SiteTablePremission";
import { PermissionsStoreApi } from "../requests/services/permissionsData";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { LoadingButton } from "@mui/lab";
const Permissions = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data } = useSelector((state) => state.permissions.data);
  const { loading } = useSelector((state) => state.permissions);
  const [reloadPage, setReloadPage] = useState(false);
  // console.log("======>>>>>data", data);
  const [isLoading, setIsLoading] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    main: "",
    parrent: "",
  });

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePermissionTypeChange = (e) => {
    const selectedPermissionType = e.target.value;
    setNewItem({
      ...newItem,
      main: selectedPermissionType,
    });
  };

  const handlePermissionValueChange = (e) => {
    const selectedItemId = e.target.value;
    const selectedItem = data.data.find((item) => item.name === selectedItemId);

    setNewItem({
      ...newItem,
      parrent: selectedItem ? selectedItem.id : null,
      selectedItemName: selectedItemId,
    });
  };

  const handleAddItem = () => {
    setIsLoading(true);

    const valueToSave = newItem.main === "main" ? "main" : "child";
    setNewItem({
      ...newItem,
      main: valueToSave,
    });

    if (valueToSave === "main") {
      setNewItem({
        ...newItem,
        parrent: 0,
      });
    }

    PermissionsStoreApi(newItem)
      .then((response) => {
        if (response.status === 200) {
          setReloadPage(true);
          setNewItem({
            name: "",
            main: "",
            parrent: "",
          });
          setIsLoading(false);
          handleCloseModal();
          toast.success(response.data.message ? "Role Edit Successfully" : "");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  useEffect(() => {
    dispatch(fetchPermissions());
    if (reloadPage) {
      setReloadPage(false);
    }
  }, [dispatch, reloadPage]);

  return (
    <>
      <Box p={5} mb={8}>
        <Box textAlign={"end"}>
          <Button onClick={handleAddClick} variant="contained" color="primary">
            Create Permission
          </Button>
        </Box>
        <TableContainer
          component={Paper}
          sx={{ marginTop: 6, marginX: "auto" }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#BCCFED", height: "60px" }}>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Key</TableCell>
                <TableCell>Guard Name</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Updated At</TableCell>
                {/* <TableCell>Actions</TableCell> */}
              </TableRow>
            </TableHead>
            <TableBody
              sx={{
                minHeight: "400px",
              }}
            >
              {loading == "loading" ? (
                <>
                  <Container
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginLeft: "250px",
                      marginTop: "100px",
                      marginBottom: "100px",
                    }}
                  >
                    <Loader />
                  </Container>
                  {/* <p className="text-lime">Loading...</p> */}
                  {/* </div> */}
                </>
              ) : (
                data?.data?.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.value}</TableCell>
                    <TableCell>{item.guard_name}</TableCell>
                    <TableCell>{formatDate(item.created_at)}</TableCell>
                    <TableCell>{formatDate(item.updated_at)}</TableCell>
                    {/* <TableCell>
                        <div style={{ display: "flex", gap: "0" }}>
                          <Button sx={{ color: "#4740D4" }}>
                            <EditIcon fontSize="small" />
                          </Button>
                          <Button
                            sx={{ textTransform: "none", color: "#C62F35" }}
                          >
                            <DeleteIcon fontSize="small" />
                          </Button>
                        </div>
                      </TableCell> */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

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
            }}
          >
            <TextField
              label="Name"
              variant="outlined"
              fullWidth
              margin="normal"
              value={newItem.name}
              sx={{ width: "350px" }}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
            <>
              <InputLabel id="permission-value-label">
                Permission type
              </InputLabel>
              <Select
                // label="Permission Type"
                variant="outlined"
                fullWidth
                margin="normal"
                value={newItem.main}
                onChange={handlePermissionTypeChange}
                sx={{}}
                className="border border-gray-300 rounded-md "
                placeholder="Permission Type"
              >
                <MenuItem value="main">Main</MenuItem>
                <MenuItem value="child">Child</MenuItem>
              </Select>
            </>

            {newItem.main === "child" && (
              <>
                <InputLabel id="permission-value-label">
                  Permission Value
                </InputLabel>
                <Select
                  labelId="permission-value-label"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={newItem.selectedItemName}
                  onChange={handlePermissionValueChange}
                  // label="Permission Value"
                  className="border border-gray-300 rounded-md p-2 mt-2"
                >
                  {data.data.map((item) => (
                    <MenuItem key={item.id} value={item.name}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </>
            )}

            <LoadingButton
              loading={isLoading}
              variant="contained"
              color="primary"
              onClick={handleAddItem}
              style={{ marginTop: 16 }}
            >
              Add Item
            </LoadingButton>

            {/* <LoadingButton
              loading={isLoading}
              variant="contained"
              onClick={handleAddItem}
              sx={{
                // backgroundColor: "#7470F5",
                padding: "8px 16px",
                color: "#FFFFFF",
                textTransform: "unset",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#7470F5",
                },
              }}
            >
              Save
            </LoadingButton> */}
          </Box>
        </Modal>
      </Box>
    </>
  );
};

export default Permissions;
