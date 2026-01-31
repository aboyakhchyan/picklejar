"use client"

import React, { useState, useRef } from "react";
import styles from "./QuestionCard.module.css";
import { theme } from "@/app/constants";
import { gsap } from "@/app/lib";

interface IQuestionCardItemProps {
  index: number;
  question: string;
  answer: string;
}

export const QuestionCard: React.FC<IQuestionCardItemProps> = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerRef = useRef<HTMLParagraphElement>(null); 

  const hasQuestionMark = question.endsWith("?");
  const textWithoutMark = hasQuestionMark ? question.slice(0, -1) : question;
  
  const isLight = index % 2 === 0;
  const { medium, light } = theme.colors.blue;

  const toggleAccordion = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);

    gsap.killTweensOf(answerRef.current);

    gsap.to(answerRef.current, {
      height: nextState ? "auto" : 0,
      opacity: nextState ? 1 : 0,
      marginTop: nextState ? 20 : 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
  };

  return (
    <div
      className={`${styles.card} ${isOpen ? styles.active : ""}`}
      style={{ backgroundColor: isLight ? light : medium }}
      onClick={toggleAccordion}
    >
      <p className={styles.question}>
        {textWithoutMark}
        {hasQuestionMark && <span className={styles.mark}>?</span>}
      </p>

      <p ref={answerRef} className={styles.answer}>
        {answer}
      </p>
    </div>
  );
};