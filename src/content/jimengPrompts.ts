import type { ChapterId } from "../scene/sceneTypes";

export interface JimengPrompt {
  chapterId: ChapterId;
  title: string;
  imagePrompt: string;
  videoPrompt: string;
  negativePrompt: string;
}

const sharedStyle =
  "dark cinematic immersive exhibition space, premium minimalism, black background, white hand-drawn outline silhouettes, floating media fragments, shallow depth of field, subtle film grain, elegant composition, no colorful UI panels";
const negative =
  "no magical glow, no fantasy portal, no cartoon style, no bright neon overload, no busy dashboard, no stock photo look, no large readable fake text";

export const jimengPrompts: JimengPrompt[] = [
  {
    chapterId: "luxury-ritual",
    title: "Luxury Vehicle Sound Ritual",
    imagePrompt: `${sharedStyle}, elegant luxury car reveal stage, large vehicle silhouette, champagne gold accent reflections, sparse audience outline, premium launch ritual atmosphere`,
    videoPrompt: `${sharedStyle}, slow cinematic drift across a luxury vehicle reveal stage, white outline figures and floating event media fade in naturally, elegant and restrained`,
    negativePrompt: negative,
  },
  {
    chapterId: "game-worlds",
    title: "Game Sound Control Room",
    imagePrompt: `${sharedStyle}, dark game audio command room, floating game campaign screens, soundwave lines, data fragments showing scale without readable text, energetic but premium`,
    videoPrompt: `${sharedStyle}, floating game media fragments crossfade through a dark control room, subtle data pulses, camera moves forward slowly, no aggressive gaming HUD`,
    negativePrompt: negative,
  },
  {
    chapterId: "music-production",
    title: "Music Production Studio",
    imagePrompt: `${sharedStyle}, dark recording studio and control room, vocal booth silhouette, mixing console, floating waveform and lyric fragments, intimate craft atmosphere`,
    videoPrompt: `${sharedStyle}, slow focus pull from mixing console to floating waveform fragments and artist silhouette in a vocal booth, quiet and precise`,
    negativePrompt: negative,
  },
  {
    chapterId: "ai-music-systems",
    title: "AI Music Systems",
    imagePrompt: `${sharedStyle}, AI music training studio, workstation desk, dual monitors showing waveform, spectrogram, MIDI piano roll and voiceprint analysis, studio speakers, headphones, condenser microphone, MIDI keyboard, floating training data layers, fragments of nostalgic Chinese song memory, a half-formed virtual singer silhouette inside the audio system, technical and artistic fusion`,
    videoPrompt: `${sharedStyle}, seamless looping ambient motion in an AI music training studio, waveform and spectrogram screens slowly shifting, floating training data layers moving gently, the virtual singer silhouette softly appearing and fading inside the system, restrained technical music laboratory atmosphere`,
    negativePrompt: negative,
  },
  {
    chapterId: "orchestral-stage",
    title: "Orchestral Stage",
    imagePrompt: `${sharedStyle}, orchestra stage in darkness, musicians drawn as white hand-sketched outlines, floating rehearsal screens, deep perspective, grand quiet cinematic tone`,
    videoPrompt: `${sharedStyle}, camera glides through an orchestral stage, white outline musicians appear gradually, floating performance screens crossfade softly`,
    negativePrompt: negative,
  },
  {
    chapterId: "ip-growth-engine",
    title: "IP Growth Control Room",
    imagePrompt: `${sharedStyle}, dark media operations control room, floating short-video frames, content calendar fragments, audience map lines, low-key growth system atmosphere`,
    videoPrompt: `${sharedStyle}, floating short-video frames and audience map lines gently assemble in a dark control room, strategic and premium, no sales deck feeling`,
    negativePrompt: negative,
  },
  {
    chapterId: "credits-wall",
    title: "Career Credits Wall",
    imagePrompt: `${sharedStyle}, floating career timeline wall shaped like a soundwave, small media cards and role markers, compact elegant proof wall, no readable fake text`,
    videoPrompt: `${sharedStyle}, timeline fragments gather into a floating soundwave credits wall, soft crossfade, quiet final proof moment`,
    negativePrompt: negative,
  },
];
