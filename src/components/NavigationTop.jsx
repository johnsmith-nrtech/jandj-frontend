/* eslint-disable react/prop-types */
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";

const NavigationTop = ({
  data = [],
  pageIncluded = false,
  showPage = { start: 0, end: 1 },
  setShowPage,
  nested,
}) => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const templateType = (given, id) => given === id?.split(" ")[0];
  const [currentSection, setCurrentSection] = useState("");

  useEffect(() => {
    const targetSection = searchParams.get("sec");
    // console.log("targetSection:", targetSection);
    if (targetSection) {
      const targetElement = document.getElementById(targetSection);
      // console.log("targetSection:", targetElement);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        setActiveSection(targetSection);
      }
    }
  }, [location.search, searchParams]);

  useEffect(() => {
    const preLoadedSection = searchParams.get("sec");
    if (preLoadedSection) {
      const targetElement = document.getElementById(preLoadedSection);
      if (targetElement) {
        setTimeout(
          () => targetElement.scrollIntoView({ behavior: "smooth" }),
          200
        );
        setActiveSection(preLoadedSection);
      }
    }
  }, [data, searchParams]);

  const handleChangeLink = (sec, page = false) => {
    searchParams.set("sec", sec);
    setSearchParams(searchParams);
    if (sec) {
      const targetElement = document.getElementById(sec);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        setActiveSection(sec);
      }
      if (page) {
        setSearchParams(searchParams);
      }
    }
  };

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll("div.MuiAccordion-root");
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - sectionHeight / 3) {
          setCurrentSection(section.getAttribute("id") ?? "");
        }
      });
    }
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveSection(currentSection);
  }, [currentSection]);

  const [activeParentSection, setActiveParentSection] = useState(null);
  // console.log(activeParentSection, "activeParentSection");
  const handleParentSectionClick = (parentId) => {
    setActiveParentSection((prevActiveParent) =>
      prevActiveParent === parentId ? null : parentId
    );
  };

  // console.log(activeSection, " activeSection");
  const renderTitles = (pages) => (
    <>
      {/* {console.log(pages, "pagess")} */}
      <ul
        className="breadcrumbs-custom"
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {pages.map((page) => (
          <li
            key={page.id}
            onClick={() => {
              handleChangeLink(page.id, false);
              handleParentSectionClick(page.id);

              if (showPage.end < pages.length) {
                setShowPage((prevState) => ({
                  ...prevState,
                  start: ++prevState.start,
                  end: ++prevState.end,
                }));
              } else {
                setShowPage((prevState) => ({
                  ...prevState,
                  start: --prevState.start,
                  end: --prevState.end,
                }));
              }
            }}
            className={`${activeSection === `${page.id}` ? "active" : ""} last`}
          >
            <a
              href={`#${page.id}`}
              style={{ borderRadius: "8px", fontSize: "14px" }}
            >
              {page.title}
            </a>
          </li>
        ))}
      </ul>

      <Box sx={{ overflowX: "auto", overflowY: "hidden", maxWidth: "1024px" }}>
        <ul
          className="breadcrumbs-custom"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {activeParentSection &&
            pages
              .find((page) => page.id === activeParentSection)
              ?.children.map((section, sectionIndex) => (
                <li
                  key={section.id}
                  onClick={() => handleChangeLink(section.id, true)}
                  className={`${
                    activeSection === `${section.id.split(" ")[1]}`
                      ? "active"
                      : ""
                  } ${
                    sectionIndex == data.length - 1 + (section.length - 2)
                      ? "last"
                      : ""
                  }`}
                >
                  <a
                    href={
                      templateType("section", section.id)
                        ? `#${section?.id?.split(" ")[1]}`
                        : `#${section?.id}`
                    }
                    style={{ borderRadius: "8px", fontSize: "14px" }}
                  >
                    {" "}
                    {section.title}{" "}
                  </a>
                </li>
              ))}
        </ul>
      </Box>
    </>
  );

  const getChildren = (sections, page) => {
    if (sections.children.length > 0) {
      sections.children.map((section, sectionIndex) => {
        return templateType("section", section.id) ? (
          <li
            onClick={() =>
              handleChangeLink(
                section.id.split(" ")[1],
                pageIncluded ? page.id : false
              )
            }
            style={{
              width: "100%",
            }}
            key={section.id}
            className={`${
              activeSection === `${section.id.split(" ")[1]}` ? "active" : ""
            } ${
              sectionIndex == data.length - 1 + (page.children.length - 2)
                ? "last"
                : ""
            }`}
          >
            <a
              href={`#${section.id.split(" ")[1]}`}
              style={{ borderRadius: "8px", fontSize: "14px" }}
            >
              {" "}
              {section.title}{" "}
            </a>
          </li>
        ) : section.children.length > 0 ? (
          getChildren(section, page)
        ) : (
          ""
        );
      });
    }
  };

  return nested ? (
    <>
      <Box sx={{ display: "grid", justifyContent: "center", gap: "8px" }}>
        {renderTitles(data)}
      </Box>
    </>
  ) : (
    <>
      <Box sx={{ display: "grid", gap: "8px" }}>
        <ul
          className="breadcrumbs-custom"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          {data?.map((page, pIndex) => {
            return Object.prototype.hasOwnProperty.call(page, "sections")
              ? page.sections.map((section, sectionIndex) =>
                  section.withSection ? (
                    <li
                      onClick={() =>
                        handleChangeLink(
                          section.id,
                          pageIncluded ? page.id : false
                        )
                      }
                      style={{
                        width: "100%",
                      }}
                      key={section.id}
                      className={`${
                        activeSection === `${section.id}` ? "active" : ""
                      } ${
                        sectionIndex === page.sections.length - 1 ? "last" : ""
                      }`}
                    >
                      <a
                        href={`#${section.id}`}
                        style={{ borderRadius: "8px", fontSize: "14px" }}
                      >
                        {section.title}
                      </a>
                    </li>
                  ) : null
                )
              : pIndex === showPage.start
              ? page.children.map((section, sectionIndex) =>
                  templateType("section", section?.id) ? (
                    <li
                      onClick={() =>
                        handleChangeLink(
                          section.id.split(" ")[1],
                          pageIncluded ? page.id : false
                        )
                      }
                      style={{ width: "100%" }}
                      key={section.id}
                      className={`${
                        activeSection === `${section.id.split(" ")[1]}`
                          ? "active"
                          : ""
                      } ${
                        sectionIndex === page.children.length - 1 ? "last" : ""
                      }`}
                    >
                      <a
                        href={`#${section.id.split(" ")[1]}`}
                        style={{
                          borderRadius: "8px",
                          fontSize: "14px",
                          textAlign: "center",
                        }}
                      >
                        {section.title}
                      </a>
                    </li>
                  ) : section.children.length > 0 ? (
                    getChildren(section, page)
                  ) : null
                )
              : null;
          })}
        </ul>
      </Box>
    </>
  );
};

export default NavigationTop;
