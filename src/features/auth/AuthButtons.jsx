import React from "react";
import { signInWithPopup, signOut, getIdToken } from "firebase/auth";
import { auth, googleProvider } from "../../firebase";
import { useDispatch } from "react-redux";
import { setUser, clearUser } from "./authSlice";

export function LoginButton() {
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const token = await getIdToken(firebaseUser, true);

      dispatch(setUser({
        user: {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName,
          email: firebaseUser.email,
          photoURL: firebaseUser.photoURL
        },
        token
      }));
    } catch (error) {
      console.error("Login error:", error);
      alert("Error al iniciar sesión: " + (error.message || error));
    }
  };

  return (
    <button className="btn btn-google-custom" onClick={handleLogin}>
      <img 
        src="https://www.svgrepo.com/show/475656/google-color.svg" 
        alt="Google" 
        style={{width: '20px', height: '20px'}} 
      />
      Iniciar sesión con Google
    </button>
  );
}

export function LogoutButton() {
  const dispatch = useDispatch();
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
    } catch (error) {
      console.error("Logout error:", error);
      alert("Error al cerrar sesión: " + (error.message || error));
    }
  };

  return (
    <button className="btn btn-gradient" onClick={handleLogout}>
      <i className="fas fa-sign-out-alt me-2"></i>
      Cerrar sesión
    </button>
  );
}