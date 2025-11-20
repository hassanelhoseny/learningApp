import { BackButton, CustomText } from "@/components";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function Header() {
    return (
  <View style={styles.header}>
    <BackButton />

    <CustomText style={styles.title}>Sign Up</CustomText>
    <CustomText style={styles.subtitle}>Please sign up to get started</CustomText>
  </View>
    )
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    // fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#ccc",
    textAlign: "center",
    marginTop: 20,
  },
});
