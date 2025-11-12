import { ActivityIndicator, StyleSheet, View } from "react-native";

export const CustomLoading = () => {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6CC51D" style={styles.activityIndicator} />
            <View style={styles.overlay} />
        </View>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    activityIndicator: {
        marginVertical: 20,
    marginTop: -10,
    marginBottom: -10,
    zIndex: 1,
    position: "relative",
    },
    overlay: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 0,
    },
});
