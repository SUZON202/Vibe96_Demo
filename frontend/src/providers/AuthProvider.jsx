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

const DEMO_ADMIN_STORAGE_KEY = "swad_demo_admin_user";
const DEMO_ADMIN_ACCOUNTS = {
  "admin@swad.com": "swad2019",
  "admin@swadgrill.com": "swad2019",
};

const createDemoUserObject = (email) => ({
  uid: "demo-admin-uid",
  email,
  displayName: "Admin User",
  photoURL: "",
  emailVerified: true,
  isDemoAdmin: true,
  getIdToken: async () => "demo-admin-token",
});

const getStoredDemoUser = () => {
  try {
    const raw = localStorage.getItem(DEMO_ADMIN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.email) {
      return createDemoUserObject(parsed.email);
    }
  } catch {
    // ignore storage errors
  }
  return null;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredDemoUser());
  const [loading, setLoading] = useState(Boolean(auth));

  const activateDemoAdminSession = (normalizedEmail) => {
    const demoUser = createDemoUserObject(normalizedEmail);
    try {
      localStorage.setItem(
        DEMO_ADMIN_STORAGE_KEY,
        JSON.stringify({ email: normalizedEmail })
      );
      localStorage.setItem("access-token", "demo-admin-token");
    } catch {
      // ignore storage errors
    }
    setUser(demoUser);
    setLoading(false);
    return { user: demoUser };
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
    const normalizedEmail = (email || "").trim().toLowerCase();
    const isDemoAdmin =
      Object.prototype.hasOwnProperty.call(DEMO_ADMIN_ACCOUNTS, normalizedEmail) &&
      DEMO_ADMIN_ACCOUNTS[normalizedEmail] === password;

    if (!auth) {
      if (isDemoAdmin) {
        return activateDemoAdminSession(normalizedEmail);
      }
      return Promise.reject(new Error("Firebase Auth is not configured."));
    }

    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      try {
        localStorage.removeItem(DEMO_ADMIN_STORAGE_KEY);
      } catch {
        // ignore
      }
      return result;
    } catch (error) {
      if (isDemoAdmin) {
        return activateDemoAdminSession(normalizedEmail);
      }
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
      localStorage.removeItem(DEMO_ADMIN_STORAGE_KEY);
      localStorage.removeItem("access-token");
    } catch {
      // ignore
    }

    if (!auth) {
      setUser(null);
      setLoading(false);
      return Promise.resolve();
    }

    setLoading(true);
    return signOut(auth)
      .catch(() => {
        // ignore if only demo session was active
      })
      .finally(() => {
        setUser(null);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (!auth) {
      const storedDemo = getStoredDemoUser();
      if (storedDemo) {
        setUser(storedDemo);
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
            const storedDemo = getStoredDemoUser();
            if (storedDemo) {
              setUser(storedDemo);
            } else {
              localStorage.removeItem("access-token");
              setUser(null);
            }
          }
          setLoading(false);
        },
        (error) => {
          console.error("Auth listener error:", error);
          const storedDemo = getStoredDemoUser();
          if (storedDemo) {
            setUser(storedDemo);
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
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;