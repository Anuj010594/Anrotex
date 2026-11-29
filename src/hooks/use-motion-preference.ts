import { createContext, useContext } from "react";

export const MotionPreference = createContext({ paused: false, toggle: () => {} });
export const useMotionPreference = () => useContext(MotionPreference);
