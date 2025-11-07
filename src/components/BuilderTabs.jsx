/* eslint-disable react/prop-types */
import PropTypes from "prop-types";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { LoadingButton } from "@mui/lab";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ background: "#e9eef6" }}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

const BuilderTabs = ({ tabs, onSave, isLoading }) => {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          zIndex: "1",
          background: "white",
          borderBottom: 1,
          width: "100%",
          padding: "10px",
          position: "fixed",
          borderColor: "divider",
          paddingTop: "10px",
          paddingLeft: "10px",
        }}
      >
        <Box
          sx={{
            marginTop: "10px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Button variant="outlined" onClick={() => navigate(-1)}>
              Back
            </Button>
          </Box>
          <LoadingButton
            loading={isLoading}
            variant="contained"
            onClick={onSave}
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
            Save
          </LoadingButton>
        </Box>
      </Box>

      {tabs.map((tab, indexTab) => (
        <CustomTabPanel key={`tabBox-${indexTab}`} value={0} index={indexTab}>
          {tab.child}
        </CustomTabPanel>
      ))}
    </Box>
  );
};

export default BuilderTabs;
