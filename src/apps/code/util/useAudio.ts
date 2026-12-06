import { isServer } from "@solidjs/web";
import { createSignal, onSettled } from "solid-js";

const useAudio = (path: string): [() => boolean, () => void] => {
  const audio = isServer ? null : new Audio(`/${path}`);
  const [playing, setPlaying] = createSignal(false);

  const toggle = () => {
    if (!audio) return;
    const next = !playing();
    setPlaying(next);
    if (next) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  onSettled(() => {
    if (!audio) return;
    const handleEnd = () => setPlaying(false);
    audio.addEventListener("ended", handleEnd);
    return () => {
      audio.removeEventListener("ended", handleEnd);
      audio.pause();
    };
  });

  return [playing, toggle];
};

export default useAudio;
