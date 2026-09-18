import { useEffect } from "react";
import * as ScreenCapture from "expo-screen-capture";

export default function useScreenProtection() {
  useEffect(() => {
    ScreenCapture.preventScreenCaptureAsync();
    return () => {
      ScreenCapture.allowScreenCaptureAsync();
    };
  }, []);
}