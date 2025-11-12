import { sliderImages } from "@/src/constants/images";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from "react-native";
import { SvgProps } from "react-native-svg";
import { SliderIndicator } from "./slider-indicator";

const { width: windowWidth } = Dimensions.get("window");
const AUTO_SCROLL_INTERVAL = 3000; // 3 seconds

export default function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollTimer = useRef<NodeJS.Timeout | null>(null);

  const images: React.FC<SvgProps>[] = [
    sliderImages.image1,
    sliderImages.image2,
    sliderImages.image3,
    sliderImages.image4,
  ];

  const totalSlides = images.length;

  useEffect(() => {
    if (scrollTimer.current) clearInterval(scrollTimer.current);

    scrollTimer.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % totalSlides;
        flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
        return nextIndex;
      });
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      if (scrollTimer.current) clearInterval(scrollTimer.current);
    };
  }, [totalSlides]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const newIndex = Math.round(offsetX / windowWidth);
      setCurrentIndex(newIndex);
    },
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={images}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item: SvgImage }) => (
          <View style={styles.slide}>
            <SvgImage width={windowWidth} height={250} preserveAspectRatio="xMidYMid slice" />
          </View>
        )}
      />

      <SliderIndicator
        currentIndex={currentIndex}
        data={images}
        style={styles.slider}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 20,
  },
  slide: {
    width: windowWidth,
    justifyContent: "center",
    alignItems: "center",
  },
  slider: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
  },
});
