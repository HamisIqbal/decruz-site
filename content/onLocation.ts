/**
 * "On location" social proof: national construction companies fly deCRUZ out
 * to shoot their content in person, at double rate plus travel and stay. The
 * clips are raw behind-the-scenes footage from those shoots (Cloudinary).
 */
const CLOUD = "https://res.cloudinary.com/dcsewsmhd/video/upload";

export type OnLocationClip = {
  id: string;
  /** Short caption shown under the clip. */
  label: string;
  videoSrc: string;
  /** Second to start the loop (and poster) at — skips camera setup. */
  start: number;
  /** Rotate 180° (clip was filmed with the camera mounted upside down). */
  flip?: boolean;
};

export const onLocation = {
  eyebrow: "On location",
  heading: "National builders fly us out — and pay double to do it.",
  story: [
    "Construction companies from across the country have hired Adan to come out and shoot their videos and content in person. They pay double, plus travel and stay, just to get him on site.",
    "When he asked one of them why they'd pay twice as much to bring someone in from out of state, the answer was simple:",
  ],
  quote: "I just want it done without a headache.",
  attribution: "National construction company client",
  closer:
    "That's the job: show up, shoot it right, and hand back content that's ready to run. Here's footage straight off those shoots.",
} as const;

export const onLocationClips: OnLocationClip[] = [
  {
    id: "bts-012",
    label: "Client walkthrough",
    videoSrc: `${CLOUD}/v1796889113/testimonial-vid-012.mp4`,
    start: 36,
  },
  {
    id: "bts-015",
    label: "Shoot day prep",
    videoSrc: `${CLOUD}/v1796889225/testimonial-vid-015.mp4`,
    start: 6,
  },
  {
    id: "bts-014",
    label: "On set",
    videoSrc: `${CLOUD}/v1796889181/testimonial-vid-014.mp4`,
    start: 15,
    flip: true,
  },
  {
    id: "bts-016",
    label: "Behind the scenes",
    videoSrc: `${CLOUD}/v1796887836/testimonial-vid-016.mp4`,
    start: 3,
  },
];
