import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="VoltCare home">
      <Image src="/brand-mark.svg" alt="VoltCare Electric Services" width={180} height={48} priority />
    </Link>
  );
}
