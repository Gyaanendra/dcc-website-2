import Image from "next/image";
import Link from "next/link";
import { subMembers } from "@/componants/Teams/team-data";
import { navigation, site } from "@/content/site";
import styles from "./Footer.module.css";

const techMemberNames = subMembers
  .filter(
    (member) =>
      member.department === "Technical" &&
      member.name !== "Shubham Kulshreshtha",
  )
  .map((member) => member.name);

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
        <a
          href="https://www.linkedin.com/in/shubham-kulshreshtha-00604b419"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.creditName}
        >
          Shubham Kulshreshtha
        </a>{" "}
        &amp;{" "}
        <a
          href="https://www.linkedin.com/in/aditya-agrawal-367337288/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.creditName}
        >
          Aditya Agrawal
        </a>
      </h4>

      <div className={styles.techStrip}>
        <span className={styles.techStripLabel}>TECH TEAM</span>
        <span className={styles.techStripNames}>
          {techMemberNames.join(" · ")}
        </span>
      </div>

      <div className={styles.bottomline}>
        <span>© {new Date().getFullYear()} DEAN CAREER CLOUD</span>
        <span>BUILT FOR WHAT COMES NEXT, {site.year}</span>
        <a href="#main">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
