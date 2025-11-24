// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { auth } from "./firebase";
import { onAuthStateChanged, getIdToken } from "firebase/auth";
import { setUser, clearUser } from "./features/auth/authSlice";

const root = ReactDOM.createRoot(document.getElementById("root"));

onAuthStateChanged(auth, async (firebaseUser) => {
  if (firebaseUser) {
    const token = await getIdToken(firebaseUser);
    store.dispatch(setUser({
      user: {
        uid: firebaseUser.uid,
        displayName: firebaseUser.displayName,
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL
      },
      token
    }));
  } else {
    store.dispatch(clearUser());
  }
});

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
