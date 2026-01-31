import React from "react";
import styles from "./Footer.module.css";
import { aboutUsLinks, followUsLinks, paths, quickLinks, theme } from "@/app/constants";
import { RedirectionButton, TransparentButton } from "../button";
import { GooglePlayIcon } from "@ui";

export const Footer: React.FC = async () => {

  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerMain}>
        <div className={styles.imgWrapper}>
          <img src={paths.piclejar} className={styles.icon} alt="Pickle Jar Logo" />
        </div>

        <div className={styles.navSection}>
          <div className={styles.navGroup}>
            <p className={styles.groupTitle}>{quickLinks.title}</p>
            <div className={styles.links}>
              {quickLinks.sections.map((link, index) => (
                <RedirectionButton $hoverColor={theme.colors.blue.medium} key={index} href={link.redirectTo}>
                  {link.title}
                </RedirectionButton>
              ))}
            </div>
          </div>
          <div className={styles.navGroup}>
            <p className={styles.groupTitle}>{aboutUsLinks.title}</p>
            <div className={styles.links}>
              {aboutUsLinks.sections.map((link, index) => (
                <RedirectionButton $hoverColor={theme.colors.blue.medium} key={index} href={link.redirectTo}>
                  {link.title}
                </RedirectionButton>
              ))}
            </div>
          </div>
          <div className={styles.navGroup}>
            <p className={styles.groupTitle}>{followUsLinks.title}</p>
            <div className={styles.socialIcons}>
              {followUsLinks.paths.map((path, index) => (
                <img key={index} src={path} alt={path} className={styles.socialIcon} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.appLinks}>
          <TransparentButton>
            <GooglePlayIcon color={theme.colors.orange.main} />
            <div className={styles.leftSide}>
              <p className={styles.text}>Download on the</p>
              <p className={styles.store}>Play Store</p>
            </div>
          </TransparentButton>
          <TransparentButton>
            <img src={paths.apple} alt="Apple icon" />
            <div className={styles.leftSide}>
              <p className={styles.text}>Download on the</p>
              <p className={styles.store}>App Store</p>
            </div>
          </TransparentButton>
        </div>
        <div className={styles.legalInfo}>
          <p className={styles.infoText}>© 2025 Pickle Jar. All rights reserved.</p>
          <p className={styles.infoText}>
            Designed by <a href="https://conceptstudio.com/">Concept Studio</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
