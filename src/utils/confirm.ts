// src/utils/confirm.ts
import { Alert, Platform } from "react-native";

type ConfirmOptions = {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
};

export function showConfirm(options: ConfirmOptions, onConfirm: () => void) {
  if (Platform.OS === "web") {
    // window.confirm cuma bisa OK/Cancel, gabungkan title + message
    const result = window.confirm(`${options.title}\n\n${options.message}`);
    if (result) {
      onConfirm();
    }
  } else {
    Alert.alert(options.title, options.message, [
      { text: options.cancelText || "Batal", style: "cancel" },
      {
        text: options.confirmText || "Hapus",
        style: "destructive",
        onPress: onConfirm,
      },
    ]);
  }
}
