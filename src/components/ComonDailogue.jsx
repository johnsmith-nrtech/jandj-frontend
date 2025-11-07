import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearChildQuestions,
  delInspectionClose,
} from "../Redux/features/FiveWhysTemplate";
import { setFetchTemplateData } from "../Redux/features/TemplateSlice";
import { LoadingButton } from "@mui/lab";

const CommonDialog = ({ children, open = false, handleClose, type }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );
  const deleteInspectionLoader = useSelector(
    (state) => state?.fivewhystartinspection
  );
  const param = useParams();

  const closeAgreeInspection = () => {
    localStorage.setItem("questionArray", JSON.stringify({}));
    localStorage.setItem("FMEA_parent_id", "");

    if (type === "template-5whys") {
      if (param.inspectionId && param.parameter) {
        navigate("/templates-5whys");
      } else {
        dispatch(delInspectionClose(inspection?.id))
          .then(dispatch(clearChildQuestions()))
          .then(() => navigate("/templates-5whys"))
          .catch((error) => console.error("close Inspection Error:", error));
      }
    } else if (type === "template-fishbone") {
      if (param.inspectionId && param.parameter) {
        navigate("/fish-bone");
      } else {
        dispatch(delInspectionClose(inspection?.id))
          .then(() => dispatch(setFetchTemplateData(null)))
          .then(() => navigate("/fish-bone"))
          .catch((error) => console.error("close Inspection Error:", error));
      }
    } else if (type === "template-FMEA") {
      navigate("/fmea");
    } else {
      navigate("/templates");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">{children}</DialogTitle>
      <DialogActions>
        <Button onClick={handleClose} sx={{ color: "green" }}>
          No
        </Button>
        <LoadingButton
          loading={deleteInspectionLoader.deleteInspectionLoader}
          onClick={closeAgreeInspection}
          sx={{ color: "red" }}
          autoFocus
        >
          Yes
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
};

CommonDialog.propTypes = {
  children: PropTypes.node.isRequired,
  open: PropTypes.bool,
  handleClose: PropTypes.func.isRequired,
  type: PropTypes.string,
};

export default CommonDialog;
