import { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import {
  // SiteLabelStore,
  SiteLabel,
  SiteLabelUpdateAll,
} from "../../requests/services/labels";
import PropTypes from "prop-types";

const SiteLabels = ({ openDialog, handleCloseDialog }) => {
  const [labelValues, setLabelValues] = useState([{}]);

  useEffect(() => {
    SiteLabel()
      .then((response) => {
        console.log("Labels:", response.data.data);
        setLabelValues(response.data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handleDialogSubmit = async () => {
    // SiteLabelStore({ labels: labelsData });

    SiteLabelUpdateAll({ labels: labelValues }).then((response) => {
      console.log(response);
    });

    console.log("Labels Check", labelValues);
    handleCloseDialog();
  };

  const handleLabelInputChange = (index, value) => {
    setLabelValues((prev) => {
      const newArray = [...prev];
      newArray[index]["name"] = value;
      return newArray;
    });
  };

  return (
    <>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Customize site labels</DialogTitle>
        <DialogContent
          sx={{
            minWidth: "560px",
            padding: "0 24px",
            overflowY: "auto !important",
          }}
        >
          <p>
            Use labels that match the terminology used in your organization.
            They&apos;ll be updated everywhere across Johnson&Johnson.
          </p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {labelValues.map((label, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: `0 16px`,
                  marginLeft: `${index * 24}px`,
                }}
              >
                {index !== 4 && <KeyboardArrowDownIcon />}
                {index === 4 && <LocalOfferIcon />}
                <TextField
                  placeholder={label.name ? label.name : "please write"}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  size="small"
                  value={label.name}
                  onChange={(e) =>
                    handleLabelInputChange(index, e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDialogSubmit}
            color="primary"
          >
            Update Labels
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

SiteLabels.propTypes = {
  openDialog: PropTypes.bool,
  handleCloseDialog: PropTypes.func,
};

export default SiteLabels;
