import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Props {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  containerStyle?: object;
}

export default function PasswordInput({
  label,
  value,
  onChangeText,
  placeholder,
  containerStyle,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <View style={{ marginBottom: 16 }}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.container, containerStyle]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={!show}
          style={styles.input}
          placeholderTextColor="#AEB3C0"
        />

        <TouchableOpacity onPress={() => setShow(!show)}>
          <Ionicons name={show ? "eye-off" : "eye"} size={22} color="#AEB3C0" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
   fontSize: 14,
    fontWeight: "600",
    color: "#555",
    marginBottom: 5,
  },
  container: {
    backgroundColor: "#F2F5FA",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#000",
  },
});
