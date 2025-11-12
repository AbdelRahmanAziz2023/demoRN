import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  currentIndex: number;
  data: any[];
  style?: ViewStyle;
};

export const SliderIndicator = ({ currentIndex, data, style }: Props) => {
  return (
    <View style={[styles.container, style]}>
      {data.map((_, i) => {
        const isActive = i === currentIndex;
        return (
          <View
            key={i.toString()}
            style={[
              styles.dot,
              isActive ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 10,
  },
  activeDot: {
    width: 18,
    backgroundColor: "#6CC51D",
    opacity: 1,
  },
  inactiveDot: {
    width: 6,
    backgroundColor: "#fff",
  },
});
