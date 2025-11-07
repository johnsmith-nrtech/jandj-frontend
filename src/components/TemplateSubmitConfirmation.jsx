import { useState } from "react";
import PropTypes from "prop-types";
import Poupup from "./shared/Poupup";
import { Box, Alert, InputAdornment, IconButton } from "@mui/material";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { CheckLogin } from "../requests/services/auth";
import { LoadingButton } from "@mui/lab";
import JNJLogo from "../assets/imgs/jnj-logo.png";
import { SaveTemplate, InspectionUpdate } from "../requests/services/template";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearChildQuestions,
  clearData,
} from "../Redux/features/FiveWhysTemplate";
import toast from "react-hot-toast";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const TemplateSubmitConfirmation = ({
  open,
  handleClose,
  reason,
  setReason,
  templateId,
}) => {
  const navigate = useNavigate();
  const { parameter, inspectionId } = useParams();
  const dispatch = useDispatch();
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );

  const locationURL = useLocation();

  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [loginStatus, setLoginStatus] = useState(false);
  const handleNext = () => {
    if (reason) {
      setShowLoginForm(true);
    }
  };

  const onSubmitTemplate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await CheckLogin(loginData.email, loginData.password);
      if (response.data.success) {
        const retrievedArray = localStorage.getItem("questionArray");
        const retrievedDataJSON = JSON.parse(retrievedArray);
        const parent_id = localStorage.getItem("FMEA_parent_id");
        const templateAction = inspectionId ? InspectionUpdate : SaveTemplate;

        const templateData = {
          template_id: parameter ? parameter : templateId,
          reason: reason,
          questions: retrievedDataJSON,
          status: "completed",
          inspection_id: inspectionId || inspection?.id,
          parent_id: parent_id ? Number(parent_id) : "",
        };

        await templateAction(templateData);

        localStorage.setItem("questionArray", JSON.stringify({}));

        if (
          locationURL.pathname === `/template/${parameter}` ||
          locationURL.pathname ===
            `/template-apqp-resume/${parameter}/${inspectionId}`
        ) {
          navigate("/inspections");
        } else if (
          locationURL.pathname === `/template-5whys/${parameter}` ||
          locationURL.pathname ===
            `/template-5whys/${parameter}/${inspectionId}` ||
          locationURL.pathname ===
            `/template-5whys-resume/${parameter}/${inspectionId}`
        ) {
          dispatch(clearChildQuestions());
          dispatch(clearData());
          navigate("/inspections-5whys");
        } else if (
          locationURL.pathname === `/template-fishbone/${parameter}` ||
          locationURL.pathname ===
            `/template-fishbone-resume/${parameter}/${inspectionId}`
        ) {
          navigate("/inspections-fishbone");
        } else if (
          locationURL.pathname === "/fmea-template/fmea_design" ||
          locationURL.pathname === "/fmea-template/fmea_process" ||
          locationURL.pathname === `/fmea-template/${parameter}` ||
          locationURL.pathname ===
            `/fmea-template-resume/${parameter}/${inspectionId}`
        ) {
          navigate("/inspections-fmea");
        }
      } else {
        setLoginStatus(true);
      }
    } catch (error) {
      toast.error("Invalid Username/Password ");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordVisibility = () => {
    setLoginData({ ...loginData, showPassword: !loginData.showPassword });
  };

  return (
    <Poupup
      open={open}
      handleClose={handleClose}
      sx={{
        bgColor: "red",
      }}
    >
      {!showLoginForm && (
        <Box>
          <Typography mb={1} textAlign={"center"}>
            Type Reason For Signature
          </Typography>
          <TextField
            value={reason}
            multiline
            rows={4}
            fullWidth
            size="small"
            placeholder="Reason For Signature"
            variant="outlined"
            onChange={(e) => setReason(e.target.value)}
          />

          <Box className={"text-end"}>
            <Button
              className="mt-3"
              variant="contained"
              onClick={handleNext}
              disabled={!reason}
            >
              Next
            </Button>
          </Box>
        </Box>
      )}
      {showLoginForm && (
        <Box
          component={"form"}
          noValidate
          autoComplete="off"
          onSubmit={onSubmitTemplate}
        >
          <Box mb={3} textAlign={"center"}>
            <img src={JNJLogo} alt="Logo" width={200} className="mx-auto" />
          </Box>
          <Typography mb={2} textAlign={"center"}>
            By entering your user ID and password you are executing the
            electronic signature, which is the legally binding equivalent of a
            traditional handwritten signature.
          </Typography>

          <Box>
            <Typography>E-mail</Typography>

            <TextField
              autoComplete="off"
              fullWidth
              size="small"
              type="text"
              variant="outlined"
              InputProps={{
                autoComplete: "new-password",
                form: {
                  autoComplete: "off",
                },
              }}
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              sx={{
                marginBottom: 2,
              }}
            />
          </Box>
          <Box>
            <Typography>Password</Typography>

            <TextField
              autoComplete="off"
              fullWidth
              size="small"
              type={loginData.showPassword ? "text" : "password"}
              variant="outlined"
              InputProps={{
                autoComplete: "new-password",
                form: {
                  autoComplete: "off",
                },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handlePasswordVisibility} edge="end">
                      {loginData.showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />
          </Box>

          {loginStatus && (
            <Alert sx={{ mt: 2 }} severity="error">
              Login Failed
            </Alert>
          )}
          <Box className={"text-center"}>
            <LoadingButton
              className="mt-3"
              loading={isLoading}
              variant="contained"
              color="primary"
              type="submit"
              sx={{
                bgcolor: "#d61200",
                "&: hover": {
                  bgcolor: "#d61229",
                },
              }}
            >
              Confirm
            </LoadingButton>
          </Box>
        </Box>
      )}
    </Poupup>
  );
};

TemplateSubmitConfirmation.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  reason: PropTypes.string,
  setReason: PropTypes.func,
  templateId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default TemplateSubmitConfirmation;
