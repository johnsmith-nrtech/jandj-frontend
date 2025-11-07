import * as XLSX from "xlsx";

export const downloadExcel = ({ fetchData }) => {
  // Extract the questions as headers

  const RiskControl_Array = [
    "Occurance Level=P1*P2",
    "Severity Level",
    "Risk Level",
  ];

  const questions1 = fetchData?.pages[0].sections[0].questions?.map(
    (question) => question.title
  );

  // Add "Hazard #" as the first header
  const headers1 = ["Hazard #", ...questions1];
  const headers2 = headers1
    .map((header) => {
      if (header === "Before Risk Control" || header === "After Risk Control") {
        return [header, ...RiskControl_Array];
      }
      return [header];
    })
    .flat();

  const dublicateHeaders2 = headers1
    .map((header) => {
      if (header === "Before Risk Control" || header === "After Risk Control") {
        return [...RiskControl_Array];
      }
      return [header];
    })
    .flat();

  // Extract the answers and include "1" as the ID for "Hazard #"
  // const answers = fetchData?.pages[0].sections[0].questions?.map(
  //   (question) => fetchData?.answers[question.id]?.data?.answer || ""
  // );

  // Create a single row of answers with "Hazard #" ID
  // const data = [[1, ...answers]];

  console.log(headers1);
  console.log(headers2);
  console.log(dublicateHeaders2);
  // Create a worksheet with the headers as the header row
  const worksheet = XLSX.utils.aoa_to_sheet([headers2, dublicateHeaders2]);

  // Apply styling to make the header text bold
  // const range = XLSX.utils.decode_range(worksheet["!ref"]);
  // for (let C = range.s.c; C <= range.e.c; ++C) {
  //   const cell = worksheet[XLSX.utils.encode_cell({ r: 0, c: C })];
  //   if (cell) {
  //     cell.s = { font: { bold: true } };
  //   }
  // }

  // Define colSpan for specific headers like "Before Risk Control" or "After Risk Control"
  const merges = [];
  let colIndex = 0;

  headers2.forEach((header, idx) => {
    if (header === "Before Risk Control" || header === "After Risk Control") {
      merges.push({
        s: { r: 0, c: colIndex }, // start row and column (0-indexed)
        e: { r: 0, c: colIndex + 2 }, // end row and column, spanning 3 columns
      });
      colIndex += 3;
    } else {
      merges.push({
        s: { r: 0, c: colIndex },
        e: { r: 1, c: colIndex }, // Span across both rows for headers without children
      });
      colIndex += 1; // Move to the next column
    }
  });

  // Apply the merges
  worksheet["!merges"] = merges;

  console.log(merges);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Inspection Report");

  // Generate and download the Excel file
  XLSX.writeFile(workbook, `Inspection_Report_${parameter}.xlsx`);
  colIndex = 0;
};
