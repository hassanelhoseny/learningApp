import { CustomText } from "@/components";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type SignUpOrProps = {
  onPressSignUp?: () => void;
};

 const SignUpText: React.FC<SignUpOrProps> = ({ onPressSignUp }) => {
  
  const handleSignUp = () => {
    if (onPressSignUp) {
      onPressSignUp();
    } else {
      router.navigate("/signup");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.signupContainer} onPress={handleSignUp}>
        <CustomText style={styles.signupText}>Don’t have an account?</CustomText>
        <CustomText style={styles.signUp}> SIGN UP</CustomText>
      </TouchableOpacity>

      <CustomText style={styles.or}>Or</CustomText>
    </View>
  );
};

export default SignUpText ;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: "center",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  signupText: {
    fontSize: 14,
    color: "#666",
  },
  signUp: {
    fontSize: 14,
    color: "#E57A24",
    fontWeight: "600",
  },
  or: {
    fontSize: 16,
    color: "#777",
    textAlign: "center",
  },
});
