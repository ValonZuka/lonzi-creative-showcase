import type { ImgHTMLAttributes } from "react";
type Props = ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; priority?: boolean; quality?: number; placeholder?: string };
// <img> stand-in for next/image.
export default function Image({ fill, priority, quality: _q, placeholder: _ph, className, ...rest }: Props) {
  return <img loading={priority ? "eager" : "lazy"} className={(fill ? "absolute inset-0 h-full w-full " : "") + (className ?? "")} {...rest} />;
}
