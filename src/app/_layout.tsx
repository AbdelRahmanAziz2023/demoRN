import { Redirect, Stack } from "expo-router";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";
import { AuthProvider, useAuth } from "../context/auth-context";
import { FontProvider } from "../context/font-context";
import { store } from "../stores/store";

if (__DEV__) {
  require("../../ReactotronConfig");
}

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowBanner: true,
//     shouldPlaySound: true,
//     shouldSetBadge: true,
//     shouldShowList: true,
//   }),
// });

function RootNavigator() {
  const user = useAuth()?.user;
  console.log(user);
  if (user) return <Redirect href="/(auth)/auth" />;
  return <Redirect href="/(tabs)/home" />;
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <FontProvider>
        <AuthProvider>
          <Stack screenOptions={{ headerShown: false }} />
          <RootNavigator />
          <Toast /> {/* Place here */}
        </AuthProvider>
      </FontProvider>
    </Provider>
  );
}
