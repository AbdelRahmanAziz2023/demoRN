import { CustomButton } from "@/src/components/custom-button";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FooterText } from "@/src/components/auth/footer-text";
import { HeaderImage } from "@/src/components/auth/header-image";
import { Title } from "@/src/components/auth/title";
import { authImages } from "@/src/constants/images";
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

export const AuthScreen = () => {
  const router = useRouter();

  const signInWithGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        console.log("response", response);
        const { idToken, user } = response.data;
        const { name, email, photo } = user;
        router.push("/(tabs)/home");
      } else {
        console.log("error", response);
      }
    } catch (error) {
      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.SIGN_IN_CANCELLED:
            console.log("user cancelled the login flow");
            break;
          case statusCodes.IN_PROGRESS:
            console.log("operation (e.g. sign in) is in progress already");
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            console.log("play services not available or outdated");
            break;
          default:
            console.log("some other error", error.code);
        }
      }
    }
  };

  const handleLoginPress = () => {
    router.push("/(auth)/login");
  };
  const handleCreatePress = () => {
    router.push("/(auth)/register");
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderImage ImageSrc={authImages.image2} />
      <View style={styles.card}>
        <Title
          title="Welcome"
          subTitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy"
        />
        <CustomButton
          title="Continue with google"
          Icon={authImages.google}
          btnStyle={{ backgroundColor: "white" }}
          onPress={signInWithGoogle}
        />
        <CustomButton
          title="Create an account"
          Icon={authImages.user}
          textStyle={{ color: "white" }}
          btnStyle={{ backgroundColor: "#6CC51D" }}
          onPress={handleCreatePress}
        />
        <FooterText
          question="Already hava an account?"
          actionText="Login"
          onPress={handleLoginPress}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    padding: 20,
    position: "absolute",
    bottom: 0,
    minHeight: "40%",
    backgroundColor: "#F4F5F9",
    borderTopStartRadius: 10,
    gap: 10,
  },
});
