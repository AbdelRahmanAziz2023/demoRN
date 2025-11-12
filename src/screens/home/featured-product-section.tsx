import { ProductList } from "@/src/components/product/product-list"
import { StyleSheet, View } from "react-native"
import { HeadTitle } from "./head-title"


export const FeaturedProductSection = () => {
    return <View style={styles.container} >
        <HeadTitle title='Featured Product'/>
        <ProductList/>
    </View>
}

const styles = StyleSheet.create({
    container:{},
})