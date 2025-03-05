const getClassName = (classId: number): string => {
  const classMap: { [key: number]: string } = {
    0: "Dark Wizard", // DW
    1: "Soul Master", // DW
    2: "Grand Master", // DW
    16: "Dark Knight", // DK
    17: "Blade Knight", // DK
    18: "Blade Master", // DK
    32: "Elf", // FE
    33: "Muse Elf", // FE
    34: "High Elf", // FE
    48: "Magic Gladiator", // MG
    49: "Duel Master", // MG
    64: "Dark Lord", // DL
    65: "Lord Emperor", // DL
    80: "Summoner", // SU
    81: "Bloody Summoner", // SU
    82: "Dimension Master", // SU
  };
  return classMap[classId] || "Unknown Class";
};

export default getClassName;
