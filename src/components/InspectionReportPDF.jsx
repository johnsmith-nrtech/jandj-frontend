import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  Image as PdfImage,
} from "@react-pdf/renderer";
import TemplateLogo from "../assets/imgs/jnj-logo.png";

const styles = StyleSheet.create({
  body: {
    padding: 20,
    backgroundColor: "rgb(233, 238, 246)",
    fontFamily: "Noto Sans",
    border: "10px solid ",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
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

const commonStyle = {
  display: "flex",
  marginBottom: "2px",
};

const problemStyle = {
  ...commonStyle,
  backgroundColor: "#FFCF96",
  borderRadius: "8px",
  padding: "8px 16px",
  width: "100%",
  justifyContent: "center",
  boxShadow: "1px 1px 2px #CCCCCC",
  marginBottom: "50px",
  marginTop: "20px",
};

const questionStyle = {
  // ...commonStyle,
  marginTop: "3.9px",
  backgroundColor: "#FDE767",
  borderRadius: "8px",
  padding: "8px 16px",
  minWidth: "90%px",
  maxWidth: "90%",
  boxShadow: "1px 1px 2px #CCCCCC",
};

const answerStyle = {
  ...commonStyle,
  backgroundColor: "#0174BE",
  borderRadius: "8px",
  padding: "8px ",
  color: "#FFFFFF",
  marginLeft: "-5px",
  marginTop: "5px",
};

const arrowStyle = {
  position: "relative",
  height: "48px",
  width: "48px",
  marginTop: "15px",
};

const verticalStyle = {
  backgroundColor: "#9BCF53",
  width: "4px",
  height: "32px",
  position: "absolute",
  marginTop: "5px",
  marginLeft: "28px",
};

const horizontalStyle = {
  ...verticalStyle,
  width: "0px",
  marginTop: "10px",
  bottom: "8px",
  left: "4px",
};

const horizontalLineStyle = {
  content: "''",
  position: "absolute",
  top: "50%",
  left: "-13px",
  borderLeft: "12px solid white",
  borderRight: "9px solid white",
  borderTop: "12px solid #9BCF53",
  borderBottom: "9px solid white",
  transform: "translateY(-5%)",
};

const InspectionReportPDF = ({
  questions = [],
  answers = [],
  userInfo,
  reason,
  createdBy,
  fetchdata5Why,
  type,
}) => {
  return (
    <Document>
      <Page>
        <View>
          <View
            style={{
              padding: "5px 7px",
              fontSize: "14px",
              color: "white",
              backgroundColor:
                fetchdata5Why?.approved_status === 0
                  ? "#F0AD4E"
                  : fetchdata5Why?.approved_status === 1
                  ? "green"
                  : "red",
              maxWidth: "155px",
              // marginLeft: "10px",
              position: "absolute",
              marginTop: "30px",
              marginLeft: "20px",
              borderRadius: "6px",
            }}
          >
            <Text>
              {fetchdata5Why?.approved_status === 0
                ? "Submission Pending"
                : fetchdata5Why?.approved_status === 1
                ? "Approved"
                : "Rejected"}
            </Text>
          </View>
          <View style={{ flexDirection: "column", alignItems: "center" }}>
            <Text
              style={{
                width: 100,
                padding: "5px 7px",
                fontSize: "12px",
                backgroundColor: "green",
                color: "white",
                borderRadius: "10px",
                textAlign: "center",
                marginLeft: "450px",
                marginTop: "30px",
                marginBottom: "10px",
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
                {userInfo?.signature && (
                  <PdfImage
                    style={{
                      width: 80,
                    }}
                    src={userInfo?.signature}
                  />
                )}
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

          <View style={{ ...problemStyle }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#000000",
                textAlign: "center",
                marginTop: 4,
              }}
            >
              {questions[0]}
            </Text>
          </View>
          {questions.map((question, index) => (
            <View
              key={index}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View style={{ ...questionStyle }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "400",
                    color: "#000000",
                    marginTop: 4,
                  }}
                >
                  {index !== 0 ? questions[index] : "Why ?"}
                </Text>
                <View style={{ ...answerStyle }}>
                  <Text style={{ fontSize: 12, fontWeight: "400" }}>
                    {answers[index] ? "=> " : ""}
                    {answers[index]}
                  </Text>
                </View>
              </View>
              {index !== questions.length - 1 && (
                <View style={{ ...arrowStyle }}>
                  <View style={{ ...verticalStyle }}></View>
                  <View style={{ ...horizontalStyle }}>
                    <div style={horizontalLineStyle}></div>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default InspectionReportPDF;
