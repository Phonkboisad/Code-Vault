import { getAuth } from "firebase/auth";
import { app } from "@/lib/firebaseApp";

export const auth = app ? getAuth(app) : null;
