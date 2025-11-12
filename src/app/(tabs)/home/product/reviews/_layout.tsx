import { Stack } from "expo-router";


export default function ReviewsLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Reviews", headerTitleAlign: "center", headerShadowVisible: false }} />
            <Stack.Screen name="addReview" options={{ title: "Add Review", headerTitleAlign: "center" }} />
        </Stack>
    );
}