import { Dimensions, Image, StyleSheet, View } from "react-native";

type Props = {
  imageSrc: string;
};

const { width, height } = Dimensions.get("window");

export const ProductDetailsImage = ({ imageSrc }: Props) => {
  return (
    <View style={styles.imageContainer}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: imageSrc }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: height * 0.4,
    backgroundColor: "#F4F5F9",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    padding: 20,
  },
  imageWrapper: {
    width: width * 0.7,
    height: width * 0.7,
    backgroundColor: "#fff",
    borderRadius: width * 0.35,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: "80%",
    height: "80%",
  },
});
