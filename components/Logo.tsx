import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Yetu Group home">
      <Image className="logo__mark" src="/brand/yetu-mark-3d.svg" alt="" width={580} height={450} unoptimized priority />
      <span className="logo__text"><b>YETU</b><small>GROUP</small></span>
    </Link>
  );
}
