import type { CSSProperties, ReactNode } from "react";

export type HoloCardPreset =
  | "bursts"
  | "stars"
  | "shards"
  | "cosmos"
  | "rainbow"
  | "swirl"
  | "glitter"
  | "gold";

export interface HoloCardProps {
  image?: string;
  backImage?: string;
  children?: ReactNode;
  alt?: string;
  preset?: HoloCardPreset;
  foilColor?: string;
  baseColor?: string;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  tiltMax?: number;
  hoverScale?: number;
  radius?: number;
  width?: number | string;
  idle?: boolean;
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare function HoloCard(props: HoloCardProps): React.JSX.Element;
export default HoloCard;
