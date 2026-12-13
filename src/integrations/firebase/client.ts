import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase web configuration for project "omar-ghanem-portfolio".
// These values are public identifiers, not secrets; access is controlled
// by Firestore security rules and Firebase Authentication.
const firebaseConfig = {
  apiKey: "AIzaSyBz_1yW0QU2-Uxk6zdFq_RKuD28djBTK3U",
  authDomain: "omar-ghanem-portfolio.firebaseapp.com",
  projectId: "omar-ghanem-portfolio",
  storageBucket: "omar-ghanem-portfolio.firebasestorage.app",
  messagingSenderId: "924422089975",
  appId: "1:924422089975:web:b32173b729c7eeeab1b7f2",
  measurementId: "G-YNQJ84E84J",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Only this account gets admin access (enforced again in Firestore rules).
export const ADMIN_EMAIL = "omac2461@gmail.com";

export const COLLECTION_PROJECTS = "projects";
export const COLLECTION_CONTACTS = "contact_submissions";

// Cloudinary unsigned upload (project images and files).
const CLOUDINARY_CLOUD_NAME = "un4vflm5";
const CLOUDINARY_UPLOAD_PRESET = "my_projects";

export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("folder", "portfolio");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`,
    { method: "POST", body: formData }
  );

  if (!response.ok) {
    throw new Error(`Upload failed (${response.status})`);
  }

  const data = await response.json();
  return data.secure_url as string;
}
