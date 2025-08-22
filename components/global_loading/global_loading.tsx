import { useLoading } from "@/provider/loading_provider";
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function GlobalLoading() {
    const { isLoading } = useLoading();
    if (!isLoading) return null;

    return (
        <View style={styles.overlay}>
            <ActivityIndicator size="small" color="#fff" />
        </View>
    );
}
const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
    },
});
