import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import AuditLogsTable from "../components/AuditLogsTable";
import CustomFilter from "../components/AuditLogsTable/CustomFilter";
import { LogsIndex } from "../requests/services/auditLogs";
import dayjs from "dayjs";

const columns = [
  {
    id: "type",
    label: "Interface",
    minWidth: 170,
    align: "start",
  },
  {
    id: "model_id",
    label: "ID",
    minWidth: 170,
    align: "start",
  },
  { id: "action", label: "Event", minWidth: 100, align: "center" },
  { id: "user", label: "By", minWidth: 170, align: "center" },

  {
    id: "created_at",
    label: "Date and Time",
    minWidth: 170,
    align: "right",
  },
];

const AuditLogs = () => {
  const [auditLogsList, setAuditLogsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});

  const handleFilterChange = (filterName, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [filterName]: value,
    }));
  };

  useEffect(() => {
    setLoading(true);
    LogsIndex()
      .then((response) => {
        let filteredData = response.data.data;

        // Interface filter
        if (filters.interface) {
          filteredData = filteredData.filter(
            (item) => item.type === filters.interface
          );
        }

        // Event filter
        if (filters.events) {
          filteredData = filteredData.filter(
            (item) => item.action === filters.events
          );
        }

        // Date filter
        if (filters.date) {
          const selectedDate = filters.date.startOf("day");

          filteredData = filteredData.filter((item) => {
            const itemDate = dayjs(item.created_at).startOf("day");
            return itemDate.isSame(selectedDate);
          });
        }

        setAuditLogsList(filteredData);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [filters]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        bgcolor: "#E9EEF6",
        paddingBottom: "50px",
      }}
    >
      <Box padding={4}>
        <Typography variant="h4">Audit Logs</Typography>
      </Box>
      <CustomFilter onFilterChange={handleFilterChange} filters={filters} />
      <Box paddingX={4}>
        <AuditLogsTable
          columns={columns}
          rows={auditLogsList}
          loading={loading}
        />
      </Box>
    </Box>
  );
};

export default AuditLogs;
