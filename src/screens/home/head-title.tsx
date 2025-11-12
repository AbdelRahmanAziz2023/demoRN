import { CustomText } from "@/src/components/custom-text";
import { iconImages } from "@/src/constants/images";
import { Pressable, StyleSheet, View } from "react-native";

type Props ={
    title:string;
    onPress?:()=>void;
}

const ArrowIcon = iconImages.arrow;

export const HeadTitle = ({title, onPress}:Props) => {
    return (
        <View style={styles.conatiner}>
            <CustomText text={title} textStyle={styles.title} />
            <Pressable onPress={onPress} >
                <ArrowIcon  />
            </Pressable>
        </View>
    )
}

const styles= StyleSheet.create({
    conatiner:{
        justifyContent:'space-between',
        flexDirection:'row',
        alignItems:'center',
    },
    title:{
        fontSize:18,
        fontFamily:"Poppins-SemiBold",
        color:'black',
    },
    image:{}

})