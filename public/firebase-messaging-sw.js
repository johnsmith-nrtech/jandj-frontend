/* eslint-disable no-undef */
// Scripts for firebase and firebase messaging
importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging.js");

// Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyDS_tU-y-0tngSfSs8dC739J5f9LacmT4E",
  authDomain: "jandj-f6fd2.firebaseapp.com",
  projectId: "jandj-f6fd2",
  storageBucket: "jandj-f6fd2.appspot.com",
  messagingSenderId: "847182386449",
  appId: "1:847182386449:web:42b9d0eeb842fe676168b0",
  measurementId: "G-13ZJVS7CPL",
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log("Received background message ", payload);
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
