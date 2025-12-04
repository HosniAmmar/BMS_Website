const grid = document.querySelector(".grid");
var Games = [
  "001_Doughit",
  "002_EscapeMotel",
  "003_HouseCleaner",
  "004_IdleDayCare",
  "005_KnittingFactory",
  "006_Pinlog Puzzle",
  "007_HexaHeroes",
  "008_CardMakerDIY",
  "009_RocketBattleground",
  "010_RailIt",
  "011_SeniorTime",
  "012_SlicingLand",
  "013_SpiderSaw",
  "014_SuperPunchArena",
  "015_WifeCarryRace",
  "016_WireUp",
  "017_WordHarvest",
  "018_WreckingBall_IO",
  "019_AthleticRush",
  "020_PlanetWars"
];
// Add enough rows to fill the screen vertically
const rowHeight = 100; // Height of each row including spacing
const screenHeight = window.innerHeight;
const rowsNeeded = Math.ceil(screenHeight / rowHeight);

for (let i = 0; i < rowsNeeded; i++) {
  const row = document.createElement("div");
  row.classList.add("grid-row");

  // Add enough icons to fill each row horizontally
  const iconWidth = 100; // Width of each icon including spacing
  const screenWidth = window.innerWidth;
  const iconsNeeded = Math.ceil(screenWidth / iconWidth) * 2; // 2x for seamless looping
  let randomNum = Math.random();

  for (let j = 0; j < iconsNeeded; j++) {
    const img = document.createElement("img");
    let min = 0;
    let max = Games.length;
    let randomInRange = Math.floor(Math.random() * (max - min + 1)) + min;
    var gameName = Games[(j+randomInRange )% Games.length];
    img.src = "./Games/" + gameName + "/Icon.png"; // Replace         with your icon
    img.alt = "Icon";
    row.appendChild(img);
  }

  grid.appendChild(row);
}
