import { CustomText } from "@/components";
import React from "react";
import { StyleSheet, View } from "react-native";

 const LoginHeader = () => (
  <View style={styles.header}>
    <CustomText style={styles.title}>Log In</CustomText>
    <CustomText style={styles.subtitle}>Please sign in to your existing account</CustomText>
  </View>
);

export default LoginHeader;

const styles = StyleSheet.create({
  header: {
    marginTop: 40,
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "black",
    fontFamily: 'SenRegular'
  },
  subtitle: {
    fontSize: 16,
    marginTop: 30,
  },
});
