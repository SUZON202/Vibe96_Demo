import React, { createContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import auth from "../firebase/firebase.config";

export const AuthContext = createContext(null);

const DEMO_PREVIEW_STORAGE_KEY = "swad_demo_preview_session";

const isDemoModeEnabled = () => {
  const flag = (import.meta.env.VITE_ENABLE_DEMO_MODE || "true").toString().toLowerCase();
  return flag !== "false";
};

const createDemoPreviewUser = (email) => ({
  uid: "demo-preview-user",
  email,
  displayName: "Demo Reviewer",
  photoURL: "",
  emailVerified: true,
  isDemoPreview: true,
  getIdToken: async () => "",
});

const getStoredDemoPreview = () => {
  if (!isDemoModeEnabled()) return null;
  try {
    const raw = localStorage.getItem(DEMO_PREVIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.email) {
      return createDemoPreviewUser(parsed.email);
    }
  } catch {
    // ignore storage errors
  }
  return null;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredDemoPreview());
  const [loading, setLoading] = useState(Boolean(auth));

  const startDemoPreviewSession = (email) => {
    const normalizedEmail = (email || import.meta.env.VITE_DEMO_EMAIL || "admin@swad.com")
      .trim()
      .toLowerCase();
    const previewUser = createDemoPreviewUser(normalizedEmail);
    try {
      localStorage.setItem(
        DEMO_PREVIEW_STORAGE_KEY,
        JSON.stringify({ email: normalizedEmail })
      );
      localStorage.removeItem("access-token");
    } catch {
      // ignore storage errors
    }
    setUser(previewUser);
    setLoading(false);
    return { user: previewUser };
  };

  const createUser = (email, password) => {
    if (!auth) {
      return Promise.reject(new Error("Firebase Auth is not configured."));
    }
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).catch((error) => {
      setLoading(false);
      throw error;
    });
  };

  const signIn = async (email, password) => {
    const cleanEmail = (email || "").trim();
    if (!cleanEmail) {
      return Promise.reject(new Error("Email is required."));
    }

    if (!auth) {
      if (isDemoModeEnabled()) {
        return startDemoPreviewSession(cleanEmail);
      }
      return Promise.reject(new Error("Firebase Auth is not configured."));
    }

    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, cleanEmail, password);
      try {
        localStorage.removeItem(DEMO_PREVIEW_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      return result;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const updateUserProfile = (name) => {
    if (!auth?.currentUser) {
      setUser((prev) => (prev ? { ...prev, displayName: name } : prev));
      return Promise.resolve();
    }
    return updateProfile(auth.currentUser, {
      displayName: name,
    });
  };

  const logOut = () => {
    try {
      localStorage.removeItem(DEMO_PREVIEW_STORAGE_KEY);
      localStorage.removeItem("access-token");
    } catch {
      // ignore storage errors
    }

    if (!auth) {
      setUser(null);
      setLoading(false);
      return Promise.resolve();
    }

    setLoading(true);
    return signOut(auth)
      .catch(() => {
        // ignore if only preview session was active
      })
      .finally(() => {
        setUser(null);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (!auth) {
      const storedPreview = getStoredDemoPreview();
      if (storedPreview) {
        setUser(storedPreview);
      }
      setLoading(false);
      return;
    }

    let unsubscribe = () => {};
    try {
      unsubscribe = onIdTokenChanged(
        auth,
        async (currentUser) => {
          if (currentUser) {
            try {
              const token = await currentUser.getIdToken();
              localStorage.setItem("access-token", token);
            } catch (error) {
              console.error("Token error:", error);
            }
            setUser(currentUser);
          } else {
            const storedPreview = getStoredDemoPreview();
            if (storedPreview) {
              setUser(storedPreview);
            } else {
              try {
                localStorage.removeItem("access-token");
              } catch {
                // ignore storage errors
              }
              setUser(null);
            }
          }
          setLoading(false);
        },
        (error) => {
          console.error("Auth listener error:", error);
          const storedPreview = getStoredDemoPreview();
          if (storedPreview) {
            setUser(storedPreview);
          }
          setLoading(false);
        }
      );
    } catch (error) {
      console.error("Failed to attach auth listener:", error);
      setLoading(false);
    }

    return () => {
      try {
        unsubscribe();
      } catch {
        // ignore cleanup error
      }
    };
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signIn,
    updateUserProfile,
    logOut,
    startDemoPreviewSession,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;