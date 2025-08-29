import React from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

interface DialogProps {
    visible: boolean;
    title?: string;
    message?: string;
    onClose: () => void;
    onConfirm?: (() => void) | null;
    confirmText?: string;
    cancelText?: string;
}

const Dialog: React.FC<DialogProps> = ({
    visible,
    title = "Notice",
    message = "",
    onClose,
    onConfirm,
    confirmText = "OK",
    cancelText = "Cancel",
}) => {
    return (
        <Modal transparent={true} visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.dialog}>
                    {title ? <Text style={styles.title}>{title}</Text> : null}
                    {message ? <Text style={styles.message}>{message}</Text> : null}

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.button} onPress={onClose}>
                            <Text style={styles.buttonText}>{cancelText}</Text>
                        </TouchableOpacity>

                        {confirmText.length > 1 && onConfirm && (
                            <TouchableOpacity
                                style={[styles.button, styles.confirmButton]}
                                onPress={onConfirm}
                            >
                                <Text style={[styles.buttonText, styles.confirmText]}>
                                    {confirmText}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default Dialog;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    dialog: {
        width: 280,
        backgroundColor: "white",
        borderRadius: 12,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 10,
        textAlign: "center",
    },
    message: {
        fontSize: 15,
        color: "#444",
        marginBottom: 20,
        textAlign: "center",
    },
    actions: {
        flexDirection: "row",
        justifyContent: "flex-end",
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 15,
    },
    confirmButton: {
        marginLeft: 10,
    },
    buttonText: {
        fontSize: 16,
        color: "#666",
    },
    confirmText: {
        color: "#007AFF", // iOS blue
        fontWeight: "600",
    },
});
