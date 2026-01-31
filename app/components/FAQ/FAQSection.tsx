import { theme } from "@/app/constants";
import { Title } from "../shared";
import { SoftCurve } from "../ui";
import styles from "./FAQ.module.css";
import { QuestionCard } from "./question-card";

export const questionList = [
  {
    question: "Do you work with other studios or brands ?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "How can I get in touch ?",
    answer: "Pickle Jar’s games have that rare mix of creativity and charm — every project feels handcrafted with love",
  },
  {
    question: "Do you work with other studios or brands ?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "Do you work with other studios or brands ?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export const FAQSection: React.FC = async () => {
  return (
    <section className={styles.faqContainer}>
      <Title $color="orange" $fontSize={112} className={styles.title}>
        FAQ
      </Title>

      <div className={styles.questionList}>
        {
          questionList.map((questionItem, index) => 
            <QuestionCard key={index} {...questionItem} index={index}/>
          )
        }
      </div>

      <div className={styles.shapesWrapper}>
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
      </div>
    </section>
  );
};
