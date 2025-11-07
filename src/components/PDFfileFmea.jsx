
/* eslint-disable react/prop-types */
import React from "react";
import {
    Document,
    Page,
    Text,
    View,
    Font,
    StyleSheet,
    Image as PdfImage,
} from "@react-pdf/renderer";
import TemplateLogo from "../assets/imgs/jnj-logo.png";
import FontFamily from "../css/fonts/LeFlHvsZjXu2c3ZRgBq9nKCWcynf_cDxXwCLxiixG1c.ttf";
import BaseUrl from "../requests/api";
// import InspectionReportPDF from "./InspectionReportPDF";

const styles = StyleSheet.create({
    body: {
        padding: 20,
        backgroundColor: "rgb(233, 238, 246)",
        fontFamily: "Noto Sans",
    },
    card: {
        backgroundColor: "white",
        borderRadius: 5,
        padding: 10,
        marginTop: 10,
    },
    membercard: {
        backgroundColor: "white",
        borderRadius: 5,
        padding: 10,
        marginTop: 0,
        fontSize: 14,
    },
    memberDate: {
        backgroundColor: "white",
        borderRadius: 1,
        padding: 10,
        marginTop: 0,
        fontSize: 12,
    },

    cardFlex: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "white",
        borderRadius: 5,
        padding: 10,
        marginTop: 10,
    },

    title: {
        fontSize: 18,
        fontWeight: 500,
        marginTop: 15,
    },

    sectionHead: {
        backgroundColor: "#006EDB",
        color: "white",
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        fontSize: 12,
    },
    membersectionHead: {
        backgroundColor: "#006EDB",
        color: "white",
        borderRadius: 5,
        padding: 10,
        // marginBottom: 20,
        fontSize: 12,
    },
    electronicSignatureWrap: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
    },
    electronicSignature: {
        width: 150,
        fontSize: 10,
        // fontStyle: "italic",
    },
    question: {
        fontSize: 10,
        color: "#727272",
    },
    text: {
        marginTop: 6,
        fontSize: 14,
        textAlign: "justify",
    },
    imageStyle: {
        width: 50,
        height: "auto",
    },
    multipleImageView: {
        marginTop: 6,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        flexWrap: "wrap",
        gap: 15,
    },
});

