import Header from "@/components/signup/Header";
import SignUpForm from "@/components/signup/SignUpForm";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";


export default function SignUpScreen() {


  return (
    <ScrollView style={styles.container}>
      <Header />
       <SignUpForm />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B0D22" },
});
