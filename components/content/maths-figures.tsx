import type { ReactNode } from "react";
import type { MathsFigureId } from "@/lib/content/maths-commun-types";

const INK = "#0b0e0c";
const LIME = "#799c2f";
const LIME_SOFT = "#e8f2cf";
const SKY = "#4f8aa8";
const SKY_SOFT = "#e3f0f8";
const LINE = "#d8d2c3";
const PAPER = "#fbfaf4";
const MUTED = "#777c71";

function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
      </marker>
    </defs>
  );
}

function Frame({ children, caption, label }: { children: ReactNode; caption: string; label: string }) {
  return (
    <figure className="maths-figure" role="img" aria-label={label}>
      <svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1" y="1" width="638" height="258" rx="14" fill={PAPER} stroke={LINE} />
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Venn() {
  return (
    <Frame
      label="Diagramme de Venn de deux ensembles A et B inclus dans E"
      caption="Deux ensembles A et B dans un ensemble de référence E. L’intersection est la zone commune ; le complémentaire se lit par rapport au cadre."
    >
      <rect x="46" y="26" width="548" height="208" rx="20" fill="#ffffff" stroke={LINE} strokeWidth="1.5" />
      <circle cx="270" cy="130" r="78" fill={LIME_SOFT} stroke={LIME} strokeWidth="2.5" opacity="0.9" />
      <circle cx="370" cy="130" r="78" fill={SKY_SOFT} stroke={SKY} strokeWidth="2.5" opacity="0.9" />
      <text x="212" y="136" fontSize="22" fontWeight="700" fill={INK} textAnchor="middle">A</text>
      <text x="428" y="136" fontSize="22" fontWeight="700" fill={INK} textAnchor="middle">B</text>
      <text x="70" y="54" fontSize="14" fontWeight="700" fill={MUTED}>E</text>
      <text x="320" y="246" fontSize="12" fill={MUTED} textAnchor="middle">A ∩ B</text>
      <line x1="320" y1="214" x2="320" y2="198" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
    </Frame>
  );
}

function UnitCircle() {
  return (
    <Frame
      label="Cercle trigonométrique avec un angle theta, son cosinus et son sinus"
      caption="Le cercle trigonométrique : un angle θ se lit deux fois, comme arc et comme couple (cos θ, sin θ)."
    >
      <line x1="80" y1="130" x2="560" y2="130" stroke={LINE} strokeWidth="1.5" />
      <line x1="320" y1="240" x2="320" y2="22" stroke={LINE} strokeWidth="1.5" />
      <circle cx="320" cy="130" r="90" fill="none" stroke={INK} strokeWidth="2" />
      <line x1="320" y1="130" x2="394" y2="78" stroke={LIME} strokeWidth="3" />
      <line x1="394" y1="78" x2="394" y2="130" stroke={SKY} strokeWidth="2" strokeDasharray="5 4" />
      <line x1="320" y1="130" x2="394" y2="130" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
      <path d="M 360 130 A 40 40 0 0 0 352 108" fill="none" stroke={MUTED} strokeWidth="1.5" />
      <circle cx="394" cy="78" r="5" fill={LIME} />
      <text x="366" y="120" fontSize="14" fill={INK}>θ</text>
      <text x="366" y="150" fontSize="13" fill={MUTED}>cos θ</text>
      <text x="402" y="108" fontSize="13" fill={SKY}>sin θ</text>
      <text x="414" y="126" fontSize="12" fill={MUTED}>1</text>
      <text x="548" y="150" fontSize="12" fill={MUTED}>Re</text>
      <text x="334" y="34" fontSize="12" fill={MUTED}>Im</text>
    </Frame>
  );
}

function ComplexPlane() {
  return (
    <Frame
      label="Plan complexe avec un point z, son conjugué et son module"
      caption="Le plan complexe : z et son conjugué sont symétriques par rapport à l’axe réel ; le module est la distance à l’origine."
    >
      <line x1="70" y1="140" x2="570" y2="140" stroke={LINE} strokeWidth="1.5" />
      <line x1="170" y1="240" x2="170" y2="22" stroke={LINE} strokeWidth="1.5" />
      <line x1="170" y1="140" x2="430" y2="62" stroke={LIME} strokeWidth="2.5" />
      <line x1="170" y1="140" x2="430" y2="218" stroke={SKY} strokeWidth="1.8" strokeDasharray="6 4" />
      <line x1="430" y1="62" x2="430" y2="140" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" />
      <line x1="430" y1="218" x2="430" y2="140" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="430" cy="62" r="5" fill={LIME} />
      <circle cx="430" cy="218" r="5" fill={SKY} />
      <path d="M 220 140 A 50 50 0 0 0 214 120" fill="none" stroke={MUTED} strokeWidth="1.5" />
      <text x="410" y="48" fontSize="16" fontWeight="700" fill={INK}>z = a + ib</text>
      <text x="410" y="242" fontSize="16" fontWeight="700" fill={SKY}>z̄ = a − ib</text>
      <text x="232" y="126" fontSize="13" fill={MUTED}>θ</text>
      <text x="282" y="92" fontSize="13" fill={MUTED}>|z|</text>
      <text x="552" y="160" fontSize="12" fill={MUTED}>Re</text>
      <text x="184" y="34" fontSize="12" fill={MUTED}>Im</text>
    </Frame>
  );
}

function EpsilonBand() {
  return (
    <Frame
      label="Suite convergente entrant dans une bande epsilon autour de sa limite"
      caption="À partir d’un certain rang N, tous les termes restent dans la bande ]ℓ − ε, ℓ + ε[. C’est exactement la définition de la convergence."
    >
      <line x1="60" y1="220" x2="590" y2="220" stroke={LINE} strokeWidth="1.5" />
      <line x1="60" y1="30" x2="60" y2="230" stroke={LINE} strokeWidth="1.5" />
      <rect x="60" y="104" width="530" height="52" fill={LIME_SOFT} opacity="0.8" />
      <line x1="60" y1="130" x2="590" y2="130" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" />
      <line x1="60" y1="104" x2="590" y2="104" stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
      <line x1="60" y1="156" x2="590" y2="156" stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
      <path d="M 60 42 C 150 58, 210 100, 280 118 S 400 130, 590 130" fill="none" stroke={LIME} strokeWidth="3" />
      <line x1="280" y1="96" x2="280" y2="220" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="276" y="238" fontSize="12" fill={MUTED}>N</text>
      <text x="596" y="134" fontSize="13" fill={INK}>ℓ</text>
      <text x="596" y="104" fontSize="12" fill={MUTED}>ℓ + ε</text>
      <text x="596" y="164" fontSize="12" fill={MUTED}>ℓ − ε</text>
      {[90, 120, 150, 180, 210, 240].map((x) => (
        <circle key={x} cx={x} cy={x < 180 ? 62 + (x - 90) * 0.55 : 112 + (x - 180) * 0.18} r="3.5" fill={INK} />
      ))}
      {[290, 330, 370, 420, 480, 540].map((x) => (
        <circle key={x} cx={x} cy={128 + Math.sin(x) * 2} r="3.5" fill={INK} />
      ))}
    </Frame>
  );
}

function Convexity() {
  const curve = Array.from({ length: 45 }, (_, index) => {
    const x = 110 + index * 10;
    const y = 190 - 0.0009 * (x - 320) ** 2;
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");

  return (
    <Frame
      label="Courbe convexe, corde au-dessus du graphe et tangente en dessous"
      caption="Convexité : la corde reste au-dessus du graphe et la tangente en dessous. Les deux lectures sont équivalentes pour une fonction deux fois dérivable."
    >
      <line x1="60" y1="220" x2="590" y2="220" stroke={LINE} strokeWidth="1.5" />
      <line x1="90" y1="25" x2="90" y2="230" stroke={LINE} strokeWidth="1.5" />
      <path d={curve} fill="none" stroke={INK} strokeWidth="3" />
      <line x1="170" y1="170" x2="470" y2="170" stroke={LIME} strokeWidth="2.5" />
      <line x1="180" y1="175" x2="430" y2="215" stroke={SKY} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="170" cy="170" r="4.5" fill={LIME} />
      <circle cx="470" cy="170" r="4.5" fill={LIME} />
      <text x="150" y="157" fontSize="14" fill={LIME}>f(x)</text>
      <text x="478" y="157" fontSize="14" fill={LIME}>f(y)</text>
      <text x="438" y="236" fontSize="13" fill={SKY}>tangente</text>
      <text x="300" y="162" fontSize="13" fill={MUTED}>corde</text>
    </Frame>
  );
}

function LinearSystem() {
  return (
    <Frame
      label="Deux droites d’un système linéaire qui se coupent en une solution unique"
      caption="Un système de deux équations à deux inconnues se lit comme l’intersection de deux droites. Pas d’intersection : système incompatible ; une droite confondue : infinité de solutions."
    >
      <line x1="60" y1="220" x2="590" y2="220" stroke={LINE} strokeWidth="1.5" />
      <line x1="90" y1="25" x2="90" y2="230" stroke={LINE} strokeWidth="1.5" />
      <line x1="90" y1="60" x2="540" y2="240" stroke={LIME} strokeWidth="2.5" />
      <line x1="80" y1="230" x2="550" y2="62" stroke={SKY} strokeWidth="2.5" />
      <circle cx="310" cy="148" r="6" fill={INK} />
      <text x="324" y="140" fontSize="14" fontWeight="700" fill={INK}>solution unique</text>
      <text x="548" y="250" fontSize="13" fill={LIME}>D₁</text>
      <text x="556" y="52" fontSize="13" fill={SKY}>D₂</text>
    </Frame>
  );
}

function VectorPlane() {
  return (
    <Frame
      label="Plan vectoriel engendré par deux vecteurs et droite vectorielle"
      caption="Un plan vectoriel est l’ensemble des combinaisons linéaires de deux vecteurs non colinéaires. Une droite vectorielle est engendrée par un seul vecteur non nul."
    >
      <polygon points="130,190 400,110 550,170 280,250" fill={SKY_SOFT} stroke={SKY} strokeWidth="2" opacity="0.85" />
      <line x1="320" y1="160" x2="510" y2="110" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-plane)" />
      <line x1="320" y1="160" x2="380" y2="245" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-plane)" />
      <line x1="320" y1="160" x2="180" y2="206" stroke={LIME} strokeWidth="3" markerEnd="url(#arrow-plane)" />
      <ArrowDefs id="arrow-plane" />
      <text x="516" y="104" fontSize="15" fontWeight="700" fill={INK}>u</text>
      <text x="388" y="258" fontSize="15" fontWeight="700" fill={INK}>v</text>
      <text x="160" y="200" fontSize="15" fontWeight="700" fill={LIME}>w</text>
      <text x="410" y="200" fontSize="13" fill={SKY}>Vect(u, v)</text>
      <text x="140" y="230" fontSize="12" fill={MUTED}>droite Vect(w)</text>
    </Frame>
  );
}

function ChangeBasis() {
  return (
    <Frame
      label="Deux bases d’un même plan et un vecteur dont les coordonnées changent"
      caption="Changer de base ne change pas le vecteur, seulement ses coordonnées. La matrice de passage encode le dictionnaire entre les deux bases."
    >
      <line x1="80" y1="200" x2="570" y2="200" stroke={LINE} strokeWidth="1.5" />
      <line x1="300" y1="35" x2="300" y2="225" stroke={LINE} strokeWidth="1.5" />
      <line x1="300" y1="200" x2="470" y2="200" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-basis)" />
      <line x1="300" y1="200" x2="300" y2="70" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-basis)" />
      <line x1="300" y1="200" x2="440" y2="130" stroke={SKY} strokeWidth="2.2" strokeDasharray="6 4" markerEnd="url(#arrow-basis)" />
      <line x1="300" y1="200" x2="235" y2="95" stroke={SKY} strokeWidth="2.2" strokeDasharray="6 4" markerEnd="url(#arrow-basis)" />
      <circle cx="420" cy="105" r="5" fill={LIME} />
      <ArrowDefs id="arrow-basis" />
      <text x="478" y="204" fontSize="14" fontWeight="700" fill={INK}>e₁</text>
      <text x="306" y="62" fontSize="14" fontWeight="700" fill={INK}>e₂</text>
      <text x="448" y="124" fontSize="14" fontWeight="700" fill={SKY}>f₁</text>
      <text x="214" y="90" fontSize="14" fontWeight="700" fill={SKY}>f₂</text>
      <text x="432" y="96" fontSize="14" fontWeight="700" fill={LIME}>x</text>
    </Frame>
  );
}

