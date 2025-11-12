import { StyleSheet, View, ViewStyle } from "react-native";
import { Skeleton } from "react-native-skeletons";

type Props = {
    containerStyle?: ViewStyle
}

export const CategoryItemSkeleton = ({containerStyle}: Props) => {
    return <View style={[styles.container, containerStyle]} >
        <Skeleton style={styles.imageContainer}/>
        <Skeleton style={styles.text} />
    </View>
}

const styles = StyleSheet.create({
container: {
    gap: 10,
    margin: 10,
    alignItems: "center",
  },
  imageContainer: {
    width: 52,
    height: 52,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    height: 10,
    width: 50,
    borderRadius: 4
  },
})