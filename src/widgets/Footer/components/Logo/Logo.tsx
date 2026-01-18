import Link from "next/link";
import Image from "next/image";

import s from "./Logo.module.css";

export default function Logo() {
  return (
    <Link href="/" className={s.link}>
      <Image src="/logo.svg" alt="Логотип сайта" width={85} height={15} className={s.logo} />
    </Link>
  );
}