const AnswerCard = (props) => {

    return (
        <>
            <View style={styles.card} wrap={false}>
                <Text style={styles.question}>{props.givenQuestion}</Text>
                {props.answerOfQuestion == "yes" && (
                    <Text style={styles.text}>{props.answerOfQuestion}</Text>
                )}
                {props.answerOfQuestion == "no" && (
                    <Text style={styles.text}>{props.answerOfQuestion}</Text>
                )}
                {props?.answerOfQuestion !== "no" &&
                    props?.answerOfQuestion !== "yes" && (
                        <Text style={styles.text}>
                            {Array.isArray(props?.answerOfQuestion) ? (
                                props?.answerOfQuestion?.map((answer, index) => (
                                    <Text key={index} style={{ marginRight: 6 }}>
                                        {answer}
                                    </Text>
                                ))
                            ) : (
                                <Text>{props?.answerOfQuestion}</Text>
                            )}
                        </Text>
                    )}

                <Text style={styles.text}>{props.noteOfQuestion}</Text>
                {props.signature != null && (
                    <PdfImage src={props.signature} style={styles.imageStyle} />
                )}

                {props.files?.length > 0 && (
                    <>
                        <View sx={{ backgroundColor: "#F8F9FC" }}>
                            <Text style={styles.question}>Photos</Text>
                            <View style={styles.multipleImageView}>
                                {props.files?.map((f, i) => (
                                    <PdfImage
                                        key={i}
                                        src={`${BaseUrl}/storage/${f.path}`}
                                        style={styles.imageStyle}
                                    />
                                ))}
                            </View>
                        </View>
                    </>
                )}
            </View>
            {props?.childrenQuestion?.length > 0 &&
                props?.answersArray?.map((child, index) => (
                    <AnswerCard
                        answerFiles={
                            props.answersArray[child.id]?.data.files
                                ? props.answersArray[child.id]?.data.files
                                : ""
                        }
                        answerOfQuestion={
                            props.answersArray[child.id]?.data.answer === null
                                ? ""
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

const AnswerSection = (props) => {
    // console.log("AnswerSection props", props);
    return (
        <>
            <View
                style={{
                    marginTop: "16px",
                }}
            >
                <Text style={styles.sectionHead}>{props.sectionName}</Text>
                {props?.questionsArray?.questions?.map((myanswer, index) => {
                    if (props?.repeat_section === 1) {
                        return Array.isArray(props?.answersArray[myanswer.id]?.data) ? (
                            props?.answersArray[myanswer.id]?.data?.map(
                                (answerItem, index) => {

                                    return (
                                        <AnswerCard
                                            answerFiles={answerItem.files ? answerItem.files : ""}
                                            answerOfQuestion={
                                                answerItem?.answer === null ? "" : answerItem?.answer
                                            }
                                            noteOfQuestion={
                                                answerItem?.notes === null ? "" : answerItem?.notes
                                            }
                                            givenQuestion={
                                                myanswer.title === null
                                                    ? ""
                                                    : myanswer.title + "." + (index + 1)
                                            }
                                            signature={answerItem?.signature}
                                            files={answerItem?.files}
                                            childrenQuestion={myanswer.children}
                                            answersArray={props.answersArray}
                                            key={index}
                                        />
                                    );
                                }
                            )
                        ) : (
                            <AnswerCard
                                answerFiles={
                                    props.answersArray[myanswer.id]?.data.files
                                        ? props.answersArray[myanswer.id].data?.files
                                        : ""
                                }
                                answerOfQuestion={
                                    props.answersArray[myanswer.id]?.data.answer === null
                                        ? ""
                                        : props.answersArray[myanswer.id]?.data.answer
                                }
                                noteOfQuestion={
                                    props.answersArray[myanswer.id]?.data.notes === null
                                        ? ""
                                        : props.answersArray[myanswer.id]?.data?.notes
                                }
                                givenQuestion={myanswer.title === null ? "" : myanswer.title}
                                signature={props.answersArray[myanswer.id]?.data?.signature}
                                files={props.answersArray[myanswer.id]?.data?.files}
                                childrenQuestion={myanswer.children}
                                answersArray={props.answersArray}
                                key={index}
                            />
                        );
                    } else {
                        return (
                            <AnswerCard
                                answerFiles={
                                    props.answersArray[myanswer.id]?.data.files
                                        ? props.answersArray[myanswer.id].data?.files
                                        : ""
                                }
                                answerOfQuestion={
                                    props.answersArray[myanswer.id]?.data.answer === null
                                        ? ""
                                        : props.answersArray[myanswer.id]?.data.answer
                                }
                                noteOfQuestion={
                                    props.answersArray[myanswer.id]?.data.notes === null
                                        ? ""
                                        : props.answersArray[myanswer.id]?.data?.notes
                                }
                                givenQuestion={myanswer.title === null ? "" : myanswer.title}
                                signature={props.answersArray[myanswer.id]?.data?.signature}
                                files={props.answersArray[myanswer.id]?.data?.files}
                                childrenQuestion={myanswer.children}
                                answersArray={props.answersArray}
                                key={index}
                            />
                        );
                    }
                })}
            </View>
        </>
    );
};



const PDFfileFmea = ({
    answersData,
    myAnswers,
    userInfo,
    reason,
    createdBy,
    fetchData
}) => {

    Font.register({
        family: "Noto Sans",
        src: FontFamily,
    });
    // console.log("fetchData.members", fetchData.members);

    return (
        <>
            <Document>
                <Page  style={styles.body}>
                    <View
                        style={{
                            padding: "5px 7px",
                            fontSize: "14px",
                            color: "white",
                            backgroundColor:
                                fetchData?.approved_status === 0
                                    ? "#F0AD4E"
                                    : fetchData?.approved_status === 1
                                        ? "green"
                                        : "red",
                            maxWidth: "155px",
                            // marginLeft: "10px",
                            position: "absolute",
                            marginTop: "17px",
                            marginLeft: "20px",
                            borderRadius: "6px",
                        }}
                    >
                        <Text>
                            {fetchData?.approved_status === 0
                                ? "Submission Pending"
                                : fetchData?.approved_status === 1
                                    ? "Approved"
                                    : "Rejected"}
                        </Text>
                    </View>
                    <View>
                        <Text
                            style={{
                                width: 100,
                                padding: "5px 7px",
                                fontSize: "12px",
                                backgroundColor: "green",
                                color: "white",
                                borderRadius: "10px",
                                textAlign: "center",
                                marginLeft: "auto",
                            }}
                        >
                            complete
                        </Text>
                    </View>
                    <View style={styles.cardFlex}>
                        <View>
                            <PdfImage
                                style={{
                                    width: 200,
                                }}
                                src={TemplateLogo}
                            />
                            <Text style={styles.title}>Report Page</Text>
                        </View>
                        <View style={styles.electronicSignatureWrap}>
                            <View>
                                <PdfImage
                                    style={{
                                        width: 80,
                                    }}
                                    src={userInfo?.signature}
                                />
                            </View>
                            <View style={styles.electronicSignature}>
                                <Text>
                                    Electronically signed by:{" "}
                                    {`${userInfo?.first_name} ${userInfo?.last_name}`}
                                </Text>
                                <Text>Reason: {reason}</Text>
                                <Text>Date: {createdBy}</Text>
                            </View>
                        </View>
                    </View>

                    {answersData.map((page, index) => {
                        return (
                            <>
                                <React.Fragment key={index}>
                                    {page?.sections ? (
                                        page?.sections?.map((section, sectionIndex) => {
                                            // console.log("page?.sections", page?.sections);
                                            return section.withSection ? (
                                                <AnswerSection
                                                    questionsArray={section}
                                                    answersArray={fetchData?.answers}
                                                    sectionName={section.title}
                                                    key={`section-${sectionIndex}`}
                                                    sectionId={section.id}
                                                    repeat_section={section.repeat_section}
                                                />
                                            ) : (
                                                <AnswerCard
                                                    answerFiles={
                                                        fetchData?.answers[section.questions[0].id].data
                                                            ? fetchData?.answers[section.questions[0].id].data
                                                                .files
                                                            : ""
                                                    }
                                                    answerOfQuestion={
                                                        fetchData?.answers[section.questions[0].id]?.data
                                                            .answer === null
                                                            ? ""
                                                            : fetchData?.answers[section.questions[0].id]
                                                                ?.data.answer
                                                    }
                                                    noteOfQuestion={
                                                        fetchData?.answers[section.questions[0].id]?.data
                                                            .notes === null
                                                            ? ""
                                                            : fetchData?.answers[section.questions[0].id]
                                                                ?.data.notes
                                                    }
                                                    givenQuestion={
                                                        section.questions[0].title === null
                                                            ? ""
                                                            : section.questions[0].title
                                                    }
                                                    signature={
                                                        fetchData?.answers[section.questions[0].id]?.data
                                                            .signature
                                                    }
                                                    key={`question-${sectionIndex}`}
                                                />
                                            );
                                        })
                                    ) : (
                                        <AnswerCard
                                            answerFiles={
                                                fetchData?.answers[page.questions.id]
                                                    ? fetchData?.answers[page.questions.id].data?.files
                                                    : ""
                                            }
                                            answerOfQuestion={
                                                fetchData?.answers[page.questions.id]?.data?.answer ===
                                                    null
                                                    ? ""
                                                    : fetchData?.answers[page.questions.id]?.data?.answer
                                            }
                                            noteOfQuestion={
                                                fetchData?.answers[page.questions.id]?.data?.notes ===
                                                    null
                                                    ? ""
                                                    : fetchData?.answers[page.questions.id]?.data?.notes
                                            }
                                            givenQuestion={
                                                page.questions.title === null
                                                    ? ""
                                                    : page.questions.title
                                            }
                                            signature={
                                                fetchData?.answers[page.questions.id]?.data?.signature
                                            }
                                        />
                                    )}
                                </React.Fragment>

                                {fetchData.members ?
                                    fetchData.members.map((member, memberIndex) => {
                                        const date = new Date(member.created_at);
                                        const isValidDate = !isNaN(date);

                                        const day = isValidDate ? String(date.getDate()).padStart(2, '0') : '00';
                                        const month = isValidDate ? String(date.getMonth() + 1).padStart(2, '0') : '00';
                                        const year = isValidDate ? date.getFullYear() : '0000';
                                        const hours = isValidDate ? String(date.getHours()).padStart(2, '0') : '00';
                                        const minutes = isValidDate ? String(date.getMinutes()).padStart(2, '0') : '00';
                                        const seconds = isValidDate ? String(date.getSeconds()).padStart(2, '0') : '00';

                                        const formattedDate = `${day}/${month}/${year}`;
                                        const formattedTime = `${hours}:${minutes}:${seconds}`;

                                        return (
                                            <View key={`member-${memberIndex}`}style={{ marginTop: "36px" }}>
                                                <Text style={styles.membersectionHead}>
                                                    Member {memberIndex + 1}
                                                </Text>
                                                <Text style={styles.membercard}>
                                                    {member.first_name} {member.last_name}
                                                </Text>
                                                <Text style={styles.memberDate}>
                                                    {formattedDate} {formattedTime}
                                                </Text>
                                            </View>
                                        );
                                    })
                                    : null}




                            </>
                        );
                    })}
                </Page>



            </Document>
        </>
    )
}

export default PDFfileFmea