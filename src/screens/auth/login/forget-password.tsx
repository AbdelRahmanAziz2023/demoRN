import { CustomText } from "@/src/components/custom-text";
import { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";

export const ForgetPassword = () => {
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => setIsEnabled((prev) => !prev);

  return (
    <View style={styles.container}>
      <View style={styles.switchContainer}>
        <Switch
          value={isEnabled}
          onValueChange={toggleSwitch}
          trackColor={{ false: "#868889", true: "#6CC51D" }}
          thumbColor={isEnabled ? "#fff" : "#fff"}
        />
        <CustomText text={"Remember me"} textStyle={styles.switchText} />
      </View>
      <CustomText text={"Forget Password"} textStyle={styles.forgetText} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  switchText: {
    color: "#868889",
    letterSpacing: 1,
  },
  forgetText: {
    color: "#407EC7",
    letterSpacing: 1,
  },
});
