import type { AnchorHTMLAttributes } from "react";
// Plain anchor stand-in for next/link (single-page site, hash links only).
export default function Link(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean }) {
  const { prefetch: _p, ...rest } = props;
  return <a {...rest} />;
}
