/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Modal,
  TextField,
  Stack,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
} from "@mui/material";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { cutsomRepeatsTitle } from "./styles";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: "0.5rem",
  boxShadow: 24,
  p: "1.5rem",
};

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const daysOfMonth = Array.from({ length: 31 }, (_, i) => i + 1);

const CustomRepeat = ({
  openCustomRepeat,
  setCustomRepeatOpen,
  setFormField,
}) => {
  const [listRepeatEvery, setListRepeatEvery] = useState("day");
  const [dayValue, setDayValue] = useState("1");
  const [dayMonthValue, setMonthDayValue] = useState("1");

  const [weekDayValue, setWeekDayValue] = useState({
    Monday: false,
    Tuesday: false,
    Wednesday: false,
    Thursday: false,
    Friday: false,
    Saturday: false,
    Sunday: false,
  });
  // every radiobox
  const [monthOption, setMonthOption] = useState("day");
  // every end
  const [endOption, setEndOption] = useState("never");

  const [repeatEveryMonthWeekDay, setRepeatEveryMonthWeekDay] = useState({
    weekNo: "first",
    weekDay: "Monday",
  });

  const [everyEndOption, setEveryEndOption] = useState({
    on: dayjs().startOf("day"),
    after: "occurence",
  });

  const [customFinalValue, setCustomFinalvalue] = useState();

  const handleGetValue = () => {
    const numVal = Number(dayValue);
    if (listRepeatEvery === "day") {
      if (numVal === 1) {
        if (endOption === "never") {
          setCustomFinalvalue("daily");
        } else if (endOption === "on") {
          setCustomFinalvalue(
            `Every day until ${everyEndOption.on.format("YYYY-MM-DD")}`
          );
        } else if (endOption === "after") {
          setCustomFinalvalue(`Every day for ${everyEndOption.after} times`);
        }
      } else {
        if (endOption === "never") {
          setCustomFinalvalue(`Every ${numVal} Days`);
        } else if (endOption === "on") {
          setCustomFinalvalue(
            `Every ${numVal} days until ${everyEndOption.on.format(
              "YYYY-MM-DD"
            )}`
          );
        } else if (endOption === "after") {
          setCustomFinalvalue(
            `Every ${numVal} days for ${everyEndOption.after} times`
          );
        }
      }
    } else if (listRepeatEvery === "week") {
      const checkedDaysKeys = Object.entries(weekDayValue)
        .filter(([day, isChecked]) => isChecked)
        .map(([day]) => day);

      const checkedDaysString = checkedDaysKeys.join(", ");

      if (endOption === "never") {
        setCustomFinalvalue(`Every ${numVal} Weeks on ${checkedDaysString}`);
      } else if (endOption === "on") {
        setCustomFinalvalue(
          `Every ${numVal} Weeks on ${checkedDaysString} until ${everyEndOption.on.format(
            "YYYY-MM-DD"
          )}`
        );
      } else if (endOption === "after") {
        setCustomFinalvalue(
          `Every ${numVal} Weeks on ${checkedDaysString} for ${everyEndOption.after} times`
        );
      }
    } else if (listRepeatEvery === "month") {
      if (monthOption === "day") {
        if (dayMonthValue === "1") {
          if (endOption === "never") {
            setCustomFinalvalue("Every Month on the 1st");
          } else if (endOption === "on") {
            setCustomFinalvalue(
              `Every ${numVal} month until ${everyEndOption.on.format(
                "YYYY-MM-DD"
              )}`
            );
          } else if (endOption === "after") {
            setCustomFinalvalue(
              `Every month for ${everyEndOption.after} times`
            );
          }
        } else {
          if (endOption === "never") {
            numVal === 1
              ? setCustomFinalvalue(`Every Month on the ${dayMonthValue}th`)
              : setCustomFinalvalue(
                  `Every ${numVal} months on the ${dayMonthValue}th`
                );
          } else if (endOption === "on") {
            numVal === 1
              ? setCustomFinalvalue(
                  `Every Month on the ${dayMonthValue}th until ${everyEndOption.on.format(
                    "YYYY-MM-DD"
                  )}`
                )
              : setCustomFinalvalue(
                  `Every ${numVal} months on the ${dayMonthValue}th until ${everyEndOption.on.format(
                    "YYYY-MM-DD"
                  )}`
                );
          } else if (endOption === "after") {
            numVal === 1
              ? setCustomFinalvalue(
                  `Every Month on the ${dayMonthValue}th for ${everyEndOption.after} times`
                )
              : setCustomFinalvalue(
                  `Every ${numVal} months on the ${dayMonthValue}th for ${everyEndOption.after} times`
                );
          }
        }
      } else {
        if (endOption === "never") {
          numVal === 1
            ? setCustomFinalvalue(
                `Every Month on ${repeatEveryMonthWeekDay.weekDay}`
              )
            : setCustomFinalvalue(
                `Every ${numVal} months on ${repeatEveryMonthWeekDay.weekDay}`
              );
        } else if (endOption === "on") {
          numVal === 1
            ? setCustomFinalvalue(
                `Every Month on ${
                  repeatEveryMonthWeekDay.weekDay
                } until ${everyEndOption.on.format("YYYY-MM-DD")}`
              )
            : setCustomFinalvalue(
                `Every ${numVal} months on ${
                  repeatEveryMonthWeekDay.weekDay
                } until ${everyEndOption.on.format("YYYY-MM-DD")}`
              );
        } else if (endOption === "after") {
          numVal === 1
            ? setCustomFinalvalue(
                `Every Month  ${repeatEveryMonthWeekDay.weekDay} ${everyEndOption.after} times`
              )
            : setCustomFinalvalue(
                `Every ${numVal} months  ${repeatEveryMonthWeekDay.weekDay} ${everyEndOption.after} times`
              );
        }
      }
    } else {
      if (numVal === 1) {
        if (endOption === "never") {
          setCustomFinalvalue("annually");
        } else if (endOption === "on") {
          setCustomFinalvalue(
            `Every year until ${everyEndOption.on.format("YYYY-MM-DD")}`
          );
        } else if (endOption === "after") {
          setCustomFinalvalue(`Every year for ${everyEndOption.after} times`);
        }
      } else {
        if (endOption === "never") {
          setCustomFinalvalue(`Every ${numVal} years`);
        } else if (endOption === "on") {
          setCustomFinalvalue(
            `Every ${numVal} years until ${everyEndOption.on.format(
              "YYYY-MM-DD"
            )}`
          );
        } else if (endOption === "after") {
          setCustomFinalvalue(
            `Every ${numVal} years for ${everyEndOption.after} times`
          );
        }
      }
    }
    setCustomRepeatOpen(false);
  };

  // reset value when Repeat Every Option chnage
  useEffect(() => {
    setMonthOption("day");
    setRepeatEveryMonthWeekDay({
      weekNo: "first",
      weekDay: "Monday",
    });
  }, [listRepeatEvery]);

  useEffect(() => {
    if (customFinalValue) {
      setFormField((prevUser) => ({
        ...prevUser,
        customRepeat: customFinalValue,
      }));
    }
  }, [customFinalValue]);

  const handleClose = () => setCustomRepeatOpen(false);

  return (
    <>
      <Modal open={openCustomRepeat} onClose={handleClose}>
        <Box sx={style}>
          <Box mb={"0.75rem"}>
            <Typography sx={cutsomRepeatsTitle} variant="h6" component="h2">
              Repeats every
            </Typography>
            <Stack direction={"row"} gap={1}>
              <TextField
                type="number"
                size="small"
                value={dayValue}
                error={dayValue < 1 || dayValue > 100}
                onChange={(e) => setDayValue(e.target.value)}
                inputProps={{ min: 1, max: 100 }}
              />
              <Select
                value={listRepeatEvery}
                onChange={(e) => setListRepeatEvery(e.target.value)}
                fullWidth
                size="small"
              >
                <MenuItem value={"day"}>Day</MenuItem>
                <MenuItem value={"week"}>Week</MenuItem>
                <MenuItem value={"month"}>Month</MenuItem>
                <MenuItem value={"year"}>Year</MenuItem>
              </Select>
            </Stack>
            {(dayValue < 1 || dayValue > 100) && (
              <p className="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeSmall MuiFormHelperText-contained MuiFormHelperText-filled css-k4qjio-MuiFormHelperText-root">
                Please enter a non-decimal number above 0 and below 100.
              </p>
            )}
            <Box mt={2}>
              {listRepeatEvery === "week" ? (
                <Stack direction={"row"} gap={3.8}>
                  {daysOfWeek.map((dayItem, index) => (
                    <FormControlLabel
                      key={index}
                      sx={{ margin: 0, "& .MuiButtonBase-root": { px: 0 } }}
                      control={
                        <Checkbox
                          checked={weekDayValue[dayItem]}
                          onChange={(e) =>
                            setWeekDayValue({
                              ...weekDayValue,
                              [e.target.name]: e.target.checked,
                            })
                          }
                          name={dayItem}
                        />
                      }
                      label={dayItem.slice(0, 2)}
                      labelPlacement="top"
                    />
                  ))}
                </Stack>
              ) : listRepeatEvery === "month" ? (
                <Box>
                  <RadioGroup
                    value={monthOption}
                    name="every"
                    onChange={(e) => setMonthOption(e.target.value)}
                  >
                    <Stack direction={"row"}>
                      <FormControlLabel value="day" control={<Radio />} />
                      <Select
                        value={dayMonthValue}
                        onChange={(e) => setMonthDayValue(e.target.value)}
                        fullWidth
                        size="small"
                        disabled={monthOption === "weekday"}
                      >
                        {daysOfMonth.map((day, index) => (
                          <MenuItem value={day} key={index}>
                            Day {day}
                          </MenuItem>
                        ))}
                      </Select>
                    </Stack>
                    <Stack direction={"row"} mt={"1rem"}>
                      <FormControlLabel value="weekday" control={<Radio />} />
                      <Stack direction={"row"} gap={1} width={"100%"}>
                        <Select
                          value={repeatEveryMonthWeekDay.weekNo}
                          onChange={(e) =>
                            setRepeatEveryMonthWeekDay({
                              ...repeatEveryMonthWeekDay,
                              weekNo: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                          disabled={monthOption === "day"}
                        >
                          <MenuItem value={"first"}>First</MenuItem>
                          <MenuItem value={"second"}>Second</MenuItem>
                          <MenuItem value={"third"}>Third</MenuItem>
                          <MenuItem value={"fourth"}>Fourth</MenuItem>
                          <MenuItem value={"last"}>Last</MenuItem>
                        </Select>
                        <Select
                          value={repeatEveryMonthWeekDay.weekDay}
                          onChange={(e) =>
                            setRepeatEveryMonthWeekDay({
                              ...repeatEveryMonthWeekDay,
                              weekDay: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                          disabled={monthOption === "day"}
                        >
                          {daysOfWeek.map((dayItem, index) => (
                            <MenuItem key={index} value={dayItem}>
                              {dayItem}
                            </MenuItem>
                          ))}
                        </Select>
                      </Stack>
                    </Stack>
                  </RadioGroup>
                </Box>
              ) : null}
            </Box>
          </Box>
          <Box mb={"0.75rem"}>
            <Typography sx={cutsomRepeatsTitle} variant="h6" component="h2">
              Ends
            </Typography>
            <RadioGroup
              value={endOption}
              name="end"
              onChange={(e) => setEndOption(e.target.value)}
            >
              <Stack direction={"row"}>
                <FormControlLabel
                  value="never"
                  label={"Never"}
                  control={<Radio />}
                />
              </Stack>
              <Stack direction={"row"}>
                <FormControlLabel value="on" label={"On"} control={<Radio />} />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    disabled={endOption === "never" || endOption === "after"}
                    value={everyEndOption.on}
                    size={"small"}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiInputBase-input": {
                          padding: "8.5px 14px",
                        },
                      },
                    }}
                    onChange={(value) =>
                      setEveryEndOption({ ...everyEndOption, on: value })
                    }
                  />
                </LocalizationProvider>
              </Stack>
              <Stack direction={"row"} mt={"1rem"}>
                <FormControlLabel
                  value="after"
                  label={"After"}
                  control={<Radio />}
                />
                <TextField
                  fullWidth
                  type="number"
                  size="small"
                  placeholder="Occurence"
                  value={everyEndOption.after}
                  error={everyEndOption.after < 1 || everyEndOption.after > 100}
                  disabled={endOption === "never" || endOption === "on"}
                  onChange={(e) =>
                    setEveryEndOption({
                      ...everyEndOption,
                      after: e.target.value,
                    })
                  }
                  inputProps={{ min: 1, max: 100 }}
                />
              </Stack>
            </RadioGroup>
          </Box>
          <Stack
            direction={"row"}
            justifyContent={"end"}
            sx={{ marginTop: "1rem" }}
            gap={2}
          >
            <Button variant="outlined" color="primary" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleGetValue}
              disabled={dayValue < 1 || dayValue > 100}
            >
              Done
            </Button>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default CustomRepeat;
