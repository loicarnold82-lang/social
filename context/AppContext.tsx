"use client";

import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import React, {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useState,
} from "react";
import { any } from "zod";

export const INITIAL_USER = {
  _id: "lgug!uuguo866645f48v6ev6" as Id<"users">,
  name: "",
  image: "",
  email: "",
  emailVerificationTime: 1685000000.0,
  phone: "",
  phoneVerificationTime: 1685000100.0,
  isAnonymous: false,
  favoriteColor: "",
  bana_image: "",
  _creationTime: 5,
};

const INITIAL_STATE = {
  user: INITIAL_USER,
};

type AppContextType = {
  user: Doc<"users">;
};
const AppContext = createContext<AppContextType>(INITIAL_STATE);

export function GlobalContext ({ children }: { children: React.ReactNode }) {

 const data = useQuery(api.user.currentUser);
  const [user, setUser] = useState<Doc<"users">>(INITIAL_USER);

  useEffect(() => {
    if (data) {
      setUser(data);
      console.log("THIS IS THE CURRENT USER'S DATA:", data);
    }
  }, [data]);
 

  const value = {
    user,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
