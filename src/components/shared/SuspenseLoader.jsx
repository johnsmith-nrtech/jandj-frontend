import { Box } from "@mui/material";
import Loader from "../Loader";

const SuspenseLoader = () => {
  return (
    <Box height="100vh">
      <Loader />
    </Box>
  );
};

export default SuspenseLoader;
