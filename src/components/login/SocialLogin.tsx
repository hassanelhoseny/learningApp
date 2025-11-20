import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type SocialLoginProps = {
  onPressFacebook?: () => void;
  onPressTwitter?: () => void;
  onPressApple?: () => void;
};

 const SocialLogin: React.FC<SocialLoginProps> = ({
  onPressFacebook,
  onPressTwitter,
  onPressApple,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.circle, { backgroundColor: "#3b5998" }]}
        onPress={onPressFacebook}
      />
      <TouchableOpacity
        style={[styles.circle, { backgroundColor: "#1DA1F2" }]}
        onPress={onPressTwitter}
      />
      <TouchableOpacity
        style={[styles.circle, { backgroundColor: "#000" }]}
        onPress={onPressApple}
      />
    </View>
  );
};

export default SocialLogin;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
