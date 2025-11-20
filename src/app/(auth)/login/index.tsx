import {
  CustomButton,
} from "@/components";
import CustomInput from "@/components/CustomInput";
import LoginHeader from "@/components/login/LoginHeader";
import RememberText from "@/components/login/RememberText";
import SignUpText from "@/components/login/SignUpText";
import SocialLogin from "@/components/login/SocialLogin";
import { router } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";

const LoginScreen = () => {
  function handleLogin() {
    router.replace("/(tabs)");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LoginHeader />

      <CustomInput
        label="Email"
        placeholder="Email"
        inputStyle={styles.input}
      />
      <CustomInput
        label="PASSWORD"
        secureTextEntry
        placeholder="********"
        inputStyle={styles.input}
      />

      <RememberText />

      <CustomButton
        title="LOG IN"
        onPress={handleLogin}
        containerStyle={styles.loginBtn}
        textStyle={styles.loginText}
      />

      <SignUpText />

      <SocialLogin />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
    justifyContent: "center",
  },
  input: {
    backgroundColor: "#F2F4F7",
    padding: 15,
    borderRadius: 10,
    fontSize: 15,
    marginBottom: 15,
  },
  loginBtn: {
    backgroundColor: "#E57A24",
    paddingVertical: 15,
    alignItems: "center",
    borderRadius: 12,
  },
  loginText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default LoginScreen;
