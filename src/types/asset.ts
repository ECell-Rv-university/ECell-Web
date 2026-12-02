export type AssetCategory =
  | "events/argonyx-26"
  | "events/argonyx-26/winners"
  | "events/argonyx-26/winners/extra"
  | "events/argonyx-hackathon"
  | "events/hacktoberfest-26"
  | "events/hacktoberfest-26/winners"
  | "events/talk-startup-with-me"
  | "events/winter-tech-talk"
  | "home"
  | "speakers"
  | "speaker-logo"
  | "sponsors"
  | "team";

export interface MediaAsset {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
}
