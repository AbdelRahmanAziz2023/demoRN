import React from "react";
import { Image, StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  ProImage?: string; 
  viewStyle?: ViewStyle;
  containerStyle?: ViewStyle;
};

export const ProductImage = ({ ProImage, viewStyle, containerStyle }: Props) => {
  const isValidUrl =
    typeof ProImage === "string" &&
    (ProImage.startsWith("http://") || ProImage.startsWith("https://"));

  const imageSource =  { uri: ProImage }
   

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.imageContainer, viewStyle]}>
        <Image source={imageSource} style={styles.image} resizeMode="contain" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    width: 85,
    height: 85,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5", 
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
