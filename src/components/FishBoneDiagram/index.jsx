import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import Axis from "./utils/Axis";
import Fishbone from "@hophiphip/react-fishbone";
import { useSelector } from "react-redux";

const preferableCanvasHeight = window.screen.height * 0.8;
const preferableCanvasWidth = Math.round(preferableCanvasHeight * 1.4142);

const lineConfig = [
  { color: "blue", width: 2 }, // Configuration for the first level
  { color: "green", width: 2 }, // Configuration for the second level
  { color: "red", width: 2 }, // Configuration for the third level
];
const NodeConfig = [{ fontSizeEm: "0.8" }];

const FishBoneDiagram = ({ data }) => {
  // useEffect(() => {
  //   console.log("Data object:", data);
  //   console.log("Is data object extensible?", Object.isExtensible(data));
  // }, [data]);

  const safeData =
    data && Object.isExtensible(data) ? data : JSON.parse(JSON.stringify(data));

  const { fetchdataFishBone } = useSelector((state) => state.inspection);

  const [diagramData, setDiagramData] = useState({
    title: "Missed Deadline",
    goal: "Missed Deadline",
    currentValue: "",
    previousValue: "",
    branches: [],
    originBranches: [],
    sorted: "unsorted",
    canvasWidth: preferableCanvasWidth,
    canvasHeight: preferableCanvasHeight,
    axisIdx: 0.75,
    rightAngle: 60,
    leftAngle: 120,
    isRightDirection: true,
    titleColor: "#333333",
    lineColor: "rgb(17,33,54)",
    childColor: " #A41404",
    branchColor: "#4A090D",
    goalColor: "#4A090D",
    titleFont: "Italic 14pt Helvetica",
    childFontSize: 11,
    childOptimalFontSize: 11,
    branchFontSize: 13,
    branchOptimalFontSize: 13,
    goalFontSize: 15,
  });

  const getCredential = (apiData) => {
    const {
      rightAngle,
      leftAngle,
      canvasWidth,
      canvasHeight,
      axisIdx,
      isRightDirection,
    } = diagramData;

    let canvas = document.getElementById("myCanvas");
    let angleDegree = isRightDirection ? rightAngle : leftAngle;
    let angleRadian = (angleDegree * Math.PI) / 180;
    let axisHeightPosition = Math.round(canvasHeight / 2) + 0.5;
    let axisLength = Math.round(canvasWidth * axisIdx) - 50;
    let leftEdge = Math.round((canvasWidth - axisLength) / 2);
    let rightEdge = Math.round((canvasWidth - axisLength) / 2);
    let topEdge = Math.round(canvasHeight * 0.08);
    let bottomEdge = Math.round(canvasHeight * 0.08);

    setDiagramData((prev) => ({
      ...prev,
      title: apiData?.ouput_array.title,
      goal: apiData?.ouput_array.goal,
      branches: apiData?.ouput_array.branches,
      originBranches: apiData?.ouput_array.branches,
      canvas,
      angleRadian,
      axisHeightPosition,
      axisLength,
      leftEdge,
      topEdge,
      rightEdge,
      bottomEdge,
    }));
  };

  useEffect(() => {
    getCredential(fetchdataFishBone);
  }, [fetchdataFishBone]);

  useEffect(() => {
    if (diagramData) {
      Axis(diagramData);
    }
  }, [diagramData]);

  return (
    <Box sx={{ width: "100%" }}>
      {/*<canvas*/}
      {/*  id="myCanvas"*/}
      {/*  width={diagramData?.canvasWidth}*/}
      {/*  height={diagramData?.canvasHeight}*/}
      {/*></canvas>*/}

      <Fishbone
        className="testPdf"
        items={safeData}
        wrapperStyle={{
          width: "100%",
          height: 500,
          // border:'1px solid',
          textAlign: "center",
        }}
        linesConfig={lineConfig}
        nodesConfig={NodeConfig}
      />
    </Box>
  );
};

export default FishBoneDiagram;
