import { CartItem } from "@/src/components/cart-item";
import { CustomButton } from "@/src/components/custom-button";
import { NoItem } from "@/src/components/search/no-item";
import { useGetProductsQuery } from "@/src/services/api/productsApi";
import { RootState } from "@/src/stores/store";
import * as WebBrowser from "expo-web-browser";
import React, { useCallback, useMemo } from "react";
import { FlatList, StyleSheet } from "react-native";
import { shallowEqual, useSelector } from "react-redux";

export const CartScreen = () => {
  // Fetch products
  const { data, isLoading, isError } = useGetProductsQuery(200);

  // Select cart using shallowEqual to prevent re-renders if array content same
  const cartList = useSelector(
    (state: RootState) => state.cart.value,
    shallowEqual
  );
  console.log("cartList", cartList);

  const handlePay = async () => {
    await WebBrowser.openBrowserAsync("https://buy.stripe.com/test_ABC123xyz");
  };

  // Memoized render function
  const renderItem = useCallback(
    ({ item }) => {
      const cartItem = cartList.find((c) => c.id === item.id);
      return <CartItem product={item} quantity={cartItem?.quantity || 1} />;
    },
    [cartList]
  );

  // Stable key extractor
  const keyExtractor = useCallback((item: any) => item.id.toString(), []);

  // Compute filtered products only when necessary
  const filteredProducts = useMemo(() => {
    if (!data?.products || cartList.length === 0) return [];
    return data.products.filter((product) =>
      cartList.some((cartItem) => cartItem.id === product.id)
    );
  }, [data?.products, cartList]);

  // Handle empty
  if (cartList.length === 0) {
    return <NoItem />;
  }

  return (
    <>
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      />
      <CustomButton
        title="Checkout"
        btnStyle={styles.btnStyle}
        textStyle={styles.btnTextStyle}
        onPress={handlePay}
      />
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 10,
    paddingBottom: 100,
    paddingTop: 50,
    gap: 20,
  },
  btnStyle: {
    position: "absolute",
    bottom: 50,
    backgroundColor: "#6CC51D",
    borderRadius: 12,
    paddingVertical: 16,
    shadowColor: "#6CC51D",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    marginHorizontal: 20,
    width: "90%",
  },
  btnTextStyle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
