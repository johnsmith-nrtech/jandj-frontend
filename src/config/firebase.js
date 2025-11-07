// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

import toast from "react-hot-toast";

// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAH1K-NKTN_UkpYJqvgS53f71vhud4k-AE",
  authDomain: "push-notification-edc5f.firebaseapp.com",
  databaseURL: "https://push-notification-edc5f-default-rtdb.firebaseio.com",
  projectId: "push-notification-edc5f",
  storageBucket: "push-notification-edc5f.appspot.com",
  messagingSenderId: "121376843122",
  appId: "1:121376843122:web:71ac955d67679875df29eb",
  measurementId: "G-S2EEGQH7P6",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const messaging = getMessaging();

export const onMessageListener = () => {
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      // const notificationFrom = payload.from;
      const notificationTitle = payload.notification.title;
      const notificationOption = payload.notification.body;
      // console.log(
      //   "Payload Check",
      //   payload,
      //   notificationTitle,
      //   notificationOption
      // );
      toast(notificationTitle, notificationOption);
      resolve(payload);
    });
  });
};

export const requestForToken = () => {
  return getToken(messaging, {
    vapidKey:
      "BAI9bAjJnaj3kKKS3mL_twVYOUd-n17bydWe-CHttlfo9un5yr0iixQCpCaY_taGPee8mcPBbJ7_LQrW_fajUrA",
  })
    .then((currentToken) => {
      if (currentToken) {
        // console.log("current token for client: ", currentToken);
        return currentToken;
      }
    })
    .catch((err) => {
      console.log("An error occurred while retrieving token. ", err);
    });
};
// const analytics = getAnalytics(app);
