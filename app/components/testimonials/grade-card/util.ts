const COLOR_MAP: Record<string, string> = {
  "#5255C3": "#26286E",
  "#F7611B": "#5255C3",
  "#26286E": "#F7611B",
};

export const getNextColor = (indexCard: number, currentColor: string): string => {
  if (indexCard === 4) return "#FFFFFF";

  return COLOR_MAP[currentColor] || currentColor;
};

export const getRandomRotation = () => {
    const degrees = Math.floor(Math.random() * 361) - 180;
    
    return `rotate(${degrees}deg)`;
}