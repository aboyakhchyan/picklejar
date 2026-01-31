"use client";

import React, { useEffect, useRef } from "react";
import styles from "./Players.module.css";
import { gsap } from "@lib";

const players = [
  {
    id: 1,
    path: "images/person_1.png",
  },
  {
    id: 2,
    path: "images/person_2.png",
  },
  {
    id: 3,
    path: "images/person_3.png",
  },
];

export const Players: React.FC = () => {
  const countRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!countRef.current) return;

    const target = { val: 1 };
    const endValue = 200;

    const animate = gsap.to(target, {
      val: endValue,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: countRef.current,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.innerText = `+${Math.round(target.val)}`;
        }
      },
    });

    return () => {
      animate.kill();
      if (animate.scrollTrigger) animate.scrollTrigger.kill();
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        {players.slice(0, 3).map((player, index) => (
          <img
            className={styles.card}
            key={player.id}
            src={player.path}
            style={{ left: 32 * index + 1 }}
            alt="player"
          />
        ))}
      </div>
      <div className={styles.content}>
        <p className={styles.count} ref={countRef}>
          +1
        </p>
        <p className={styles.desc}>Active players</p>
      </div>
    </div>
  );
};