function Determinant() {
  return (
    <Frame
      label="Parallélogramme engendré par deux vecteurs dont l’aire est le déterminant"
      caption="Le déterminant de deux vecteurs est l’aire orientée du parallélogramme qu’ils engendrent. Un déterminant nul signifie que les vecteurs sont colinéaires."
    >
      <line x1="100" y1="220" x2="590" y2="220" stroke={LINE} strokeWidth="1.5" />
      <polygon points="180,180 430,200 520,40 270,20" fill={LIME_SOFT} stroke={LIME} strokeWidth="2.5" />
      <line x1="180" y1="180" x2="430" y2="200" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-det)" />
      <line x1="180" y1="180" x2="270" y2="20" stroke={INK} strokeWidth="2.5" markerEnd="url(#arrow-det)" />
      <line x1="430" y1="200" x2="520" y2="40" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="270" y1="20" x2="520" y2="40" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
      <ArrowDefs id="arrow-det" />
      <text x="440" y="218" fontSize="15" fontWeight="700" fill={INK}>u</text>
      <text x="250" y="18" fontSize="15" fontWeight="700" fill={INK}>v</text>
      <text x="360" y="140" fontSize="14" fill={LIME}>aire = |det(u, v)|</text>
    </Frame>
  );
}

function ProbabilityTree() {
  return (
    <Frame
      label="Arbre de probabilités à deux niveaux"
      caption="Un arbre pondéré traduit la formule des probabilités totales. Chaque chemin a pour probabilité le produit des poids ; on additionne les chemins favorables."
    >
      <line x1="100" y1="130" x2="270" y2="70" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="130" x2="270" y2="190" stroke={INK} strokeWidth="2" />
      <line x1="270" y1="70" x2="450" y2="38" stroke={SKY} strokeWidth="2" />
      <line x1="270" y1="70" x2="450" y2="102" stroke={SKY} strokeWidth="2" />
      <line x1="270" y1="190" x2="450" y2="158" stroke={LIME} strokeWidth="2" />
      <line x1="270" y1="190" x2="450" y2="222" stroke={LIME} strokeWidth="2" />
      <circle cx="100" cy="130" r="6" fill={INK} />
      <circle cx="270" cy="70" r="5" fill={INK} />
      <circle cx="270" cy="190" r="5" fill={INK} />
      <circle cx="450" cy="38" r="4.5" fill={SKY} />
      <circle cx="450" cy="102" r="4.5" fill={SKY} />
      <circle cx="450" cy="158" r="4.5" fill={LIME} />
      <circle cx="450" cy="222" r="4.5" fill={LIME} />
      <text x="176" y="86" fontSize="13" fill={MUTED}>p</text>
      <text x="176" y="180" fontSize="13" fill={MUTED}>1 − p</text>
      <text x="350" y="40" fontSize="13" fill={SKY}>q</text>
      <text x="350" y="98" fontSize="13" fill={SKY}>1 − q</text>
      <text x="350" y="160" fontSize="13" fill={LIME}>r</text>
      <text x="350" y="222" fontSize="13" fill={LIME}>1 − r</text>
      <text x="470" y="42" fontSize="12" fill={MUTED}>A ∩ B</text>
      <text x="470" y="106" fontSize="12" fill={MUTED}>A ∩ B̄</text>
      <text x="470" y="162" fontSize="12" fill={MUTED}>Ā ∩ B</text>
      <text x="470" y="226" fontSize="12" fill={MUTED}>Ā ∩ B̄</text>
    </Frame>
  );
}

