import React from "react";
import styles from "./JoinUs.module.css";
import { SubTitle, Title, TransparentButton } from "../shared";
import { paths, theme } from "@/app/constants";
import { InfoBadge, SoftCurve } from "../ui";

export const JoinUsSection: React.FC = async () => {
  return (
    <section className={styles.joinUsContainer}>
      <div className={styles.joinUsBlock}>
        <SubTitle>Join us</SubTitle>
        <Title as="h2" $fontSize={112} $width={1000} $color="orange">
          Our Jar Dropping game
        </Title>
        <TransparentButton $borderColor="orange" $gap={20}>
          <img src={paths.discordWithoutBorder} className={styles.discord} alt="Discord" />
          <p className={styles.text}>Discord</p>
        </TransparentButton>
      </div>
      <div className={styles.mainContentBlock}>
        <img src={paths.phone} className={styles.mainImg} alt="Phone" />
        <img src={paths.badgeBlue} className={styles.badge} />
        <InfoBadge $backgroundColor={theme.colors.orange.main} $left={0} $top={85}>
          <img src={paths.gamepad} className={styles.badgeIcon} alt="gamepad"/>
          <p className={styles.content}>Play at Your Own Pace</p>
        </InfoBadge>
        <InfoBadge $backgroundColor={theme.colors.blue.medium} $left={60} $top={2}>
          <img src={paths.lightBulb} className={styles.badgeIcon} alt="light bulb"/>
          <p className={styles.content}>Use Hints When You’re Stuck</p>
        </InfoBadge>
      </div>
      <img src={paths.gameLeftSide} alt="Game" className={styles.imgLeftSide}/>
      <img src={paths.gameRightSide} alt="Game" className={styles.imgRightSide}/>

      <div className={styles.shapesWrapper}>
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
        <SoftCurve color={theme.colors.blue.medium} className={styles.shape} />
      </div>
    </section>
  );
};
