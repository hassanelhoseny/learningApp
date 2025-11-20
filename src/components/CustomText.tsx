import React from "react";
import { StyleSheet, Text, TextProps, TextStyle } from "react-native";

interface CustomTextProps extends TextProps {}

export default function CustomText({ children, style, ...rest }: CustomTextProps) {
  return (
    <Text {...rest} style={[styles.text, style as TextStyle]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: "SenRegular", 
    fontSize: 16,           
    color: "#000",            
  },
});