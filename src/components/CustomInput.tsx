import { CustomText } from "@/components";
import React from "react";
import {
  StyleSheet,
  TextInput,
  TextStyle,
  View,
  ViewStyle
} from "react-native";

type CustomInputProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  error?: string;

  containerStyle?: ViewStyle | ViewStyle[];
  inputStyle?: TextStyle | TextStyle[];
  labelStyle?: TextStyle | TextStyle[];
};

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <CustomText style={[styles.label, labelStyle]}>{label}</CustomText>}

      <TextInput
        // value={value}
        // onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        style={[styles.input, inputStyle]}
        placeholderTextColor="#AAB0B5"
      />

      {error ? <CustomText style={styles.error}>{error}</CustomText> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
    marginBottom: 5,
  },
  input: {
    height: 50,
    borderRadius: 10,
    backgroundColor: "#F2F4F7",
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#000",
    fontFamily:"SenRegular"
  },
  error: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
  },
});

export default CustomInput;