import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  InputLabel,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import Autocomplete from "@mui/material/Autocomplete";
import { UserRoles, UserCreate } from "../../requests/services/users";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";

const CreateUser = () => {
  const [users, setUsers] = useState([
    {
      email: "",
      first_name: "",
      last_name: "",
      password: "",
      roles: [],
      signature: "",
      approver: "",
    },
  ]);
  const [roles, setRoles] = useState([]);
  const [approver, setApprover] = useState([]);

  const [loading, setLoading] = useState(true);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(null);
  const [isPasswordValid, setIsPasswordValid] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    UserRoles()
      .then((row) => {
        setRoles(row.data.data.roles);
        setApprover(row.data.data.approver);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const maxUsers = 9;

  const handleAddUser = () => {
    if (users.length < maxUsers) {
      setUsers([
        ...users,
        {
          email: "",
          first_name: "",
          last_name: "",
          password: "",
          roles: "",
          signature: "",
        },
      ]);
    }
  };

  const handleRemoveUser = (index) => {
    const newUsers = [...users];
    newUsers.splice(index, 1);
    setUsers(newUsers);
  };

  const handleInputChange = (index, field, value) => {
    console.log(index, field, value);
    const newUsers = [...users];
    newUsers[index][field] = value;
    setUsers(newUsers);
  };

  const emailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email === "" || emailRegex.test(email);
  };

  const passwordValid = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSubmit = async () => {
    setIsSubmitLoading(true);
    try {
      const response = await UserCreate({ users: users });

      if (response) {
        console.log("Data submitted successfully!");
        navigate("/users");
      } else {
        console.error("Failed to submit data");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          "& .MuiTextField-root": { width: "100%" },
          px: 4,
          py: 8,
        }}
      >
        <Typography variant="h4">Add user details</Typography>
        {loading ? (
          <Loader />
        ) : (
          <>
            {users?.map((user, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                  margin: "48px 0",
                }}
              >
                <Box sx={{ width: "100%", display: "grid", gap: "8px" }}>
                  <Box
                    sx={{
                      display: "flex",
                      gap: "16px",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ width: "100%" }}>
                      <InputLabel htmlFor={`outlined-required-email-${index}`}>
                        Email *
                      </InputLabel>

                      <TextField
                        required
                        id={`outlined-required-email-${index}`}
                        placeholder="Email"
                        value={user.email}
                        onChange={(e) => {
                          handleInputChange(index, "email", e.target.value);
                          setIsEmailValid(emailValid(e.target.value));
                        }}
                        error={user.email !== "" && !isEmailValid}
                        helperText={
                          user.email !== "" && !isEmailValid
                            ? "Invalid email"
                            : ""
                        }
                        InputProps={{ autoComplete: "off" }}
                      />
                    </Box>

                    <Box sx={{ width: "100%" }}>
                      <InputLabel
                        htmlFor={`outlined-required-firstname-${index}`}
                      >
                        First name *
                      </InputLabel>
                      <TextField
                        required
                        id={`outlined-required-firstname-${index}`}
                        placeholder="First name"
                        value={user.first_name || ""}
                        onChange={(e) =>
                          handleInputChange(index, "first_name", e.target.value)
                        }
                        InputProps={{ autoComplete: "off" }}
                      />
                    </Box>

                    <Box sx={{ width: "100%" }}>
                      <InputLabel
                        htmlFor={`outlined-required-lastname-${index}`}
                      >
                        Last name *
                      </InputLabel>
                      <TextField
                        required
                        id={`outlined-required-lastname-${index}`}
                        placeholder="Last name"
                        value={user.last_name || ""}
                        onChange={(e) =>
                          handleInputChange(index, "last_name", e.target.value)
                        }
                        InputProps={{ autoComplete: "off" }}
                      />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      gap: "16px",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ width: "100%" }}>
                      <InputLabel
                        htmlFor={`outlined-required-password-${index}`}
                      >
                        Password *
                      </InputLabel>
                      <TextField
                        required
                        id={`outlined-required-password-${index}`}
                        type="password"
                        placeholder="Password"
                        value={user.password || ""}
                        onChange={(e) => {
                          handleInputChange(index, "password", e.target.value);
                          setIsPasswordValid(passwordValid(e.target.value));
                        }}
                        error={user.password !== "" && !isPasswordValid}
                        helperText={
                          user.password !== "" && !isPasswordValid
                            ? "Atleast 8 digits, Uppercase, Lowercase, and Number"
                            : ""
                        }
                        InputProps={{
                          autoComplete: "new-password",
                          form: {
                            autoComplete: "off",
                          },
                        }}
                      />
                    </Box>

                    <Autocomplete
                      disableClearable
                      sx={{ width: "100%", my: 2 }}
                      id={`outlined-roles-${index}`}
                      options={roles}
                      getOptionLabel={(option) => option.name}
                      onChange={(event, newValue) =>
                        setUsers((prev) => {
                          const newUser = [...prev];
                          newUser[index].roles = [newValue?.name];
                          return newUser;
                        })
                      }
                      renderInput={(params) => (
                        <>
                          <InputLabel htmlFor={`outlined-roles-${index}`}>
                            Roles *
                          </InputLabel>
                          <TextField {...params} placeholder="Add role..." />
                        </>
                      )}
                    />
                    {user.roles[0] === "Inspection" && (
                      <Autocomplete
                        disableClearable
                        sx={{ width: "100%", my: 2 }}
                        id={`outlined-approver-${index}`}
                        options={approver}
                        getOptionLabel={(option) => option.first_name}
                        onChange={(event, newValue) =>
                          setUsers((prev) => {
                            const newUser = [...prev];
                            newUser[index].approver = [newValue?.id];
                            return newUser;
                          })
                        }
                        renderInput={(params) => (
                          <>
                            <InputLabel htmlFor={`outlined-roles-${index}`}>
                              Approve User
                            </InputLabel>
                            <TextField
                              {...params}
                              placeholder="Add approver..."
                            />
                          </>
                        )}
                      />
                    )}
                    <Box sx={{ width: "100%" }}>
                      <InputLabel
                        htmlFor={`outlined-required-signature-${index}`}
                      >
                        Signature *
                      </InputLabel>
                      <Box
                        sx={{
                          display: "flex",
                          gap: "16px",
                          alignItems: "center",
                        }}
                      >
                        <TextField
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];

                            if (file && file.type.startsWith("image/")) {
                              const reader = new FileReader();

                              reader.onloadend = () => {
                                const newUsers = [...users];
                                newUsers[index].signature = reader.result;
                                setUsers(newUsers);
                              };

                              reader.readAsDataURL(file);
                            }
                          }}
                          InputProps={{ autoComplete: "off" }}
                        />
                        {user.signature && (
                          <img
                            src={user.signature}
                            alt={`Signature ${index + 1}`}
                            width={48}
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>

                {users?.length > 1 && (
                  <Box>
                    <IconButton
                      aria-label="delete"
                      onClick={() => handleRemoveUser(index)}
                      sx={{ color: "#C62F35" }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </Box>
            ))}

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Button
                onClick={handleAddUser}
                disabled={users.length >= maxUsers}
                sx={{
                  padding: "8px 16px",
                  color: "#675DF4",
                  borderRadius: "8px",
                  textTransform: "unset",
                }}
              >
                Add another user
              </Button>
              <LoadingButton
                onClick={handleSubmit}
                variant="contained"
                disabled={users.some(
                  (user) =>
                    user.email === "" ||
                    user.first_name === "" ||
                    user.last_name === "" ||
                    user.roles.length === 0 ||
                    user.signature === "" ||
                    !emailValid(user.email) ||
                    !passwordValid(user.password)
                )}
                loading={isSubmitLoading}
                sx={{
                  backgroundColor: "#675DF4",
                  padding: "8px 16px",
                  color: "#FFFFFF",
                  textTransform: "unset",
                  borderRadius: "8px",
                  "&:hover": {
                    backgroundColor: "#7470F5",
                  },
                }}
              >
                Next
              </LoadingButton>
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default CreateUser;
