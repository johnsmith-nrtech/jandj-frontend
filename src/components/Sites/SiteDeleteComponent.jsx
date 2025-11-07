import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SiteDelete } from "../../requests/services/sites";

const SiteDeleteComponent = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Deleted");
        const response = await SiteDelete(id);

        if (response) {
          console.log("Site deleted successfully!");
          navigate("/sites");
        } else {
          console.error("Failed to delete site");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchData();
  }, [id]);

  return <></>;
};

export default SiteDeleteComponent;
