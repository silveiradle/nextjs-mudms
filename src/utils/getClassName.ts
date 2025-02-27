const getClassName = (classId: number): string => {
  const classMap: { [key: number]: string } = {
    0: "Dark Wizard",
    1: "Soul Master",
    2: "Grand Master",
    16: "Dark Knight",
    17: "Blade Knight",
    18: "Blade Master",
    32: "Elf",
    33: "Muse Elf",
    34: "High Elf",
    48: "Magic Gladiator",
    49: "Duel Master",
    64: "Dark Lord",
    65: "Lord Emperor",
    80: "Summoner",
    81: "Bloody Summoner",
    82: "Dimension Master",
  };
  return classMap[classId] || "Unknown Class";
};

export default getClassName;
