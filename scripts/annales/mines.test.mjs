import { describe, expect, it } from "vitest";
import { classifyMinesEntry } from "./mines.mjs";

function labels(entry, year) {
  return classifyMinesEntry(entry, year).map((item) => `${item.track}:${item.label}`);
}

describe("classifyMinesEntry", () => {
  it("reconnaît les épreuves spécifiques d'une filière", () => {
    expect(labels("2024/Maths/Maths-MP-1.pdf", 2024)).toEqual(["MP:Mathématiques 1"]);
    expect(labels("2024/Physique/Physique-MPI-2-2024.pdf", 2024)).toEqual(["MPI:Physique 2"]);
    expect(labels("2024/Chimie/Chimie-PC.pdf", 2024)).toEqual(["PC:Chimie"]);
    expect(labels("2025/INFO/Info-1-MPI.pdf", 2025)).toEqual(["MPI:Informatique 1"]);
  });

  it("distingue l'informatique commune et l'option MP", () => {
    expect(labels("Sujets-2023/Informatique-MP-PC-PSI.pdf", 2023)).toEqual([
      "MP:Informatique",
      "PC:Informatique",
      "PSI:Informatique",
    ]);
    expect(labels("2024/Informatique/Informatique commune-MP-PC-PSI.pdf", 2024)).toEqual([
      "MP:Informatique",
      "PC:Informatique",
      "PSI:Informatique",
    ]);
    expect(labels("2025/INFO/Info-option-MP.pdf", 2025)).toEqual(["MP:Informatique option MP"]);
    expect(labels("2019/MP-2019/Info-Opt-2019.pdf", 2019)).toEqual(["MP:Informatique option MP"]);
    expect(labels("2026/SUJETS CCMP 2026/EPREUVES_COMMUNES/Info-Commune.pdf", 2026)).toEqual([
      "MP:Informatique",
      "PC:Informatique",
      "PSI:Informatique",
    ]);
  });

  it("rattache IPT à PC et PSI uniquement", () => {
    expect(labels("2015/EPREUVES-COMMUNES/IPT-2015.pdf", 2015)).toEqual([
      "PC:Informatique",
      "PSI:Informatique",
    ]);
    expect(labels("2018/EPREUVES-COMMUNES-2018/Info-pour-tous-2018.pdf", 2018)).toEqual([
      "PC:Informatique",
      "PSI:Informatique",
    ]);
  });

  it("ignore les sciences industrielles, les langues et les annexes", () => {
    expect(labels("2024/SI/MP/SI-MP.pdf", 2024)).toEqual([]);
    expect(labels("2024/Francais.pdf", 2024)).toEqual([]);
    expect(labels("2024/SI/MP/SI-Annexes-MP.pdf", 2024)).toEqual([]);
    expect(labels("2020/MP/Physique-feuille-reponse-MP-1-2020.pdf", 2020)).toEqual([]);
  });
});
