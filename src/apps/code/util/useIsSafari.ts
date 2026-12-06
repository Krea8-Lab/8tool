import { isServer } from "@solidjs/web";
import { createSignal, onSettled } from "solid-js";

export default function useIsSafari() {
  const [isSafari, setSafari] = createSignal(false);

  onSettled(() => {
    if (!isServer) {
      const safari =
        navigator.userAgent.indexOf("Safari") > -1 && navigator.userAgent.indexOf("Chrome") <= -1;
      setSafari(safari);
    }
  });

  return isSafari;
}
