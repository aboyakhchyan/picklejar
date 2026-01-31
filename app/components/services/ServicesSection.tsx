"use client";

import React, { useEffect, useRef } from "react";
import styles from "./Services.module.css";
import { Button, SubTitle, Title } from "../shared";
import { paths, theme } from "@/app/constants";
import { Card } from "./card";
import { SoftCurve } from "../ui/SoftCurve";
import { gsap } from "@lib";


const cardList = [
  { title: "Made to be played", path: "icons/cycle-shape.svg" },
  { title: "Small team, big flavor", path: "icons/peak-with-accents.svg" },
  { title: "Creative minds simple magic", path: "icons/curve-with-stars.svg" },
];

export const ServicesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          y: 80,
          opacity: 0,
          stagger: 0.2,
          duration: 1,
          ease: "back.out(1.7)",
        });
      }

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
    <section ref={containerRef} className={styles.servicesContainer}>
      <div className={styles.servicesBlock}>
        <div className={styles.servicesContent}>
          <SubTitle className={styles.subTitle}>About us</SubTitle>
          <Title as="h2" $fontSize={112} $width={1000}>
            Discover the world's largest shared Pickles jar
          </Title>
          <Button $backgroundColor={theme.colors.orange.main} $borderRadius={20}>
            <p className={styles.btnContent}>Get to know us</p>
          </Button>
        </div>
        <div ref={cardsRef} className={styles.servicesCardList}>
          {cardList.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </div>
      <div className={styles.shapesWrapper}>
        <img src={paths.roundedPeakOrange} className={styles.shape} alt="" />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
      </div>
    </section>
  );
};
