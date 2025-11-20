import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const isLoggedIn = false; 

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoggedIn) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)/login");
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [isLoggedIn]);

  return null;
}
