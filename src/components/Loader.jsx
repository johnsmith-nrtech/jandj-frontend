import { Box } from "@mui/material";

const Loader = () => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="100%"
    >
      <Box className="spinner">
        <Box className="bounce1"></Box>
        <Box className="bounce2"></Box>
        <Box className="bounce3"></Box>
      </Box>
    </Box>
  );
};

export default Loader;
