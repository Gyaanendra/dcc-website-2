"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./not-found.module.css";

interface BubbleItem {
  id: number;
  offsetX: number;
  offsetY: number;
  driftX: number;
}

const BUBBLE_TTL_MS = 5000;

export default function NotFound() {
  const [bubbles, setBubbles] = useState<BubbleItem[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
    };
  }, []);

  const handleCharacterClick = () => {
    const id = nextIdRef.current++;
    const angle = (id * 137.5 * Math.PI) / 180;
    const offsetX = Math.round(Math.cos(angle) * 28);
    const offsetY = Math.round(Math.sin(angle) * 14) - 6;
    const driftX = id % 2 === 0 ? 26 : -26;

    setBubbles((prev) => [...prev, { id, offsetX, offsetY, driftX }]);

    const timer = window.setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== id));
      timersRef.current = timersRef.current.filter((t) => t !== timer);
    }, BUBBLE_TTL_MS);

    timersRef.current.push(timer);
  };

  return (
    <main id="main" className={styles.page} data-not-found-page>
      <div className={styles.topbar}>
        <Link
          className={styles.brand}
          href="/"
          aria-label="Dean Career Cloud home"
        >
          <Image
            src="/media/dcc-black.png"
            alt="DCC Logo"
            width={220}
            height={84}
            style={{
              height: "clamp(54px, 5vw, 84px)",
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Link>
        <div className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>STATUS 404</span>
          <span aria-hidden="true">•</span>
          <span>ROUTE SWEPT AWAY</span>
        </div>
      </div>

      <div className={styles.content}>
        <section className={styles.copy} aria-label="Page not found">
          <h1>セグフォルト！</h1>
          <p className={styles.lead}>
            Looks like this page left the club before u had joined .
          </p>
          <p className={styles.note}>
            If you would be so kind as to go back until we find it. Thanks!
          </p>
          <Link
            className={styles.goBack}
            href="/"
            aria-label="Go back to the homepage"
          >
            <span aria-hidden="true">→</span>
            <span>Go back</span>
          </Link>
        </section>

        <div className={styles.scene}>
          <div className={styles.digits}>
            <span className={styles.digit} aria-hidden="true">
              4
            </span>
            <span className={styles.zeroStage}>
              <span className={styles.zeroBack} aria-hidden="true">
                0
              </span>
              <span className={styles.portalShadow} aria-hidden="true" />
              <span className={styles.characterRig}>
                {bubbles.map((bubble) => (
                  <output
                    key={bubble.id}
                    className={styles.secretBubble}
                    style={
                      {
                        "--offset-x": `${bubble.offsetX}%`,
                        "--offset-y": `${bubble.offsetY}%`,
                        "--drift-x": `${bubble.driftX}%`,
                      } as CSSProperties
                    }
                  >
                    섹시한 남자
                  </output>
                ))}
                <button
                  type="button"
                  className={styles.characterTrigger}
                  onClick={handleCharacterClick}
                  aria-label="DCC character"
                >
                  <Image
                    className={styles.characterBody}
                    src="/images/404/dcc-character-cutout.png"
                    alt=""
                    width={1254}
                    height={1254}
                    priority
                    sizes="(max-width: 900px) 65vw, 35vw"
                  />
                  <Image
                    className={styles.characterHead}
                    src="/images/404/dcc-character-cutout.png"
                    alt=""
                    width={1254}
                    height={1254}
                    sizes="(max-width: 900px) 65vw, 35vw"
                  />
                </button>
              </span>
              <span className={styles.zeroFront} aria-hidden="true">
                0
              </span>
            </span>
            <span className={styles.digit} aria-hidden="true">
              4
            </span>
          </div>
        </div>
      </div>

      <div className={styles.bottomRule} aria-hidden="true" />
    </main>
  );
}
