import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  Image as PdfImage,
} from "@react-pdf/renderer";
import TemplateLogo from "../../assets/imgs/jnj-logo.png";
import FishBoneDiagram from "../FishBoneDiagram";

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

const FishBoneReportPDF = ({
  userInfo,
  reason,
  createdBy,
  approved_status,
  data,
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
                approved_status === 0
                  ? "#F0AD4E"
                  : approved_status === 1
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
              {approved_status === 0
                ? "Submission Pending"
                : approved_status === 1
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
          <View>
            <FishBoneDiagram data={data} />
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default FishBoneReportPDF;
