const getClassImage = (classId: number): string => {
  const classImageMap: { [key: number]: string } = {
    0: "/assets/images/dw.jpg", // Dark Wizard
    1: "/assets/images/dw.jpg", // Soul Master
    2: "/assets/images/dw.jpg", // Grand Master
    16: "/assets/images/dk.jpg", // Dark Knight
    17: "/assets/images/dk.jpg", // Blade Knight
    18: "/assets/images/dk.jpg", // Blade Master
    32: "/assets/images/fe.jpg", // Elf
    33: "/assets/images/fe.jpg", // Muse Elf
    34: "/assets/images/fe.jpg", // High Elf
    48: "/assets/images/mg.jpg", // Magic Gladiator
    49: "/assets/images/mg.jpg", // Duel Master
    64: "/assets/images/dl.jpg", // Dark Lord
    65: "/assets/images/dl.jpg", // Lord Emperor
    80: "/assets/images/su.jpg", // Summoner
    81: "/assets/images/su.jpg", // Bloody Summoner
    82: "/assets/images/su.jpg", // Dimension Master
  };

  return classImageMap[classId] || "/assets/images/unknown.jpg";
};

export default getClassImage;
