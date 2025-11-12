import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { MenuItem } from "./menu-item";
import { ProfileHeader } from "./profile-header";

export default function ProfileScreen() {
  const menuItems = [
    { icon: "👤", label: "About me" },
    { icon: "📦", label: "My Orders" },
    { icon: "💚", label: "My Favorites" },
    { icon: "📍", label: "My Address" },
    { icon: "💳", label: "Credit Cards" },
    { icon: "💰", label: "Transactions" },
    { icon: "🔔", label: "Notifications" },
    { icon: "↩️", label: "Sign out" },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProfileHeader />

        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <MenuItem key={index} icon={item.icon} label={item.label} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  scrollContent: {
    paddingBottom: 100,
  },

  menu: {
    marginTop: 30,
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 1,
  },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#22c55e",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  fabIcon: {
    fontSize: 22,
    color: "#fff",
  },
});
