
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";

// export const registerUser = async (
//   name: string,
//   email: string,
//   password: string,
//   role: "customer" | "dealer"
// ) => {
//   const result = await createUserWithEmailAndPassword(
//     auth,
//     email,
//     password
//   );

//   await setDoc(doc(db, "users", result.user.uid), {
//     uid: result.user.uid,
//     name,
//     email,
//     role,
//     status: role === "dealer" ? "pending" : "active",
//     createdAt: new Date(),
//   });

//   return result.user;
// };

// export const loginUser = async (
//   email: string,
//   password: string
// ) => {
//   const result = await signInWithEmailAndPassword(
//     auth,
//     email,
//     password
//   );

//   const userDoc = await getDoc(doc(db, "users", result.user.uid));

//   if (!userDoc.exists()) {
//     await signOut(auth);
//     throw new Error("User profile not found");
//   }

//   const userData = userDoc.data();

//   if (userData.role === "dealer" && userData.status !== "approved") {
//     await signOut(auth);
//     throw new Error("Dealer account is awaiting admin approval");
//   }

//   return {
//     user: result.user,
//     profile: userData,
//   };
// };

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role: "customer" | "dealer"
) => {
  try {
    // Step 1: Create Firebase Authentication account
    const result = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    console.log("AUTH ACCOUNT CREATED:", result.user.uid);

    // Step 2: Save user profile in Firestore
    await setDoc(doc(db, "users", result.user.uid), {
      uid: result.user.uid,
      name: name.trim(),
      email: email.trim(),
      role,
      status: role === "dealer" ? "pending" : "active",
      createdAt: new Date(),
    });

    console.log("USER PROFILE SAVED");

    await signOut(auth);

    return result.user;

  } catch (error: any) {
    console.log("REGISTER ERROR CODE:", error.code);
    console.log("REGISTER ERROR MESSAGE:", error.message);
    throw error;
  }
};


export const loginUser = async (
  email: string,
  password: string
) => {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    const userDoc = await getDoc(
      doc(db, "users", result.user.uid)
    );

    if (!userDoc.exists()) {
      await signOut(auth);
      throw new Error("User profile not found");
    }

    const userData = userDoc.data();

    if (userData.role === "dealer" && userData.status !== "approved") {
      await signOut(auth);
      throw new Error("Dealer account is awaiting admin approval");
    }

    return {
      user: result.user,
      profile: userData,
    };
  } catch (error: any) {
    console.log("FIREBASE CODE:", error.code);
    console.log("FIREBASE MESSAGE:", error.message);
    throw error;
  }
};

export const logoutUser = () => signOut(auth);
