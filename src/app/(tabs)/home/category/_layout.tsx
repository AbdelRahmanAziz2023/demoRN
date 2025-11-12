import { Stack } from "expo-router";

export default function CategoryLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Categories" ,headerTitleAlign:"center" }}
      />
      <Stack.Screen
        name="[category]"
         options={({ route }) => ({
          // route.params.category comes from router.push params
          title: route.params?.category,
          headerTitleAlign: "center",
        })}
      />
    </Stack>
  );
}

