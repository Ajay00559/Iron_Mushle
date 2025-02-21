import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistStore } from "redux-persist";
import utilSlice from "./Slices/utilSlice";

const utilsReducer = utilSlice;

// Combine all reducers into the rootReducer
const rootReducer = combineReducers({
  utils: utilsReducer,
});

// Configure the store
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Optional: disable serializableCheck if needed
    }),
});

// Create the persistor
const persistor = persistStore(store);

// Export the store and persistor
export { store, persistor };
