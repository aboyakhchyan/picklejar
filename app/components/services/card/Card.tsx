"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import styles from "./Card.module.css";

interface ICardProps {
  title: string;
  path: string;
}

export const Card: React.FC<ICardProps> = ({ title, path }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const setX = gsap.quickSetter(card, "--mouse-x", "px");
    const setY = gsap.quickSetter(card, "--mouse-y", "px");

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left);
      const y = (e.clientY - rect.top);

      gsap.to({}, {
        duration: 0.2,
        onUpdate: () => {
          setX(x);
          setY(y);
        },
        overwrite: "auto",
        ease: "power2.out"
      });
    };

    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);


  return (
    <div className={styles.cardContainer} ref={cardRef}>
      <div className={styles.borderLight} />
      <div className={styles.innerContent} />
      
      <div className={styles.imgWrapper}>
        <img src={path} className={styles.cardImg} alt={title} />
      </div>
      <p className={styles.cardContent}>{title}</p>
    </div>
  );
};