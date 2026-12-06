import { createHotkeyStore, type HotkeyStore } from "@zag-js/hotkeys";
import { createUniqueId, onSettled } from "solid-js";

export interface UseHotkeysOptions {
  allowInInput?: boolean;
  preventDefault?: boolean;
}

let defaultStore: HotkeyStore | undefined;

function getHotkeyStore() {
  if (!defaultStore) {
    defaultStore = createHotkeyStore({ conflictBehavior: "allow" });
    defaultStore.init({ target: document });
  }
  return defaultStore;
}

export default function useHotkeys(
  keyCombo: string,
  handler: (event: KeyboardEvent) => void,
  options: UseHotkeysOptions = {},
) {
  const normalizedCombo = keyCombo.toLowerCase().trim();
  const combos =
    normalizedCombo === "?" || normalizedCombo === "shift+/" ? ["?", "shift+/"] : [keyCombo];

  for (const combo of combos) {
    const id = createUniqueId();
    onSettled(() => {
      const store = getHotkeyStore();
      store.register({
        id,
        hotkey: combo,
        action: (event) => {
          if (options.preventDefault) {
            event.preventDefault();
          }
          handler(event);
        },
        options: {
          preventDefault: options.preventDefault ?? false,
          enableOnFormTags: options.allowInInput ? true : false,
          enableOnContentEditable: options.allowInInput ? true : false,
        },
      });

      return () => {
        store.unregister(id);
      };
    });
  }
}
