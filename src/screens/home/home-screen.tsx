import { SearchResult } from "@/src/components/search/search-result";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomSearchBar } from "./custom-search-bar";
import { HomeContent } from "./home-content";

export const HomeScreen = () => {
  const [isSearch, setIsSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const handleSearchTerm = (text: string) => {
    setSearchTerm(text);
  };

  const handleSearch = () => {
    setIsSearch(true);
  };

  const handleClearSearch = () => {
    setIsSearch(false);
  };

  return (
    <LinearGradient
      colors={["#FFFFFF", "#F4F5F9"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
        >
          <CustomSearchBar
            handleSearchTerm={handleSearchTerm}
            onFocusSearch={handleSearch}
            onClearSearch={handleClearSearch}
          />
          {isSearch ? (
            <SearchResult searchTerm={searchTerm} />
          ) : (
            <HomeContent />
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    gap: 20,
  },
});
