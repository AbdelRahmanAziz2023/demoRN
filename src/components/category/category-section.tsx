import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { HeadTitle } from "../../screens/home/head-title";
import { CategoryList } from "./category-list";


export const CategorySection = () => {

    const router= useRouter();

    const handlePress=()=>{
        router.push('/home/category');
    }

    return (
        <View style={styles.container} >
           <HeadTitle title='Category' onPress={handlePress}/>
           <CategoryList/>
        </View>
    );
};

const styles = StyleSheet.create({
    container:{
        marginVertical:5,
        gap:10
    }
});