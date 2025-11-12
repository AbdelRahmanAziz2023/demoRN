import { HeaderImage } from "@/src/components/auth/header-image";
import { CustomButton } from "@/src/components/custom-button";
import { CustomTextField } from "@/src/components/custom-text-field";
import { authImages } from "@/src/constants/images";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";
import { FooterText } from "../../../components/auth/footer-text";
import { Title } from "../../../components/auth/title";
import { ForgetPassword } from "./forget-password";

export const LoginScreen = () => {
  const router = useRouter();

  const handleRegisterPress = () => {
    router.push("/(auth)/register");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        bottomOffset={20}
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <HeaderImage ImageSrc={authImages.image} />

        <View style={styles.card}>
          <Title title="Welcome back!" subTitle="Sign in to your account" />

          <View style={styles.inputContainer}>
            <CustomTextField
              placeholder="Email Address"
              Icon={authImages.mail}
            />
            <CustomTextField
              placeholder="Password"
              Icon={authImages.lock}
              secureText={true}
            />
          </View>

          <ForgetPassword />

          <CustomButton
            title="Login"
            textStyle={{ color: "white" }}
            btnStyle={{ backgroundColor: "#6CC51D" }}
          />

          <FooterText
            question="Don’t have an account?"
            actionText="Sign up"
            onPress={handleRegisterPress}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  inputContainer: { gap: 5, marginTop: 10 },
  card: {
    padding: 20,
    minHeight: "50%",
    backgroundColor: "#F4F5F9",
    borderTopStartRadius: 10,
    gap: 10,
  },
});
