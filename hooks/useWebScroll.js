import { useEffect } from "react";
import { Platform } from "react-native";

export default function useWebScroll() {
  useEffect(() => {
    if (Platform.OS !== "web") return;

    // Find the root app div and make it scrollable
    const rootDiv = document.getElementById("root");
    if (rootDiv) {
      rootDiv.style.height = "100vh";
      rootDiv.style.overflowY = "auto";
      rootDiv.style.overflowX = "hidden";
    }

    // Also find the first large div and make it scrollable
    const allDivs = [...document.querySelectorAll("div")];
    const bigDiv = allDivs.find(e => e.scrollHeight > e.clientHeight + 2);
    if (bigDiv) {
      bigDiv.style.overflowY = "auto";
      bigDiv.style.height = "100vh";
    }

    const handler = (e) => {
      if (rootDiv && rootDiv.scrollHeight > rootDiv.clientHeight) {
        rootDiv.scrollTop += e.deltaY;
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", handler, { passive: false });
    return () => window.removeEventListener("wheel", handler);
  }, []);
}
