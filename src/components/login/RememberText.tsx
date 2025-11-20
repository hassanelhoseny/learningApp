import { CustomText } from "@/components";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type RememberForgotProps = {
  onForgotPassword?: () => void;
  rememberChecked?: boolean;
};

 const RememberText: React.FC<RememberForgotProps> = ({
  onForgotPassword,
  rememberChecked = false,
}) => {
  return (
    <View style={styles.rowBetween}>
      <View style={styles.row}>
        <View style={[styles.checkbox, rememberChecked && styles.checked]} />
        <CustomText style={styles.remember}>Remember me</CustomText>
      </View>

      <TouchableOpacity onPress={onForgotPassword}>
        <CustomText style={styles.forgot}>Forgot Password</CustomText>
      </TouchableOpacity>
    </View>
  );
};

export default RememberText;

const styles = StyleSheet.create({
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    marginRight: 8,
  },
  checked: {
    backgroundColor: "#E57A24",
  },
  remember: {
    fontSize: 14,
    color: "#666",
  },
  forgot: {
    fontSize: 14,
    color: "#E57A24",
  },
});
