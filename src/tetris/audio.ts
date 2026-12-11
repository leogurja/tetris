import type { Sfx } from "@/lib/constants/audio-files";
import { DEFAULT_VOLUMES } from "@/lib/constants/audio-files";

export const play = (audio: Sfx) => {
  const clone = document
    .querySelector(`#${audio}`)
    ?.cloneNode(true) as HTMLAudioElement;
  clone.volume = DEFAULT_VOLUMES[audio];
  clone.play();
};
