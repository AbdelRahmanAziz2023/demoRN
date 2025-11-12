import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function AuthLayout() {
  return (

   <KeyboardProvider statusBarTranslucent navigationBarTranslucent>

    <Stack screenOptions={{headerShown:false}}>

      <Stack.Screen name="auth"/>
      <Stack.Screen  name="login" />
      <Stack.Screen  name="register"  />
    </Stack>
    </KeyboardProvider>
  );
}
