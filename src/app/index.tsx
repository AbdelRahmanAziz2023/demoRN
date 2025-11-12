import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { useEffect } from "react";

import RootLayout from "./_layout";

export default function Index() {
  useEffect(() => {
    console.log("GoogleSignin.configure");
    GoogleSignin.configure({
      webClientId:
        "270136484667-ca752v7evc1mul24p1qo848i7aj32d15.apps.googleusercontent.com",
      iosClientId:
        "270136484667-j3erqr0vohpi0lpshnf32u8ftai45bh4.apps.googleusercontent.com",
      profileImageSize: 150,
    });
  });

  return <RootLayout />;
}
