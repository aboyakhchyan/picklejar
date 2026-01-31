"use client";

import { paths, theme } from "@/app/constants";
import { Header, RedirectionButton, Title, TransparentButton } from "../shared";
import { GooglePlayIcon } from "../ui";
import styles from "./Hero.module.css";
import { SoftCurve } from "../ui/SoftCurve";
import { useEffect, useRef } from "react";
import { gsap } from "@lib";

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        skewY: 2,
        duration: 1.5,
        ease: "power3.out",
      });

      gsap.from(`.${styles.shape}`, {
        opacity: 0,
        scale: 0.5,
        stagger: 0.1,
        duration: 2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={styles.heroContainer}>
      <Header />
      <Title ref={titleRef} as="h2" $color="orange" $fontSize={150} $width={1270}>
        Redefine Mobile Gaming Industry
      </Title>
      <div className={styles.heroSectionFooter}>
        <div className={styles.footerLeftSide}>
          <TransparentButton>
            <GooglePlayIcon color={theme.colors.blue.dark} />
          </TransparentButton>
          <TransparentButton>
            <img src={paths.apple} alt="Apple icon" />
            <div className={styles.leftSide}>
              <p className={styles.text}>Download on the</p>
              <p className={styles.store}>App Store</p>
            </div>
          </TransparentButton>
        </div>
        <RedirectionButton href="/explore-more">Explore more</RedirectionButton>
      </div>
      <div className={styles.shapesWrapper}>
        <img src={paths.roundedPeakBlue} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
      </div>
    </section>
  );
};
