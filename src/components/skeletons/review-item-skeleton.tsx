import { StyleSheet, View } from "react-native";
import { Skeleton } from "react-native-skeletons";

export const ReviewItemSkeleton = () => {
    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Skeleton  width={50} height={50} borderRadius={50}/>
            </View>
            <View >
                <Skeleton  width={100} height={15} borderRadius={4} />
                <Skeleton  width={80} height={15} borderRadius={4} />
            </View>
            <View style={styles.line} />
            <View >
                <Skeleton  width={80} height={15} borderRadius={4} />
            </View>
            <Skeleton  width={"90%"} height={15} borderRadius={4} />
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    gap: 10,
  },

  line: {
    width: "100%",
    height: 1,
    backgroundColor: "#ccc",
  },
   headerContainer: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  imageContainer: {
    width: 52,
    height: 52,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
   
  },
  
});
