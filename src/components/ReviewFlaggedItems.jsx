/* eslint-disable react/prop-types */
import { Box, Button, Chip, Drawer, Typography } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useEffect } from "react";

const ReviewFlaggedItems = ({
  flaggedItems,
  openDrawer,
  setOpenDrawer,
  setFlaggedItems,
  submitFunction,
}) => {
  const handleSkip = (index) => {
    const updatedFlaggedItems = [...flaggedItems];

    updatedFlaggedItems.splice(index, 1);

    setFlaggedItems(updatedFlaggedItems);
  };

  useEffect(() => {
    if (openDrawer && flaggedItems.length <= 0) {
      submitFunction();
    }
  }, [flaggedItems]);

  return (
    <>
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        sx={{
          "& .MuiDrawer-paper, & .MuiDrawer-paperAnchorRight": {
            width: "400px",
            padding: "24px 16px",
            backgroundColor: "#FFFFFF",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography sx={{ fontSize: "20px" }}>
            Review flagged items
          </Typography>

          <Button
            sx={{
              color: "#4740D4",
              textTransform: "capitalize",
              fontSize: "16px",
            }}
            onClick={() => setFlaggedItems([])}
          >
            Skip all
          </Button>
        </Box>
        <Box sx={{ display: "grid", gap: "16px", margin: "24px 0" }}>
          {flaggedItems?.map((flagItem, index) => (
            <Box
              key={index}
              sx={{
                border: "1px solid #BFC6D4",
                borderRadius: "8px",
                padding: "16px",
                "&:hover": {
                  border: "1px solid #7470F5",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 0",
                }}
              >
                <Typography variant="caption" sx={{ color: "#545F70" }}>
                  {/* Title Page */}
                </Typography>
                <KeyboardArrowRightIcon
                  fontSize="small"
                  sx={{ color: "#545F70" }}
                />
              </Box>
              <Typography sx={{ fontSize: "16px" }}>
                {flagItem.questionName}
              </Typography>
              <Chip
                label={flagItem.title}
                sx={{
                  backgroundColor: flagItem.back_color,
                  color: "#FFFFFF",
                  margin: "8px 0",
                  fontSize: "12px",
                }}
              />
              <Box
                sx={{
                  paddingTop: "8px",
                  display: "flex",
                  justifyContent: "right",
                  gap: "8px",
                }}
              >
                <Button
                  sx={{
                    textTransform: "none",
                    color: "#4740D4",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "8px",
                    border: "1px solid #BFC6D4",
                    padding: "8px 16px",
                  }}
                  onClick={() => handleSkip(index)}
                >
                  Skip
                </Button>
                <Button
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
                  Create action
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default ReviewFlaggedItems;
