import { PasswordInput } from "@/components";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import CustomButton from "../CustomButton";
import CustomInput from "../CustomInput";


export default function SignUpForm() {

      const [name, setName] = useState("");
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const [rePassword, setRePassword] = useState("");
      
    return (
      <View style={styles.card}>
        <CustomInput
        label="NAME"
          placeholder="John doe"
          value={name}
          onChangeText={setName}
          inputStyle={styles.inputContainer}
        />

        <CustomInput
        label="EMAIL"
          placeholder="example@gmail.com"
          value={email}
          onChangeText={setEmail}
          inputStyle={styles.inputContainer}
        />

        <PasswordInput
        label="PASSWORD"
          value={password}
          onChangeText={setPassword}
          placeholder="********"
          containerStyle={styles.inputContainer}
        />

        <PasswordInput
        label="RE-TYPE PASSWORD"
          value={rePassword}
          onChangeText={setRePassword}
          placeholder="********"
          containerStyle={styles.inputContainer}
        />

        <CustomButton
          title="SIGN UP"
          onPress={() => {}}
          containerStyle={styles.signUpBtn}
          textStyle={styles.signUpText}
        />
      </View>
    )
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    padding: 20,
    paddingBottom: "50%",
  },
  inputContainer: {
    backgroundColor: "#F2F4F7",
    padding: 10,
    borderRadius: 10,
    fontSize: 15,
    marginBottom: 10,
  },

  signUpBtn: {
    backgroundColor: "#E57A24",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: "25%",
  },
  signUpText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  }
})