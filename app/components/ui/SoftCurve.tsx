import { CSSProperties } from "react";

interface ISoftCurveProps {
  color?: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties
}

export const SoftCurve: React.FC<ISoftCurveProps> = ({ color = "currentColor", width, height, className, style }) => {
  return (
    <svg
      viewBox="0 0 426 278"
      fill="none"
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <path
        d="M125.304 19.9011C168.078 65.1236 236.109 97.6882 264.778 108.318C295.546 118.634 319.812 117.359 328.134 117.779C407.495 112.781 426.306 164.887 425.792 191.565C426.194 216.62 410.78 265.006 347.772 273.986C256.999 286.923 174.169 265.577 85.3122 191.865C0.62915 121.617 -6.31085 90.4788 3.29696 56.2848C14.8768 15.0724 82.53 -25.3215 125.304 19.9011Z"
        fill={color}
      />
    </svg>
  );
};
