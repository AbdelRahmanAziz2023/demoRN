import { CustomText } from "@/src/components/custom-text";
import { iconImages } from "@/src/constants/images";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  imageSrc?: string;
  name?: string;
  email?: string;
};

export const ProfileHeader = ({ imageSrc, name, email }: Props) => {
  const Camera = iconImages.camera;
  return (
    <View style={styles.header}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400",
          }}
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.cameraButton}>
          <Camera width={15} height={15} />
        </TouchableOpacity>
      </View>

      <CustomText text={"Olivia Austin"} textStyle={styles.name} />

      <CustomText text={"oliviaaustin@gmail.com"} textStyle={styles.email} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginTop: 40,
  },
  imageContainer: {
    position: "relative",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 100,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#22c55e",
    borderRadius: 15,
    padding: 8,
  },
  name: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  email: {
    color: "#6b7280",
    fontSize: 14,
  },
});
