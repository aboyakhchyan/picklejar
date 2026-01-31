import React from "react";
import styles from "./Testimonials.module.css";
import { Players } from "./players";
import { Title } from "../shared";
import { theme } from "@/app/constants";
import { GradeCard } from "./grade-card";
import { SoftCurve } from "../ui";
import { ShuffleCards } from "./shuffle-cards";

export const TestimonialsSection: React.FC = async () => {
  return (
    <section className={styles.testimonialsContainer}>
      <Players />
      <Title $width={900} $fontSize={112}>
        Player Testimonials
      </Title>
      <ShuffleCards />

      <div className={styles.shapesWrapper}>
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
        <SoftCurve color={theme.colors.orange.main} className={styles.shape} />
      </div>
    </section>
  );
};
