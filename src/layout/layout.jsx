import { useState } from "react";
import { Outlet, Link as RouterLink } from "react-router-dom";
import { Box, Stack, Button, Link, useTheme, Typography } from "@mui/material";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { FeedbackOutlined } from "@mui/icons-material";
import FeedBackModal from "../components/FeedBack";
import JnJImg from "../assets/imgs/jnj-logo.png";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const calc = () => {
  return "calc(100vh - 50px)";
};

const Layout = () => {
  const theme = useTheme();
  const stackHeight = calc();

  const { currentUserInfo, currentUserInfoloading } = useSelector(
    (state) => state.user
  );

  const [openFeedBack, setOpenFeedBack] = useState(false);

  return (
    <Stack direction={"row"} height={"100%"}>
      <Box height={"auto"} bgcolor={"white"}>
        <Stack
          bgcolor="white"
          height={stackHeight}
          sx={{
            width: { xs: "100%", sm: "14.75rem" },
          }}
        >
          <Stack
            zIndex={100}
            sx={{
              [theme.breakpoints.up("sm")]: {
                width: "14.75rem",
                borderRight: "1px solid rgb(191, 198, 212)",
                position: "fixed",
                top: 0,
                left: 0,
                bottom: 0,
              },
            }}
          >
            <Stack
              direction={"row"}
              justifyContent={"center"}
              sx={{
                height: { xs: "4rem", sm: "auto" },
              }}
            >
              <Link component={RouterLink} to={"/dashboard"}>
                <Box px={3} pt={4} pb={3}>
                  <img
                    src={JnJImg}
                    alt="Logo"
                    style={{ maxwidthWidth: "180px" }}
                  />
                </Box>
              </Link>
            </Stack>
            <Sidebar />
          </Stack>
        </Stack>
      </Box>

      <Box flex={1}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          p={1}
          bgcolor={"white"}
        >
          {currentUserInfoloading ? (
            <Loader />
          ) : (
            <Typography variant="h6">
              Hello,{" "}
              {currentUserInfo?.first_name + " " + currentUserInfo?.last_name} !
            </Typography>
          )}

          <Button
            variant="outlined"
            onClick={() => setOpenFeedBack(true)}
            sx={{ color: "#1976d2", textTransform: "none" }}
          >
            <FeedbackOutlined /> <span className="ms-2">Send Feedback</span>
          </Button>
          <FeedBackModal open={openFeedBack} setOpen={setOpenFeedBack} />
        </Stack>
        <Outlet />
      </Box>
      <Box width={"100%"} style={{ position: "fixed", bottom: 0 }}>
        <Footer sx={{ listStyle: "none" }}>
          {/* All Rights Reserved {new Date().getFullYear()} JandJ Corporation */}
          <li className="pointer text-decoration-none ">
            Powered by {""}
            <a
              className=""
              href="https://www.netrootstech.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              NetRoots Technologies
            </a>
          </li>
        </Footer>
      </Box>
    </Stack>
  );
};

export default Layout;
