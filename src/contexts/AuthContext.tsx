
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  User,
  updateProfile
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  currentUser: User | null;
  signup: (email: string, password: string, username: string) => Promise<any>;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  googleSignIn: () => Promise<any>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  return useContext(AuthContext) as AuthContextType;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Enhanced signup function to include display name
  function signup(email: string, password: string, username: string) {
    return createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        // Update profile with display name
        if (result.user) {
          return updateProfile(result.user, {
            displayName: username
          }).then(() => {
            toast({
              title: "Account created!",
              description: "Your account has been successfully created.",
            });
            return result;
          });
        }
        return result;
      })
      .catch(error => {
        console.error("Signup error:", error);
        let message = "Failed to create an account. Please try again.";
        if (error.code === 'auth/email-already-in-use') {
          message = "Email already in use. Please try another email.";
        } else if (error.code === 'auth/weak-password') {
          message = "Password is too weak. Please use a stronger password.";
        } else if (error.code === 'auth/invalid-email') {
          message = "Invalid email address. Please check and try again.";
        }
        
        toast({
          title: "Signup Error",
          description: message,
          variant: "destructive",
        });
        throw error;
      });
  }

  function login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password)
      .then(result => {
        toast({
          title: "Welcome back!",
          description: "You have successfully logged in.",
        });
        return result;
      })
      .catch(error => {
        console.error("Login error:", error);
        let message = "Failed to log in. Please check your credentials.";
        if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
          message = "Invalid email or password. Please try again.";
        } else if (error.code === 'auth/too-many-requests') {
          message = "Too many failed login attempts. Please try again later.";
        } else if (error.code === 'auth/api-key-not-valid.-please-pass-a-valid-api-key.') {
          message = "Authentication service is unavailable. Please try again later.";
        }
        
        toast({
          title: "Login Error",
          description: message,
          variant: "destructive",
        });
        throw error;
      });
  }

  function logout() {
    return signOut(auth)
      .then(() => {
        toast({
          title: "Logged out",
          description: "You have successfully logged out.",
        });
      })
      .catch(error => {
        console.error("Logout error:", error);
        toast({
          title: "Logout Error",
          description: "Failed to log out. Please try again.",
          variant: "destructive",
        });
        throw error;
      });
  }

  function googleSignIn() {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider)
      .then(result => {
        toast({
          title: "Welcome!",
          description: "You have successfully signed in with Google.",
        });
        return result;
      })
      .catch(error => {
        console.error("Google sign-in error:", error);
        let message = "Failed to sign in with Google. Please try again.";
        if (error.code === 'auth/popup-closed-by-user') {
          message = "Sign-in cancelled. The popup was closed before completion.";
        } else if (error.code === 'auth/popup-blocked') {
          message = "Popup was blocked by your browser. Please allow popups for this site.";
        } else if (error.code === 'auth/api-key-not-valid.-please-pass-a-valid-api-key.') {
          message = "Authentication service is unavailable. Please try again later.";
        }
        
        toast({
          title: "Google Sign-in Error",
          description: message,
          variant: "destructive",
        });
        throw error;
      });
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state changed:", user ? "User logged in" : "No user");
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    logout,
    googleSignIn,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