function Projection() {
  return (
    <Frame
      label="Projection orthogonale d’un vecteur sur une droite"
      caption="Le projeté orthogonal de x sur F est le point de F le plus proche de x. Le vecteur résiduel est orthogonal à F."
    >
      <line x1="90" y1="180" x2="570" y2="180" stroke={INK} strokeWidth="2.5" />
      <line x1="160" y1="180" x2="440" y2="70" stroke={LIME} strokeWidth="2.8" markerEnd="url(#arrow-proj)" />
      <line x1="160" y1="180" x2="440" y2="180" stroke={SKY} strokeWidth="2.4" markerEnd="url(#arrow-proj)" />
      <line x1="440" y1="180" x2="440" y2="70" stroke={MUTED} strokeWidth="1.8" strokeDasharray="5 4" />
      <rect x="428" y="168" width="12" height="12" fill="none" stroke={MUTED} strokeWidth="1.2" />
      <ArrowDefs id="arrow-proj" />
      <text x="446" y="62" fontSize="15" fontWeight="700" fill={INK}>x</text>
      <text x="446" y="204" fontSize="15" fontWeight="700" fill={SKY}>
        p<tspan baselineShift="sub" fontSize="11">F</tspan>(x)
      </text>
      <text x="370" y="203" fontSize="13" fill={LIME}>F</text>
      <text x="450" y="128" fontSize="12" fill={MUTED}>
        x − p<tspan baselineShift="sub" fontSize="9">F</tspan>(x)
      </text>
    </Frame>
  );
}

