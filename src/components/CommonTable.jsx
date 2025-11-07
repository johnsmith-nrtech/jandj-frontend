/* eslint-disable react/prop-types */
/* eslint-disable no-prototype-builtins */
// import cogIcon from "../css/icons/cog.svg";
import { useState, useEffect } from "react";
// import upArrowIcon from "../css/icons/up-arrow.svg";
// import downArrowIcon from "../css/icons/down-arrow.svg";
import { Box } from "@mui/material";
import dayjs from "dayjs";
import Loader from "./Loader";

const CommonTable = ({
  rows = [],
  columns = [],
  setPageObj = () => {},
  pageObj = {
    search: "",
    filters: {},
    perPage: 8,
    total: "",
    sort: {},
  },
  sortedDatesApply = false,
}) => {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: null,
  });

  const [header, setHeader] = useState([]);

  const [pageNumber, setPageNumber] = useState(1);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setHeader([
      ...columns.map((col) => {
        return { ...col, show: true };
      }),
    ]);
  }, [columns, rows]);

  useEffect(() => {
    if (header.length > 0) {
      setLoading(false);
    }
  }, [header]);

  const handleChangeTableSettings = (key, val) => {
    setPageObj({ ...pageObj, [key]: val });
  };

  const sortableColumns = header.filter((column) => column.sortable);
  const initialArrowDirection = Object.fromEntries(
    sortableColumns.map((column) => [column.key, null])
  );
  const [arrowDirection, setArrowDirection] = useState(initialArrowDirection);

  const handleSort = (key) => {
    console.log("key", key);
    let direction = "desc";
    if (sortConfig.key === key && sortConfig.direction === "desc") {
      direction = "asc";
    }

    const updatedArrowDirection = header.reduce((acc, column) => {
      acc[column.field] =
        column.field === key ? (direction === "desc" ? "" : "") : null;
      return acc;
    }, {});

    setArrowDirection(updatedArrowDirection);
    handleChangeTableSettings("sort", { key, direction });
  };

  const sortedData = rows ? [...rows] : [];

  if (sortConfig.key) {
    sortedData.sort((a, b) => {
      const keyA = a[sortConfig.key];
      const keyB = b[sortConfig.key];

      if (keyA < keyB) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (keyA > keyB) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }

  const groupedData = rows?.reduce((acc, item) => {
    const date = dayjs(item.createdAt).format("D MMM YYYY");
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Extract sorted date keys
  const sortedDates = groupedData && Object.keys(groupedData).sort();

  const startIndex = (pageNumber - 1) * pageObj.perPage;
  const endIndex = startIndex + pageObj.perPage;
  const paginatedData = sortedData.slice(startIndex, endIndex);

  return (
    <Box>
      <Box className="border-custom-gray rounded-md overflow-hidden overflow-x-auto">
        <table className="table w-full align-top">
          <thead>
            <tr className="bg-custom-light-blue rounded-top-2 fs-custom-12 align-middle">
              {header &&
                header?.map((column) => {
                  // console.log("column",column);
                  return (
                    column.show && (
                      <th
                        style={{ width: column.width ? column.width : "100%" }}
                        key={column.field}
                        className={`bg-transparent p-3 fw-normal text-custom-black ${
                          column.field == "action"
                            ? "d-flex justify-content-center"
                            : ""
                        }`}
                        colSpan={column.colSpan ? column.colSpan : ""}
                      >
                        {column.field == "action" ? (
                          <Box>Actions</Box>
                        ) : column.sortable == false ? (
                          column.headerName
                        ) : (
                          <Box className="d-flex gap-3">
                            <button
                              className="btn btn-link text-custom-black fs-custom-12 p-0"
                              onClick={() => handleSort(column.field)}
                            >
                              {column.headerName}
                            </button>
                            <img src={arrowDirection[column.field]} />
                          </Box>
                        )}
                      </th>
                    )
                  );
                })}
            </tr>
          </thead>

          {loading ? (
            <tbody>
              <tr style={{ backgroundColor: "crimson" }}>
                <td colSpan={header.length + 1}>
                  <Loader />
                </td>
              </tr>
            </tbody>
          ) : (
            <>
              {sortedDatesApply ? (
                sortedDates.map((date, index) => (
                  <tbody key={`body-${index}`}>
                    <tr
                      key={date}
                      className="fs-custom-14 align-middle table-custom-shadow tableTimeRow"
                    >
                      <td colSpan={header.length + 1}>
                        <span className=" fs-5">
                          {dayjs(date).format("D MMM YYYY")}
                        </span>
                      </td>
                    </tr>
                    {groupedData[date].map((data, inData) => (
                      <tr
                        className="fs-custom-14 align-middle table-custom-shadow"
                        key={`row-${inData}`}
                      >
                        {header.map((header, inHeader) => (
                          <td
                            key={`row-${inData}-${inHeader}`}
                            style={{
                              width: header.width
                                ? `${header.width}px`
                                : "100%",
                            }}
                            className="p-3"
                            colSpan={data.colSpan ? data.colSpan : ""}
                          >
                            {header.hasOwnProperty("renderCell")
                              ? header.renderCell({ row: data })
                              : data[header.field]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))
              ) : !paginatedData ? (
                <Loader />
              ) : (
                paginatedData.map((data, index) => (
                  <tbody key={index}>
                    <tr className="fs-custom-14 align-middle table-custom-shadow">
                      {header.map((header, index) => (
                        <td
                          key={index}
                          style={{
                            width: header.width ? `${header.width}px` : "100%",
                          }}
                          className="p-3"
                          colSpan={data.colSpan ? data.colSpan : ""}
                        >
                          {header.hasOwnProperty("renderCell")
                            ? header.renderCell({ row: data })
                            : data[header.field]}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                ))
              )}
            </>
          )}
        </table>
        {!loading && rows?.length === 0 && (
          <Box className="py-4">
            <p className="text-custom-black text-center fw-medium">
              No results
            </p>
            <p className="text-custom-gray fs-custom-14 text-center">
              Try again with different search terms or filters
            </p>
          </Box>
        )}
      </Box>

      <Box
        className="d-flex align-middle gap-3 py-3 justify-content-end"
        sx={{ alignItems: "center" }}
      >
        <button
          type="button"
          className="btn btn-link text-decoration-none btn-custom-magenda fs-custom-14 fw-medium p-custom-12-20 rounded-3"
          onClick={() =>
            handleChangeTableSettings("page", setPageNumber(pageNumber - 1))
          }
          disabled={pageNumber === 1}
        >
          Previous
        </button>
        <Box>
          <Box className="fs-custom-14 text-custom-gray">{`Page ${pageNumber} of ${Math.ceil(
            sortedData.length / pageObj.perPage
          )}`}</Box>
        </Box>
        <button
          type="button"
          className="btn btn-link text-decoration-none btn-custom-magenda fs-custom-14 fw-medium p-custom-12-20 rounded-3"
          onClick={() =>
            handleChangeTableSettings("page", setPageNumber(pageNumber + 1))
          }
          disabled={
            pageNumber === Math.ceil(sortedData.length / pageObj.perPage)
          }
        >
          Next
        </button>
      </Box>
    </Box>
  );
};

export default CommonTable;
