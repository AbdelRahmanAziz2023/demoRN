import { FooterText } from "@/src/components/auth/footer-text";
import { HeaderImage } from "@/src/components/auth/header-image";
import { Title } from "@/src/components/auth/title";
import { CustomButton } from "@/src/components/custom-button";
import { CustomTextField } from "@/src/components/custom-text-field";
import { authImages } from "@/src/constants/images";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";

export const RegisterScreen = () => {
  const router = useRouter();

  const handleLoginPress = () => {
    router.push("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        bottomOffset={20}
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <HeaderImage ImageSrc={authImages.image3} />
        <View style={styles.card}>
          <Title title="Create account" subTitle="Quickly create account" />

          <View style={styles.inputContainer}>
            <CustomTextField
              placeholder="Email Addresss"
              Icon={authImages.mail}
            />
            <CustomTextField
              placeholder="Phone Number"
              Icon={authImages.phone}
            />
            <CustomTextField
              placeholder="Password"
              Icon={authImages.lock}
              secureText={true}
            />
          </View>

          <CustomButton
            title="Sign up"
            textStyle={{ color: "white" }}
            btnStyle={{ backgroundColor: "#6CC51D" }}
          />

          <FooterText
            question="Already hava an account?"
            actionText="Login"
            onPress={handleLoginPress}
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
