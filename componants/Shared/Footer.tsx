import Image from "next/image";
import Link from "next/link";
import { navigation, site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bgArtwork} aria-hidden="true">
        <Image
          src="/Firefly.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImage}
          priority={false}
        />
        <div className={styles.bgScrim} />
      </div>

      <div className={styles.navigationRow}>
        <div className={styles.identity}>
          <strong>DEAN CAREER CLOUD</strong>
        </div>
        <nav aria-label="Footer navigation" className={styles.navigation}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              <span>{item.label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>

      <h4 className={styles.creditHeading}>
        <span className={styles.creditLabel}>CRAFTED BY</span>{" "}
        <span className={styles.creditName}>Shubham Kulshreshtha</span>
        <br />
        <span className={styles.creditLabel}>LINKEDIN</span>{" "}
        <a
          href="https://www.linkedin.com/in/shubham-kulshreshtha-00604b419"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.linkedin.com/in/shubham-kulshreshtha-00604b419
        </a>
      </h4>

      <div className={styles.bottomline}>
        <span>© {new Date().getFullYear()} DEAN CAREER CLOUD</span>
        <span>BUILT FOR WHAT COMES NEXT, {site.year}</span>
        <a href="#main">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
