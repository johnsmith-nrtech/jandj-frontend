import { Accordion, AccordionSummary, Card, Typography } from "@mui/material"
import { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const MembersFetchReport = (prop) => {
    // console.log("members Props",prop.members[0].first_name);
    const [isExpanded, setIsExpanded] = useState(true);

    const handleAccordionChange = () => {
        setIsExpanded((prevIsExpanded) => !prevIsExpanded);
    };

    const date = new Date(prop.members.created_at);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); 
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    const formattedDate = `${day}/${month}/${year}`;
    const formattedTime = `${hours}:${minutes}:${seconds}`;

// console.log("prop.key",prop);
    return (

        <>
            <Accordion
                className="ga-accordion answers-section-ga"
                expanded={isExpanded}
                onChange={handleAccordionChange}
                id={"Member"}
                key={prop.index}
            >
                <AccordionSummary
                    className="ga-accordion-head"
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Members {prop.index + 1}</Typography>
                </AccordionSummary>
                <Card
                    sx={{
                        mb: 3,
                        p: 3,
                    }}>

                    <Typography>{prop.members.first_name} {prop.members.last_name}</Typography>
                    <Typography>{formattedDate} {formattedTime}</Typography>
                </Card>

            </Accordion>
        </>


    )
}

export default MembersFetchReport