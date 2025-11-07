import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import rootReducerWithReset from "./rootReducer";

const persistConfig = {
  key: "root",
  storage,
  blacklist: ["fivewhystartinspection"],
};

const persistedReducer = persistReducer(persistConfig, rootReducerWithReset);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);
