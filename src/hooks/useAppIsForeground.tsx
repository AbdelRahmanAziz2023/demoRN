import { useEffect, useState } from "react";
import { AppState } from "react-native";

export const useAppIsForeground = () => {
  const [isForeground, setIsForeground] = useState(true);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      setIsForeground(state === "active");
    });
    return () => sub.remove();
  }, []);

  return isForeground;
};
