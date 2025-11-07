/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { Box, Typography, Card } from "@mui/material";
import BaseUrl from "../requests/api";

const AnswerCard = (props) => {
  return (
    <>
      <Card
        sx={{
          mb: 3,
          p: 3,
        }}
      >
        <Typography>{props.givenQuestion}</Typography>

        {props.answerOfQuestion == "yes" && (
          <Typography
            variant="h6"
            sx={{
              padding: "8px 12px",
              fontSize: "14px",
              color: "white",
              background: "rgb(0, 175, 0)",
              maxWidth: "fit-content",
              borderRadius: "16px",
            }}
          >
            {props.answerOfQuestion}
          </Typography>
        )}
        {props.answerOfQuestion == "no" && (
          <Typography
            variant="h6"
            sx={{
              padding: "8px 12px",
              fontSize: "14px",
              color: "white",
              background: "red",
              maxWidth: "fit-content",
              borderRadius: "16px",
            }}
          >
            {props.answerOfQuestion}
          </Typography>
        )}
        {props.answerOfQuestion != "no" && props.answerOfQuestion != "yes" && (
          <Typography variant="h6">{props.answerOfQuestion}</Typography>
        )}
        <Typography variant="span">{props.noteOfQuestion}</Typography>
        {props.signature != null && (
          <>
            <Box className="signature-area">
              <img src={props.signature} alt="" />
            </Box>
          </>
        )}

        {props.files?.length > 0 && (
          <>
            <Box sx={{ backgroundColor: "#F8F9FC" }}>
              <Typography p={1} variant="subtitle1">
                Photos
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 0",
                }}
              >
                {props.files.map((f, i) => (
                  <Box
                    className="signature-area"
                    key={i}
                    sx={{ backgroundColor: "#E9EEF6", borderRadius: "8px" }}
                  >
                    <img src={BaseUrl + "/storage/" + f.path} alt="" />
                  </Box>
                ))}
              </Box>
            </Box>
          </>
        )}
      </Card>
      {props?.childrenQuestion?.length > 0 &&
        props?.childrenQuestion?.map((child, index) => (
          <AnswerCard
            answerFiles={
              props?.answersArray[child.id]?.data?.files
                ? props?.answersArray[child.id]?.data?.files
                : ""
            }
            answerOfQuestion={
              props.answersArray[child.id]?.data.answer === null
                ? "N/A"
                : props.answersArray[child.id]?.data.answer
            }
            noteOfQuestion={
              props.answersArray[child.id]?.data.notes === null
                ? ""
                : props.answersArray[child.id]?.data.notes
            }
            givenQuestion={child.title === null ? "" : child.title}
            signature={props.answersArray[child.id]?.data.signature}
            files={props.answersArray[child.id]?.data.files}
            childrenQuestion={child.children}
            key={index}
          />
        ))}
    </>
  );
};

export default AnswerCard;
