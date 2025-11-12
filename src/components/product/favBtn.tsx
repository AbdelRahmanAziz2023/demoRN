import { iconImages } from "@/src/constants/images";
import { addToFav, removeFromFav } from "@/src/slices/favSlice";
import { AppDispatch, RootState } from "@/src/stores/store";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";

type Props = {
  productId: number;
};

export const FavBtn = ({ productId }: Props) => {
  const [isFav, setIsFav] = useState(false);

  const favList = useSelector((state: RootState) => state.fav.value);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const isFavorite = favList.some((item) => item.id === productId);
    setIsFav(isFavorite);
  }, [favList, productId]);

  const { heart: Heart, heartFill: HeartFill } = iconImages;

  const handlePress = () => {
    if (isFav) {
      dispatch(removeFromFav({ id: productId }));
      Toast.show({
        type: "success",
        text1: "Removed from favorites",
        visibilityTime: 2000,
        position: "top",
      })
    } else {
      dispatch(addToFav({ id: productId }));
      Toast.show({
        type: "success",
        text1: "Added to favorites",
        visibilityTime: 2000,
        position: "top",
      })
    }
    setIsFav((prev) => !prev);
  };
  return (
    <Pressable style={styles.heartBtn} onPress={handlePress}>
      {isFav ? <HeartFill /> : <Heart />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  heartBtn: {
    margin: 10,
    alignSelf: "flex-end",
  },
});