function LevelCurves() {
  return (
    <Frame
      label="Lignes de niveau d’une fonction de deux variables et gradient perpendiculaire"
      caption="Les lignes de niveau f(x, y) = c sont perpendiculaires au gradient. Le gradient indique la direction de plus forte augmentation locale."
    >
      <rect x="40" y="20" width="560" height="220" rx="14" fill="#ffffff" stroke={LINE} strokeWidth="1.5" />
      {[
        { rx: 60, ry: 28 },
        { rx: 105, ry: 50 },
        { rx: 155, ry: 76 },
        { rx: 210, ry: 105 },
      ].map((ellipse) => (
        <ellipse
          key={ellipse.rx}
          cx="300"
          cy="130"
          rx={ellipse.rx}
          ry={ellipse.ry}
          fill="none"
          stroke={SKY}
          strokeWidth="1.8"
          opacity="0.85"
        />
      ))}
      <line x1="510" y1="130" x2="588" y2="130" stroke={LIME} strokeWidth="3" markerEnd="url(#arrow-level)" />
      <circle cx="510" cy="130" r="4.5" fill={INK} />
      <ArrowDefs id="arrow-level" />
      <text x="528" y="114" fontSize="15" fontWeight="700" fill={LIME}>∇f</text>
      <text x="276" y="152" fontSize="12" fill={MUTED}>f = c₁</text>
      <text x="350" y="162" fontSize="12" fill={SKY}>f = c₂</text>
      <text x="392" y="196" fontSize="12" fill={SKY}>f = c₃</text>
    </Frame>
  );
}

const FIGURES: Record<MathsFigureId, () => ReactNode> = {
  venn: Venn,
  "unit-circle": UnitCircle,
  "complex-plane": ComplexPlane,
  "epsilon-band": EpsilonBand,
  convexity: Convexity,
  "linear-system": LinearSystem,
  "vector-plane": VectorPlane,
  "change-basis": ChangeBasis,
  determinant: Determinant,
  "probability-tree": ProbabilityTree,
  projection: Projection,
  "level-curves": LevelCurves,
};

export function MathsFigure({ kind }: { kind: MathsFigureId }) {
  const Figure = FIGURES[kind];
  return Figure ? <Figure /> : null;
}
