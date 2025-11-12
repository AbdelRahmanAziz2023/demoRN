import { StyleSheet, Text, View } from 'react-native'

type Props = {
    text?: string
}

export const CustomError = ({text}: Props) => {
    return (
        <View style={styles.container}>
            <Text style={styles.errorText}>{text ?? "Something went wrong."}</Text>
            <View style={styles.separator} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#fff",
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    errorText: {
        fontSize: 20,
        color: "red",
        marginBottom: 10,
    },
    separator: {
        backgroundColor: "#ccc",
        height: 1,
        marginVertical: 10,
    },
});
