import Dialog from "@/components/dialog/dialog";
import useBaseApi from "@/service/base_api";
import React, { memo, useState } from "react";

import { Button, Dimensions, GestureResponderEvent, StyleSheet, Text, TextInput, View } from "react-native";
class CheckLoginModel {
    Status: boolean;
    AccountName: string | null;
    HasTouchFaceID: boolean;
    ResponseCode: number;
    Description: string;
    Extend: string | null;

    constructor(json: any) {
        this.Status = json.Status;
        this.AccountName = json.AccountName;
        this.HasTouchFaceID = json.HasTouchFaceID;
        this.ResponseCode = json.ResponseCode;
        this.Description = json.Description;
        this.Extend = json.Extend;
    }
}

type RequestPost = {
    AccountName: string;
    Location: string;
    RequestID: string;
    ClientIP: string;
    DeviceType: number;
    DeviceID: string;
    DeviceDetail: string;
    Environment: string;
    EnvironmentType: number;
};


export default function LoginScreenLayout() {
    const { callApi } = useBaseApi();

    const [dataResult, setData] = useState<CheckLoginModel | null>(null);

    const [visible, setVisible] = useState<boolean>(false);


    const [onConfirm, setOnConfirm] = useState<(() => void) | null>(null);

    var phoneTxt: string = ""
    var messageDialog: string = "Vui lòng nhập số điện thoại"
    var titleDialog: string = "Thông báo"
    var okTitle = "Đồng ý  2222"
    var closeTitle = "Đóng"



    const handleSignIn = async () => {
        if (phoneTxt.length < 1) {
            setVisible(true)
            return
        }
        const payload: RequestPost = {
            AccountName: "0333888999", Location: "string",
            RequestID: "",
            ClientIP: "117.103.228.53",
            DeviceType: 0,
            DeviceID: "",
            DeviceDetail: "fingerprint:897563670;devicebrowser:Chrome;OS:Windows-8.1;device:PC;devicetype:PC;resolution:1440x900",
            Environment: "string",
            "EnvironmentType": 0
        };
        const data = await callApi("/Account/v1.0/CheckAccountLogin", "POST", payload);
        const checkLoginModel = new CheckLoginModel(data);
        if (checkLoginModel != null) {
            setData(checkLoginModel)
        }
    }
    return (
        <View style={styles.container}>
            {/* <View style={styles.form}></View> */}
            <Text style={[styles.body, { marginBottom: 24 }]}>Số điện thoại</Text>
            <TextInput
                style={styles.input}
                placeholder="Phone"
                keyboardType="numeric"
                autoCapitalize="none"
                onChangeText={(text) => {
                    phoneTxt = text;
                }}
            // underlineColorAndroid={"transparent"}
            />
            <SignInButtonStatic handleSignIn={handleSignIn} />

            <Text style={[styles.body, { marginBottom: 24, marginTop: 24 }]}> {dataResult?.AccountName} {dataResult?.Description} {dataResult?.Extend} {dataResult?.HasTouchFaceID}</Text>
            <Dialog
                visible={visible}
                title={titleDialog}
                message={messageDialog}
                onClose={() => setVisible(false)}
                onConfirm={onConfirm}
                confirmText={okTitle}
                cancelText={closeTitle}
            />
        </View>
    );
}

type SignInButtonStaticProps = {
    handleSignIn: (event: GestureResponderEvent) => void;
};

const SignInButtonStatic = memo(({ handleSignIn }: SignInButtonStaticProps) => {
    return <Button title="Sign In" onPress={handleSignIn} />;
});
const { width } = Dimensions.get("window");
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },
    form: {
        width: width > 500 ? 400 : "90%",
        padding: 24,
        backgroundColor: "#fff",
        borderRadius: 8,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 24,
        textAlign: "center",
    },
    body: {
        fontSize: 20,
        fontWeight: "bold",

        textAlign: "center",
    },

    input: {
        height: 44,
        borderColor: "#ccc",
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 24,
        paddingHorizontal: 12,
        backgroundColor: "#fafafa",
    },
    inputContainer: {
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 16,
        paddingHorizontal: 12,
        paddingVertical: 4,
        backgroundColor: "#fafafa",
    },
    inputWithIcon: {
        flex: 1,
        paddingVertical: 4,

    },
    icon: { marginLeft: 8, paddingVertical: 8 }

});
