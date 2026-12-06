import { isServer } from "@solidjs/web";
import { createSignal, onSettled } from "solid-js";

export default function usePngClipboardSupported() {
  const [supported, setSupported] = createSignal(false);

  onSettled(() => {
    if (
      !isServer &&
      window.navigator &&
      window.navigator.clipboard &&
      typeof ClipboardItem === "function"
    ) {
      setSupported(true);
    }
  });

  return supported;
}
