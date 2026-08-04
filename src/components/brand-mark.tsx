import Image from "next/image";
import Link from "next/link";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 items-center" aria-label="Solusi Kuliah UT - Beranda">
      <Image
        src="/brand/logo-solusi-kuliah-ut.svg"
        alt="Logo Solusi Kuliah UT"
        width={compact ? 210 : 250}
        height={compact ? 45 : 54}
        className="h-auto w-[168px] max-w-full sm:w-[210px] lg:w-[225px]"
        priority
      />
    </Link>
  );
}
