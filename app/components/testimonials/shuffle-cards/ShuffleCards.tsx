"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@lib";
import styles from "./ShuffleCards.module.css";
import { GradeCard } from "../grade-card";
import { theme } from "@/app/constants";

const gradeCards = [
  {
    fullName: "Elena M",
    thought:
      "Pickle Jar’s games have that rare mix of creativity and charm — every project feels handcrafted with love",
    color: theme.colors.blue.light,
  },
  {
    fullName: "Liam Timberland",
    thought:
      "Working with Pickle Jar was pure fun. They think small, dream big, and deliver something truly flavorful.",
    color: theme.colors.orange.main,
  },
  {
    fullName: "Janet Jackson",
    thought: "You can feel the passion behind every pixel. Their worlds are simple, yet so alive.",
    color: theme.colors.blue.dark,
  },
  {
    fullName: "Liam Timberland",
    thought:
      "Working with Pickle Jar was pure fun. They think small, dream big, and deliver something truly flavorful.",
    color: theme.colors.orange.main,
  },
  {
    fullName: "Elena M",
    thought:
      "Pickle Jar’s games have that rare mix of creativity and charm — every project feels handcrafted with love",
    color: theme.colors.blue.light,
  },
];

export const ShuffleCards: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(containerRef);

    mm.add("(min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.shuffleCards} > div`);

      const startStates = [
        { x: -1000, y: -500, rotate: -90 },
        { x: -1000, y: 500, rotate: -45 },
        { x: 0, y: 1200, rotate: 0 },
        { x: 1000, y: -500, rotate: 45 },
        { x: 1000, y: 500, rotate: 90 },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2000",
          scrub: 1,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        tl.from(
          card,
          {
            x: startStates[i]?.x,
            y: startStates[i]?.y,
            rotation: startStates[i]?.rotate,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
          },
          i * 0.3
        );
      });

      tl.to({}, { duration: 1 });
    });

    return () => mm.revert();
  }, []);

  return (
    <div className={styles.shuffleCards} ref={containerRef}>
      {gradeCards.map((card, index) => (
        <GradeCard key={index} {...card} />
      ))}
    </div>
  );
};
