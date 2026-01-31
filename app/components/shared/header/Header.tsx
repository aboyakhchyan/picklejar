import React from "react";
import styles from "./Header.module.css";
import { paths, redirections } from "@constants";
import { RedirectionButton } from "@components";
import {TextAlignJustify} from 'lucide-react'

export const Header: React.FC = () => {
  return (
    <header className={styles.headerContainer}>
      <div className={styles.imgWrapper}>
        <img src={paths.piclejar} className={styles.icon} />
      </div>

      <nav className={styles.navContainer}>
        {redirections.map((redirection, index) => (
          <RedirectionButton key={index} href={redirection.redirectTo}>
            {redirection.title}
          </RedirectionButton>
        ))}
      </nav>

      <TextAlignJustify size={40} className={styles.menuIcon}/>
    </header>
  );
};
