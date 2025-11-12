import { homeImages } from "@/src/constants/images";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

type Props = {
  handleSearchTerm: (text: string) => void;
  onFocusSearch?: () => void;
  onClearSearch?: () => void;
};

export const CustomSearchBar = ({
  handleSearchTerm,
  onFocusSearch,
  onClearSearch,
}: Props) => {
  const [value, setValue] = useState("");
  const handleSearch = (text: string) => {
    setValue(text);
    handleSearchTerm(text);

    if (text === "") {
      onClearSearch?.();
    } else {
      onFocusSearch?.();
    }
  };

  // SVG components
  const SearchIcon = homeImages.search;
  const FiltersIcon = homeImages.filters;

  return (
    <View style={styles.container}>
      <SearchIcon />
      <TextInput
        placeholder="Search keywords.."
        onFocus={onFocusSearch}
        value={value}
        onBlur={() => {
          if (value === "") onClearSearch?.();
        }}
        style={styles.textField}
        onChangeText={handleSearch}
        placeholderTextColor="#868889"
      />
      {value !== "" && (
        <Pressable
          onPress={() => {
            setValue("");
            handleSearchTerm("");
            onClearSearch?.();
          }}
        >
          <Ionicons name="close-circle" size={18} color="#888" />
        </Pressable>
      )}
      <Pressable onPress={() => {}}>
        <FiltersIcon />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    backgroundColor: "#F4F5F9",
    width: "100%",
    height: 50,
    borderRadius: 5,
    gap: 10,
  },
  textField: {
    flex: 1,
    height: 50,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    fontSize: 15,
    color: "#868889",
    fontFamily: "Poppins-Medium",
  },
});
