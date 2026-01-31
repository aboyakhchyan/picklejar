import React from "react";
import styles from "./LandingWrapper.module.css";

interface ILandingWrapperProps {
  children: React.ReactNode;
}

export const LandingWrapper: React.FC<ILandingWrapperProps> = ({ children }) => {
  return (
     <main className={styles.wrapper}>
      {children}
     </main>
  );
};
