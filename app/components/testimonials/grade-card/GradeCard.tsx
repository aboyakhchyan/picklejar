"use client"

import React from "react";
import styles from "./GradeCard.module.css";
import { StarIcon } from "@ui";
import { getNextColor, getRandomRotation } from "./util";

interface IGradeCardProps {
  className?: string;
  color: string;
  fullName: string
  thought: string
}

export const GradeCard: React.FC<IGradeCardProps> = ({ className, color, fullName, thought, ...props }) => {
  const stars = Array.from({ length: 5 });

  return (
    <div className={`${className} ${styles.gradeCard}`} style={{ backgroundColor: color }} {...props}>
      <div className={styles.starGrid}>
        {stars.map((_, index) => (
          <StarIcon
            key={index}
            color={getNextColor(index, color)}
          />
        ))}
      </div>
      <p className={styles.fullName}>{fullName}</p>
      <p className={styles.thought}>{thought}</p>
    </div>
  );
};
