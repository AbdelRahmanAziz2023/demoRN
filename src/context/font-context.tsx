import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import React, { createContext, ReactNode, useContext, useEffect } from "react";

SplashScreen.preventAutoHideAsync();

type FontContextType = {
  fontsLoaded: boolean;
};

const FontContext = createContext<FontContextType>({ fontsLoaded: false });

export const useFont = () => useContext(FontContext);

export function FontProvider({ children }: { children: ReactNode }) {
  const [fontsLoaded] = useFonts({
    "Poppins-Light": require("../../assets/fonts/poppins/Poppins-Light.ttf"),
    "Poppins-Regular": require("../../assets/fonts/poppins/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../../assets/fonts/poppins/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("../../assets/fonts/poppins/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("../../assets/fonts/poppins/Poppins-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <FontContext.Provider value={{ fontsLoaded }}>
      {children}
    </FontContext.Provider>
  );
}
