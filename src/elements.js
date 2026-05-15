const elements = [
  {
    number: 1, symbol: "H", name: "Wasserstoff", group: 1, period: 1,
    mass: "1,008", category: "Nichtmetall", phase: "gasförmig",
    electronegativity: 2.2, config: "1s¹",
    melt: "−259,16 °C", boil: "−252,87 °C", density: "0,0899 g/L",
    discovered: "1766, Henry Cavendish",
    desc: "Wasserstoff ist das häufigste Element im Universum und der Hauptbestandteil von Sternen. Es ist farb- und geruchlos und das leichteste aller Elemente."
  },
  {
    number: 2, symbol: "He", name: "Helium", group: 18, period: 1,
    mass: "4,0026", category: "Edelgas", phase: "gasförmig",
    electronegativity: null, config: "1s²",
    melt: "−272,20 °C", boil: "−268,93 °C", density: "0,1785 g/L",
    discovered: "1868, Pierre Janssen / Norman Lockyer",
    desc: "Helium ist das zweitleichteste Element und nach Wasserstoff das zweithäufigste im Universum. Es wird durch Kernfusion in Sternen erzeugt und ist chemisch inert."
  },
  {
    number: 3, symbol: "Li", name: "Lithium", group: 1, period: 2,
    mass: "6,94", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.98, config: "[He] 2s¹",
    melt: "180,54 °C", boil: "1330 °C", density: "0,534 g/cm³",
    discovered: "1817, Johan August Arfwedson",
    desc: "Lithium ist das leichteste Metall und hochreaktiv. Es wird in Batterien, Legierungen und als Stimmungsstabilisator in der Medizin verwendet."
  },
  {
    number: 4, symbol: "Be", name: "Beryllium", group: 2, period: 2,
    mass: "9,0122", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 1.57, config: "[He] 2s²",
    melt: "1287 °C", boil: "2469 °C", density: "1,85 g/cm³",
    discovered: "1798, Louis-Nicolas Vauquelin",
    desc: "Beryllium ist ein leichtes, sprödes Metall mit hohem Schmelzpunkt. Es wird in der Luft- und Raumfahrt sowie als Röntgenfenster eingesetzt, ist aber toxisch."
  },
  {
    number: 5, symbol: "B", name: "Bor", group: 13, period: 2,
    mass: "10,81", category: "Halbmetall", phase: "fest",
    electronegativity: 2.04, config: "[He] 2s² 2p¹",
    melt: "2076 °C", boil: "3927 °C", density: "2,34 g/cm³",
    discovered: "1808, Humphry Davy / Gay-Lussac & Thénard",
    desc: "Bor ist ein Halbmetall, das in Form von Borax und Borsäure vorkommt. Es wird in Glas, Keramik und als Pflanzennährstoff genutzt."
  },
  {
    number: 6, symbol: "C", name: "Kohlenstoff", group: 14, period: 2,
    mass: "12,011", category: "Nichtmetall", phase: "fest",
    electronegativity: 2.55, config: "[He] 2s² 2p²",
    melt: "3550 °C", boil: "4027 °C (sublimiert)", density: "2,267 g/cm³ (Graphit)",
    discovered: "prähistorisch",
    desc: "Kohlenstoff ist die Grundlage allen bekannten Lebens. Es kommt als Graphit, Diamant und in unzähligen organischen Verbindungen vor."
  },
  {
    number: 7, symbol: "N", name: "Stickstoff", group: 15, period: 2,
    mass: "14,007", category: "Nichtmetall", phase: "gasförmig",
    electronegativity: 3.04, config: "[He] 2s² 2p³",
    melt: "−210,00 °C", boil: "−195,79 °C", density: "1,251 g/L",
    discovered: "1772, Daniel Rutherford",
    desc: "Stickstoff macht 78 % der Erdatmosphäre aus und ist essenziell für Proteine und DNA. In flüssiger Form dient er als Kühlmittel."
  },
  {
    number: 8, symbol: "O", name: "Sauerstoff", group: 16, period: 2,
    mass: "15,999", category: "Nichtmetall", phase: "gasförmig",
    electronegativity: 3.44, config: "[He] 2s² 2p⁴",
    melt: "−218,79 °C", boil: "−182,96 °C", density: "1,429 g/L",
    discovered: "1774, Joseph Priestley / Carl Wilhelm Scheele",
    desc: "Sauerstoff ist das häufigste Element der Erdkruste und für die Atmung fast aller Lebewesen unverzichtbar. Es ist hochreaktiv und ein starkes Oxidationsmittel."
  },
  {
    number: 9, symbol: "F", name: "Fluor", group: 17, period: 2,
    mass: "18,998", category: "Halogen", phase: "gasförmig",
    electronegativity: 3.98, config: "[He] 2s² 2p⁵",
    melt: "−219,67 °C", boil: "−188,11 °C", density: "1,696 g/L",
    discovered: "1886, Henri Moissan",
    desc: "Fluor ist das reaktivste und elektronegativste Element. Es wird in Zahnpasta, Teflon und Urananreicherung eingesetzt."
  },
  {
    number: 10, symbol: "Ne", name: "Neon", group: 18, period: 2,
    mass: "20,180", category: "Edelgas", phase: "gasförmig",
    electronegativity: null, config: "[He] 2s² 2p⁶",
    melt: "−248,59 °C", boil: "−246,05 °C", density: "0,900 g/L",
    discovered: "1898, William Ramsay / Morris Travers",
    desc: "Neon ist ein Edelgas und bekannt für seine charakteristische rot-orange Leuchtfarbe in Neonröhren. Es ist chemisch äußerst träge."
  },
  {
    number: 11, symbol: "Na", name: "Natrium", group: 1, period: 3,
    mass: "22,990", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.93, config: "[Ne] 3s¹",
    melt: "97,79 °C", boil: "882,94 °C", density: "0,968 g/cm³",
    discovered: "1807, Humphry Davy",
    desc: "Natrium ist ein weiches, silbriges Alkalimetall, das heftig mit Wasser reagiert. Es ist essenziell als Elektrolyt im Körper und Bestandteil von Kochsalz."
  },
  {
    number: 12, symbol: "Mg", name: "Magnesium", group: 2, period: 3,
    mass: "24,305", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 1.31, config: "[Ne] 3s²",
    melt: "650 °C", boil: "1090 °C", density: "1,738 g/cm³",
    discovered: "1755, Joseph Black",
    desc: "Magnesium ist ein leichtes, silbrig-weißes Metall. Es brennt mit heller Flamme und ist wichtig für Chlorophyll in Pflanzen sowie als Leichtbauwerkstoff."
  },
  {
    number: 13, symbol: "Al", name: "Aluminium", group: 13, period: 3,
    mass: "26,982", category: "Metall", phase: "fest",
    electronegativity: 1.61, config: "[Ne] 3s² 3p¹",
    melt: "660,32 °C", boil: "2519 °C", density: "2,70 g/cm³",
    discovered: "1825, Hans Christian Ørsted",
    desc: "Aluminium ist das häufigste Metall der Erdkruste. Es ist leicht, korrosionsbeständig und wird in Verpackungen, Bau und Fahrzeugindustrie genutzt."
  },
  {
    number: 14, symbol: "Si", name: "Silicium", group: 14, period: 3,
    mass: "28,085", category: "Halbmetall", phase: "fest",
    electronegativity: 1.9, config: "[Ne] 3s² 3p²",
    melt: "1414 °C", boil: "2900 °C", density: "2,329 g/cm³",
    discovered: "1824, Jöns Jakob Berzelius",
    desc: "Silicium ist ein Halbmetall und der Grundbaustein der Halbleiterindustrie. Es bildet die Basis für Computerchips und Solarzellen."
  },
  {
    number: 15, symbol: "P", name: "Phosphor", group: 15, period: 3,
    mass: "30,974", category: "Nichtmetall", phase: "fest",
    electronegativity: 2.19, config: "[Ne] 3s² 3p³",
    melt: "44,15 °C (weiß)", boil: "280,5 °C", density: "1,823 g/cm³ (weiß)",
    discovered: "1669, Hennig Brand",
    desc: "Phosphor existiert in mehreren Modifikationen. Weißer Phosphor ist giftig und selbstentzündlich. Es ist essenziell für Knochen, DNA und Düngemittel."
  },
  {
    number: 16, symbol: "S", name: "Schwefel", group: 16, period: 3,
    mass: "32,06", category: "Nichtmetall", phase: "fest",
    electronegativity: 2.58, config: "[Ne] 3s² 3p⁴",
    melt: "115,21 °C", boil: "444,61 °C", density: "2,07 g/cm³",
    discovered: "prähistorisch",
    desc: "Schwefel ist ein gelber Feststoff und seit der Antike bekannt. Er wird für Schießpulver, Gummivulkanisation und Schwefelsäure verwendet."
  },
  {
    number: 17, symbol: "Cl", name: "Chlor", group: 17, period: 3,
    mass: "35,45", category: "Halogen", phase: "gasförmig",
    electronegativity: 3.16, config: "[Ne] 3s² 3p⁵",
    melt: "−101,50 °C", boil: "−34,04 °C", density: "3,214 g/L",
    discovered: "1774, Carl Wilhelm Scheele",
    desc: "Chlor ist ein grüngelbes, reaktives Gas. Es wird zur Wasserdesinfektion, in PVC und als Bleichmittel verwendet."
  },
  {
    number: 18, symbol: "Ar", name: "Argon", group: 18, period: 3,
    mass: "39,948", category: "Edelgas", phase: "gasförmig",
    electronegativity: null, config: "[Ne] 3s² 3p⁶",
    melt: "−189,34 °C", boil: "−185,85 °C", density: "1,784 g/L",
    discovered: "1894, Lord Rayleigh / William Ramsay",
    desc: "Argon ist das dritthäufigste Gas der Erdatmosphäre. Als Schutzgas wird es beim Schweißen und in Glühlampen eingesetzt."
  },
  {
    number: 19, symbol: "K", name: "Kalium", group: 1, period: 4,
    mass: "39,098", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.82, config: "[Ar] 4s¹",
    melt: "63,50 °C", boil: "759 °C", density: "0,862 g/cm³",
    discovered: "1807, Humphry Davy",
    desc: "Kalium ist ein weiches Alkalimetall und lebensnotwendig für Zellfunktionen. Es reagiert heftig mit Wasser und oxidiert schnell an der Luft."
  },
  {
    number: 20, symbol: "Ca", name: "Calcium", group: 2, period: 4,
    mass: "40,078", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 1.0, config: "[Ar] 4s²",
    melt: "842 °C", boil: "1484 °C", density: "1,55 g/cm³",
    discovered: "1808, Humphry Davy",
    desc: "Calcium ist essenziell für Knochen und Zähne. Es kommt in Kalkstein, Gips und Marmor vor und spielt eine Rolle bei der Muskelkontraktion."
  },
  {
    number: 21, symbol: "Sc", name: "Scandium", group: 3, period: 4,
    mass: "44,956", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.36, config: "[Ar] 3d¹ 4s²",
    melt: "1541 °C", boil: "2836 °C", density: "2,985 g/cm³",
    discovered: "1879, Lars Fredrik Nilson",
    desc: "Scandium ist ein seltenes Übergangsmetall. Es wird in Legierungen für Sportgeräte und in Hochleistungslampen verwendet."
  },
  {
    number: 22, symbol: "Ti", name: "Titan", group: 4, period: 4,
    mass: "47,867", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.54, config: "[Ar] 3d² 4s²",
    melt: "1668 °C", boil: "3287 °C", density: "4,506 g/cm³",
    discovered: "1791, William Gregor",
    desc: "Titan ist so fest wie Stahl, aber deutlich leichter und hoch korrosionsbeständig. Es wird in Flugzeugen, Implantaten und Schmuck verwendet."
  },
  {
    number: 23, symbol: "V", name: "Vanadium", group: 5, period: 4,
    mass: "50,942", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.63, config: "[Ar] 3d³ 4s²",
    melt: "1910 °C", boil: "3407 °C", density: "6,11 g/cm³",
    discovered: "1801, Andrés Manuel del Río",
    desc: "Vanadium wird als Stahlzusatz für Werkzeuge und im Vanadium-Redox-Akkumulator verwendet. Es kommt in bunten Verbindungen vor."
  },
  {
    number: 24, symbol: "Cr", name: "Chrom", group: 6, period: 4,
    mass: "51,996", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.66, config: "[Ar] 3d⁵ 4s¹",
    melt: "1907 °C", boil: "2671 °C", density: "7,15 g/cm³",
    discovered: "1797, Louis-Nicolas Vauquelin",
    desc: "Chrom ist ein glänzendes, hartes Metall, das für die Herstellung von rostfreiem Stahl und dekorativen Chrombeschichtungen genutzt wird."
  },
  {
    number: 25, symbol: "Mn", name: "Mangan", group: 7, period: 4,
    mass: "54,938", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.55, config: "[Ar] 3d⁵ 4s²",
    melt: "1246 °C", boil: "2061 °C", density: "7,21 g/cm³",
    discovered: "1774, Johan Gottlieb Gahn",
    desc: "Mangan ist ein wichtiger Stahlveredler und verbessert Härte und Zähigkeit. Es ist auch ein essenzielles Spurenelement für den Menschen."
  },
  {
    number: 26, symbol: "Fe", name: "Eisen", group: 8, period: 4,
    mass: "55,845", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.83, config: "[Ar] 3d⁶ 4s²",
    melt: "1538 °C", boil: "2861 °C", density: "7,874 g/cm³",
    discovered: "prähistorisch",
    desc: "Eisen ist das am häufigsten genutzte Metall und mit Nickel der Hauptbestandteil des Erdkerns. Es ist essenziell für den Sauerstofftransport im Blut."
  },
  {
    number: 27, symbol: "Co", name: "Cobalt", group: 9, period: 4,
    mass: "58,933", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.88, config: "[Ar] 3d⁷ 4s²",
    melt: "1495 °C", boil: "2927 °C", density: "8,86 g/cm³",
    discovered: "1735, Georg Brandt",
    desc: "Cobalt wird für blaue Pigmente, Hochleistungsmagnete und Lithium-Ionen-Akkus verwendet. Es ist Bestandteil von Vitamin B12."
  },
  {
    number: 28, symbol: "Ni", name: "Nickel", group: 10, period: 4,
    mass: "58,693", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.91, config: "[Ar] 3d⁸ 4s²",
    melt: "1455 °C", boil: "2913 °C", density: "8,908 g/cm³",
    discovered: "1751, Axel Fredrik Cronstedt",
    desc: "Nickel ist ein korrosionsbeständiges Metall für Münzen, Legierungen und wiederaufladbare Batterien. Es kann Allergien auslösen."
  },
  {
    number: 29, symbol: "Cu", name: "Kupfer", group: 11, period: 4,
    mass: "63,546", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.9, config: "[Ar] 3d¹⁰ 4s¹",
    melt: "1084,62 °C", boil: "2562 °C", density: "8,96 g/cm³",
    discovered: "prähistorisch",
    desc: "Kupfer war eines der ersten von Menschen genutzten Metalle. Es leitet Strom und Wärme hervorragend und wird für Elektrokabel und Rohre genutzt."
  },
  {
    number: 30, symbol: "Zn", name: "Zink", group: 12, period: 4,
    mass: "65,38", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.65, config: "[Ar] 3d¹⁰ 4s²",
    melt: "419,53 °C", boil: "907 °C", density: "7,14 g/cm³",
    discovered: "prähistorisch (1746 als Metall isoliert)",
    desc: "Zink wird für Korrosionsschutz (Verzinkung), Messing und Batterien verwendet. Es ist ein essenzielles Spurenelement für Immunsystem und Wundheilung."
  },
  {
    number: 31, symbol: "Ga", name: "Gallium", group: 13, period: 4,
    mass: "69,723", category: "Metall", phase: "fest",
    electronegativity: 1.81, config: "[Ar] 3d¹⁰ 4s² 4p¹",
    melt: "29,76 °C", boil: "2204 °C", density: "5,91 g/cm³",
    discovered: "1875, Paul Émile Lecoq de Boisbaudran",
    desc: "Gallium schmilzt in der Hand (Körpertemperatur). Es wird in Halbleitern, LEDs und als ungiftiger Quecksilber-Ersatz verwendet."
  },
  {
    number: 32, symbol: "Ge", name: "Germanium", group: 14, period: 4,
    mass: "72,630", category: "Halbmetall", phase: "fest",
    electronegativity: 2.01, config: "[Ar] 3d¹⁰ 4s² 4p²",
    melt: "938,25 °C", boil: "2833 °C", density: "5,323 g/cm³",
    discovered: "1886, Clemens Winkler",
    desc: "Germanium ist ein Halbleiter und wurde in den ersten Transistoren genutzt. Heute findet es sich in Glasfaserkabeln und Infrarot-Optik."
  },
  {
    number: 33, symbol: "As", name: "Arsen", group: 15, period: 4,
    mass: "74,922", category: "Halbmetall", phase: "fest",
    electronegativity: 2.18, config: "[Ar] 3d¹⁰ 4s² 4p³",
    melt: "817 °C (unter Druck)", boil: "614 °C (sublimiert)", density: "5,776 g/cm³",
    discovered: "ca. 1250, Albertus Magnus",
    desc: "Arsen ist historisch als Gift bekannt, wird aber auch in Halbleitern und Holzschutzmitteln eingesetzt. In Spuren ist es essenziell."
  },
  {
    number: 34, symbol: "Se", name: "Selen", group: 16, period: 4,
    mass: "78,971", category: "Nichtmetall", phase: "fest",
    electronegativity: 2.55, config: "[Ar] 3d¹⁰ 4s² 4p⁴",
    melt: "221 °C", boil: "685 °C", density: "4,809 g/cm³",
    discovered: "1817, Jöns Jakob Berzelius",
    desc: "Selen ist ein Halbleiter mit photovoltaischen Eigenschaften. Es ist ein essenzielles Spurenelement für Antioxidantien im Körper."
  },
  {
    number: 35, symbol: "Br", name: "Brom", group: 17, period: 4,
    mass: "79,904", category: "Halogen", phase: "flüssig",
    electronegativity: 2.96, config: "[Ar] 3d¹⁰ 4s² 4p⁵",
    melt: "−7,20 °C", boil: "58,80 °C", density: "3,1028 g/cm³",
    discovered: "1826, Antoine Jérôme Balard",
    desc: "Brom ist das einzige nichtmetallische Element, das bei Raumtemperatur flüssig ist. Es wird in Flammschutzmitteln und als Desinfektionsmittel verwendet."
  },
  {
    number: 36, symbol: "Kr", name: "Krypton", group: 18, period: 4,
    mass: "83,798", category: "Edelgas", phase: "gasförmig",
    electronegativity: 3.00, config: "[Ar] 3d¹⁰ 4s² 4p⁶",
    melt: "−157,36 °C", boil: "−153,22 °C", density: "3,749 g/L",
    discovered: "1898, William Ramsay / Morris Travers",
    desc: "Krypton ist ein Edelgas, das in Blitzlampen und Isolierglasfenstern verwendet wird. Es leuchtet mit einem charakteristischen weiß-blauen Licht."
  },
  {
    number: 37, symbol: "Rb", name: "Rubidium", group: 1, period: 5,
    mass: "85,468", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.82, config: "[Kr] 5s¹",
    melt: "39,31 °C", boil: "688 °C", density: "1,532 g/cm³",
    discovered: "1861, Robert Bunsen / Gustav Kirchhoff",
    desc: "Rubidium ist ein weiches Alkalimetall, das sich an der Luft spontan entzündet. Es wird in Atomuhren und der medizinischen Bildgebung genutzt."
  },
  {
    number: 38, symbol: "Sr", name: "Strontium", group: 2, period: 5,
    mass: "87,62", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 0.95, config: "[Kr] 5s²",
    melt: "777 °C", boil: "1377 °C", density: "2,64 g/cm³",
    discovered: "1790, Adair Crawford",
    desc: "Strontium brennt mit intensiv roter Flamme und wird in Feuerwerken verwendet. Radioaktives Sr-90 fällt als Kernwaffen-Fallout an."
  },
  {
    number: 39, symbol: "Y", name: "Yttrium", group: 3, period: 5,
    mass: "88,906", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.22, config: "[Kr] 4d¹ 5s²",
    melt: "1526 °C", boil: "3345 °C", density: "4,469 g/cm³",
    discovered: "1794, Johan Gadolin",
    desc: "Yttrium wird in Leuchtstoffen für LEDs und Displays, in Supraleitern und in Yttrium-stabilisiertem Zirkonoxid verwendet."
  },
  {
    number: 40, symbol: "Zr", name: "Zirconium", group: 4, period: 5,
    mass: "91,224", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.33, config: "[Kr] 4d² 5s²",
    melt: "1855 °C", boil: "4377 °C", density: "6,506 g/cm³",
    discovered: "1789, Martin Heinrich Klaproth",
    desc: "Zirconium ist hoch korrosionsbeständig und wird in Kernreaktoren und als Schmuckstein (Zirkonia) verwendet."
  },
  {
    number: 41, symbol: "Nb", name: "Niob", group: 5, period: 5,
    mass: "92,906", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.6, config: "[Kr] 4d⁴ 5s¹",
    melt: "2477 °C", boil: "4744 °C", density: "8,57 g/cm³",
    discovered: "1801, Charles Hatchett",
    desc: "Niob wird als Stahllegierung für Pipelines, in Supraleitermagneten und in der Luftfahrtindustrie verwendet."
  },
  {
    number: 42, symbol: "Mo", name: "Molybdän", group: 6, period: 5,
    mass: "95,95", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.16, config: "[Kr] 4d⁵ 5s¹",
    melt: "2623 °C", boil: "4639 °C", density: "10,22 g/cm³",
    discovered: "1778, Carl Wilhelm Scheele",
    desc: "Molybdän ist ein wichtiges Legierungselement für hochfeste Stähle. Als Spurenelement ist es Cofaktor für Enzyme und kommt in Hülsenfrüchten vor."
  },
  {
    number: 43, symbol: "Tc", name: "Technetium", group: 7, period: 5,
    mass: "[98]", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.9, config: "[Kr] 4d⁵ 5s²",
    melt: "2157 °C", boil: "4265 °C", density: "11.0 g/cm³ (geschätzt)",
    discovered: "1937, Carlo Perrier / Emilio Segrè",
    desc: "Technetium war das erste künstlich hergestellte Element. Es hat keine stabilen Isotope und wird in der Nuklearmedizin als Tracer genutzt."
  },
  {
    number: 44, symbol: "Ru", name: "Ruthenium", group: 8, period: 5,
    mass: "101,07", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.2, config: "[Kr] 4d⁷ 5s¹",
    melt: "2334 °C", boil: "4150 °C", density: "12,37 g/cm³",
    discovered: "1844, Karl Ernst Claus",
    desc: "Ruthenium ist ein hartes Platinmetall und wird als Katalysator, in der Elektronik und als Härtezusatz in Legierungen verwendet."
  },
  {
    number: 45, symbol: "Rh", name: "Rhodium", group: 9, period: 5,
    mass: "102,91", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.28, config: "[Kr] 4d⁸ 5s¹",
    melt: "1964 °C", boil: "3695 °C", density: "12,41 g/cm³",
    discovered: "1803, William Hyde Wollaston",
    desc: "Rhodium ist ein seltenes, hochreflektierendes Edelmetall aus der Platingruppe. Es wird als Katalysator und in Schmuck verwendet."
  },
  {
    number: 46, symbol: "Pd", name: "Palladium", group: 10, period: 5,
    mass: "106,42", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.2, config: "[Kr] 4d¹⁰",
    melt: "1554,9 °C", boil: "2963 °C", density: "12,02 g/cm³",
    discovered: "1803, William Hyde Wollaston",
    desc: "Palladium absorbiert das 900-fache seines Volumens an Wasserstoff. Es ist ein Schlüsselmetall für Katalysatoren und die Wasserstoffspeicherung."
  },
  {
    number: 47, symbol: "Ag", name: "Silber", group: 11, period: 5,
    mass: "107,87", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.93, config: "[Kr] 4d¹⁰ 5s¹",
    melt: "961,78 °C", boil: "2162 °C", density: "10,49 g/cm³",
    discovered: "prähistorisch",
    desc: "Silber hat die höchste elektrische Leitfähigkeit aller Metalle. Es wird für Schmuck, Münzen, Elektronik und wegen seiner antibakteriellen Wirkung genutzt."
  },
  {
    number: 48, symbol: "Cd", name: "Cadmium", group: 12, period: 5,
    mass: "112,41", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.69, config: "[Kr] 4d¹⁰ 5s²",
    melt: "321,07 °C", boil: "767 °C", density: "8,69 g/cm³",
    discovered: "1817, Friedrich Stromeyer",
    desc: "Cadmium ist giftig und krebserregend. Es wird in Akkus, Pigmenten und als Korrosionsschutz verwendet, unterliegt aber strengen Umweltauflagen."
  },
  {
    number: 49, symbol: "In", name: "Indium", group: 13, period: 5,
    mass: "114,82", category: "Metall", phase: "fest",
    electronegativity: 1.78, config: "[Kr] 4d¹⁰ 5s² 5p¹",
    melt: "156,60 °C", boil: "2072 °C", density: "7,31 g/cm³",
    discovered: "1863, Ferdinand Reich / Hieronymus Theodor Richter",
    desc: "Indium ist ein weiches Metall, das in Touchscreens als transparentes leitfähiges Oxid (ITO) verwendet wird. Es erzeugt einen charakteristischen Ton beim Biegen."
  },
  {
    number: 50, symbol: "Sn", name: "Zinn", group: 14, period: 5,
    mass: "118,71", category: "Metall", phase: "fest",
    electronegativity: 1.96, config: "[Kr] 4d¹⁰ 5s² 5p²",
    melt: "231,93 °C", boil: "2602 °C", density: "7,287 g/cm³",
    discovered: "prähistorisch",
    desc: "Zinn ist seit der Bronzezeit bekannt (Bronze = Kupfer + Zinn). Es wird für Lote, Weißblech und als Korrosionsschutz genutzt."
  },
  {
    number: 51, symbol: "Sb", name: "Antimon", group: 15, period: 5,
    mass: "121,76", category: "Halbmetall", phase: "fest",
    electronegativity: 2.05, config: "[Kr] 4d¹⁰ 5s² 5p³",
    melt: "630,63 °C", boil: "1587 °C", density: "6,691 g/cm³",
    discovered: "prähistorisch",
    desc: "Antimon wird seit der Antike in Kosmetika und Medizin genutzt. Heute ist es ein wichtiges Flammschutzmittel in Kunststoffen."
  },
  {
    number: 52, symbol: "Te", name: "Tellur", group: 16, period: 5,
    mass: "127,60", category: "Halbmetall", phase: "fest",
    electronegativity: 2.1, config: "[Kr] 4d¹⁰ 5s² 5p⁴",
    melt: "449,51 °C", boil: "988 °C", density: "6,232 g/cm³",
    discovered: "1782, Franz-Joseph Müller von Reichenstein",
    desc: "Tellur ist ein seltenes Halbmetall, das in Solarzellen und wiederbeschreibbaren optischen Speichern verwendet wird. Es erzeugt Knoblauchgeruch im Körper."
  },
  {
    number: 53, symbol: "I", name: "Iod", group: 17, period: 5,
    mass: "126,90", category: "Halogen", phase: "fest",
    electronegativity: 2.66, config: "[Kr] 4d¹⁰ 5s² 5p⁵",
    melt: "113,70 °C", boil: "184,30 °C", density: "4,93 g/cm³",
    discovered: "1811, Bernard Courtois",
    desc: "Iod ist essenziell für die Schilddrüsenhormone. Es sublimiert zu violettem Dampf und wird als Desinfektionsmittel und in der Fotografie genutzt."
  },
  {
    number: 54, symbol: "Xe", name: "Xenon", group: 18, period: 5,
    mass: "131,29", category: "Edelgas", phase: "gasförmig",
    electronegativity: 2.60, config: "[Kr] 4d¹⁰ 5s² 5p⁶",
    melt: "−111,79 °C", boil: "−108,12 °C", density: "5,894 g/L",
    discovered: "1898, William Ramsay / Morris Travers",
    desc: "Xenon ist ein schweres Edelgas, das in Blitzlampen, Scheinwerfern und als Narkosemittel verwendet wird. Es kann unter extremen Bedingungen Verbindungen bilden."
  },
  {
    number: 55, symbol: "Cs", name: "Cäsium", group: 1, period: 6,
    mass: "132,91", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.79, config: "[Xe] 6s¹",
    melt: "28,50 °C", boil: "671 °C", density: "1,873 g/cm³",
    discovered: "1860, Robert Bunsen / Gustav Kirchhoff",
    desc: "Cäsium ist das reaktivste Alkalimetall und schmilzt fast bei Raumtemperatur. Cäsium-Atomuhren definieren die Sekunde mit höchster Präzision."
  },
  {
    number: 56, symbol: "Ba", name: "Barium", group: 2, period: 6,
    mass: "137,33", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 0.89, config: "[Xe] 6s²",
    melt: "727 °C", boil: "1897 °C", density: "3,594 g/cm³",
    discovered: "1808, Humphry Davy",
    desc: "Barium brennt mit grünem Licht und wird in Feuerwerken genutzt. Bariumsulfat (Baryt) dient als Röntgenkontrastmittel in der Medizin."
  },
  {
    number: 57, symbol: "La", name: "Lanthan", group: 3, period: 6, fBlock: true,
    mass: "138,91", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.1, config: "[Xe] 5d¹ 6s²",
    melt: "920 °C", boil: "3464 °C", density: "6,145 g/cm³",
    discovered: "1839, Carl Gustav Mosander",
    desc: "Lanthan ist der Namensgeber der Lanthanoide. Es wird in Nickel-Metallhydrid-Akkus und in Nachtsichtgeräten verwendet."
  },
  {
    number: 58, symbol: "Ce", name: "Cer", group: null, period: 6, fBlock: true,
    mass: "140,12", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.12, config: "[Xe] 4f¹ 5d¹ 6s²",
    melt: "799 °C", boil: "3443 °C", density: "6,77 g/cm³",
    discovered: "1803, Martin Heinrich Klaproth / Berzelius & Hisinger",
    desc: "Cer ist das häufigste Lanthanoid. Es wird als Poliermittel, in Katalysatoren und selbstreinigenden Backöfen eingesetzt."
  },
  {
    number: 59, symbol: "Pr", name: "Praseodym", group: null, period: 6, fBlock: true,
    mass: "140,91", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.13, config: "[Xe] 4f³ 6s²",
    melt: "935 °C", boil: "3520 °C", density: "6,773 g/cm³",
    discovered: "1885, Carl Auer von Welsbach",
    desc: "Praseodym verleiht Gläsern eine charakteristische gelb-grüne Farbe. Es wird in Lasern, Magneten und als Legierungselement genutzt."
  },
  {
    number: 60, symbol: "Nd", name: "Neodym", group: null, period: 6, fBlock: true,
    mass: "144,24", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.14, config: "[Xe] 4f⁴ 6s²",
    melt: "1024 °C", boil: "3074 °C", density: "7,007 g/cm³",
    discovered: "1885, Carl Auer von Welsbach",
    desc: "Neodym ist essenziell für superstarke Permanentmagnete (NdFeB), die in Kopfhörern, Festplatten und Windkraftanlagen stecken."
  },
  {
    number: 61, symbol: "Pm", name: "Promethium", group: null, period: 6, fBlock: true,
    mass: "[145]", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.13, config: "[Xe] 4f⁵ 6s²",
    melt: "1042 °C", boil: "3000 °C", density: "7,26 g/cm³",
    discovered: "1945, Jacob A. Marinsky / Lawrence E. Glendenin / Charles D. Coryell",
    desc: "Promethium ist das einzige Lanthanoid ohne stabile Isotope. Es wird in Leuchtfarben und als Miniatur-Energiequelle verwendet."
  },
  {
    number: 62, symbol: "Sm", name: "Samarium", group: null, period: 6, fBlock: true,
    mass: "150,36", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.17, config: "[Xe] 4f⁶ 6s²",
    melt: "1072 °C", boil: "1900 °C", density: "7,52 g/cm³",
    discovered: "1879, Paul Émile Lecoq de Boisbaudran",
    desc: "Samarium wird in Samarium-Cobalt-Magneten genutzt, die auch bei hohen Temperaturen stark magnetisch bleiben. Es dient auch in der Krebstherapie."
  },
  {
    number: 63, symbol: "Eu", name: "Europium", group: null, period: 6, fBlock: true,
    mass: "151,96", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.2, config: "[Xe] 4f⁷ 6s²",
    melt: "826 °C", boil: "1529 °C", density: "5,264 g/cm³",
    discovered: "1901, Eugène-Anatole Demarçay",
    desc: "Europium leuchtet rot in Bildschirmen und Leuchtstofflampen. Es ist das reaktivste Lanthanoid und oxidiert schnell an der Luft."
  },
  {
    number: 64, symbol: "Gd", name: "Gadolinium", group: null, period: 6, fBlock: true,
    mass: "157,25", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.2, config: "[Xe] 4f⁷ 5d¹ 6s²",
    melt: "1312 °C", boil: "3273 °C", density: "7,90 g/cm³",
    discovered: "1880, Jean Charles Galissard de Marignac",
    desc: "Gadolinium hat einen enorm hohen Wirkungsquerschnitt für Neutronen und wird in MRT-Kontrastmitteln und Kernreaktor-Steuerstäben genutzt."
  },
  {
    number: 65, symbol: "Tb", name: "Terbium", group: null, period: 6, fBlock: true,
    mass: "158,93", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.2, config: "[Xe] 4f⁹ 6s²",
    melt: "1356 °C", boil: "3230 °C", density: "8,23 g/cm³",
    discovered: "1843, Carl Gustav Mosander",
    desc: "Terbium leuchtet grün und wird in Leuchtstoffen für Energiesparlampen und Displays eingesetzt. Es kann sich bei Magnetisierung stark ausdehnen."
  },
  {
    number: 66, symbol: "Dy", name: "Dysprosium", group: null, period: 6, fBlock: true,
    mass: "162,50", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.22, config: "[Xe] 4f¹⁰ 6s²",
    melt: "1407 °C", boil: "2562 °C", density: "8,55 g/cm³",
    discovered: "1886, Paul Émile Lecoq de Boisbaudran",
    desc: "Dysprosium erhöht die Hitzebeständigkeit von Neodym-Magneten. Es ist unverzichtbar für Windkraftanlagen und Elektroautos."
  },
  {
    number: 67, symbol: "Ho", name: "Holmium", group: null, period: 6, fBlock: true,
    mass: "164,93", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.23, config: "[Xe] 4f¹¹ 6s²",
    melt: "1461 °C", boil: "2720 °C", density: "8,79 g/cm³",
    discovered: "1878, Jacques-Louis Soret / Marc Delafontaine",
    desc: "Holmium hat das höchste magnetische Moment aller Elemente und wird in starken Magnetpolschuhen und medizinischen Lasern verwendet."
  },
  {
    number: 68, symbol: "Er", name: "Erbium", group: null, period: 6, fBlock: true,
    mass: "167,26", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.24, config: "[Xe] 4f¹² 6s²",
    melt: "1529 °C", boil: "2868 °C", density: "9,066 g/cm³",
    discovered: "1843, Carl Gustav Mosander",
    desc: "Erbium wird in Glasfaserverstärkern für die Telekommunikation und in medizinischen und dentalen Lasern genutzt. Es verleiht Gläsern eine rosa Farbe."
  },
  {
    number: 69, symbol: "Tm", name: "Thulium", group: null, period: 6, fBlock: true,
    mass: "168,93", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.25, config: "[Xe] 4f¹³ 6s²",
    melt: "1545 °C", boil: "1950 °C", density: "9,321 g/cm³",
    discovered: "1879, Per Teodor Cleve",
    desc: "Thulium ist das seltenste stabile Lanthanoid. Es wird in tragbaren Röntgengeräten und Dotierungsmaterialien für Laser verwendet."
  },
  {
    number: 70, symbol: "Yb", name: "Ytterbium", group: null, period: 6, fBlock: true,
    mass: "173,04", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.1, config: "[Xe] 4f¹⁴ 6s²",
    melt: "824 °C", boil: "1196 °C", density: "6,965 g/cm³",
    discovered: "1878, Jean Charles Galissard de Marignac",
    desc: "Ytterbium wird in hochpräzisen Atomuhren, als Strahlungsquelle in der Radiografie und in Stressmessern für Erdbebenforschung genutzt."
  },
  {
    number: 71, symbol: "Lu", name: "Lutetium", group: 3, period: 6, fBlock: true,
    mass: "174,97", category: "Lanthanoid", phase: "fest",
    electronegativity: 1.27, config: "[Xe] 4f¹⁴ 5d¹ 6s²",
    melt: "1652 °C", boil: "3402 °C", density: "9,84 g/cm³",
    discovered: "1907, Georges Urbain / Carl Auer von Welsbach / Charles James",
    desc: "Lutetium ist das härteste und dichteste Lanthanoid. Es wird in der PET-Diagnostik und als Katalysator für die Petrochemie genutzt."
  },
  {
    number: 72, symbol: "Hf", name: "Hafnium", group: 4, period: 6,
    mass: "178,49", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.3, config: "[Xe] 4f¹⁴ 5d² 6s²",
    melt: "2233 °C", boil: "4603 °C", density: "13,31 g/cm³",
    discovered: "1923, Dirk Coster / George de Hevesy",
    desc: "Hafnium ist ein guter Neutronenabsorber und wird in Steuerstäben für Kernreaktoren verwendet. Es ist chemisch fast identisch mit Zirconium."
  },
  {
    number: 73, symbol: "Ta", name: "Tantal", group: 5, period: 6,
    mass: "180,95", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.5, config: "[Xe] 4f¹⁴ 5d³ 6s²",
    melt: "3017 °C", boil: "5458 °C", density: "16,65 g/cm³",
    discovered: "1802, Anders Gustaf Ekeberg",
    desc: "Tantal ist extrem korrosionsbeständig und biokompatibel. Es wird in Implantaten und Hochleistungs-Kondensatoren für Smartphones verwendet."
  },
  {
    number: 74, symbol: "W", name: "Wolfram", group: 6, period: 6,
    mass: "183,84", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.36, config: "[Xe] 4f¹⁴ 5d⁴ 6s²",
    melt: "3422 °C", boil: "5555 °C", density: "19,30 g/cm³",
    discovered: "1781, Carl Wilhelm Scheele (als Oxid)",
    desc: "Wolfram hat den höchsten Schmelzpunkt aller Metalle. Es wird in Glühlampen, Schweißelektroden und panzerbrechender Munition verwendet."
  },
  {
    number: 75, symbol: "Re", name: "Rhenium", group: 7, period: 6,
    mass: "186,21", category: "Übergangsmetall", phase: "fest",
    electronegativity: 1.9, config: "[Xe] 4f¹⁴ 5d⁵ 6s²",
    melt: "3186 °C", boil: "5596 °C", density: "21,02 g/cm³",
    discovered: "1925, Walter Noddack / Ida Tacke / Otto Berg",
    desc: "Rhenium hat nach Wolfram den zweithöchsten Schmelzpunkt und ist extrem selten. Es wird in Superlegierungen für Düsentriebwerke verwendet."
  },
  {
    number: 76, symbol: "Os", name: "Osmium", group: 8, period: 6,
    mass: "190,23", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.2, config: "[Xe] 4f¹⁴ 5d⁶ 6s²",
    melt: "3033 °C", boil: "5012 °C", density: "22,59 g/cm³",
    discovered: "1803, Smithson Tennant",
    desc: "Osmium ist das dichteste natürlich vorkommende Element. Es wird in Füllfederhalter-Spitzen, Mikroskopen und als Katalysator verwendet."
  },
  {
    number: 77, symbol: "Ir", name: "Iridium", group: 9, period: 6,
    mass: "192,22", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.2, config: "[Xe] 4f¹⁴ 5d⁷ 6s²",
    melt: "2446 °C", boil: "4428 °C", density: "22,56 g/cm³",
    discovered: "1803, Smithson Tennant",
    desc: "Iridium ist extrem korrosionsbeständig und eines der seltensten Elemente der Erdkruste. Die Iridium-Anomalie ist ein Indiz für den Dinosaurier-Einschlag."
  },
  {
    number: 78, symbol: "Pt", name: "Platin", group: 10, period: 6,
    mass: "195,08", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.28, config: "[Xe] 4f¹⁴ 5d⁹ 6s¹",
    melt: "1768,3 °C", boil: "3825 °C", density: "21,46 g/cm³",
    discovered: "präkolumbisch (Europa: ca. 1735, Antonio de Ulloa)",
    desc: "Platin ist ein edles, korrosionsbeständiges Metall. Es wird in Katalysatoren, Schmuck, Chemotherapie (Cisplatin) und als Investment verwendet."
  },
  {
    number: 79, symbol: "Au", name: "Gold", group: 11, period: 6,
    mass: "196,97", category: "Übergangsmetall", phase: "fest",
    electronegativity: 2.54, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s¹",
    melt: "1064,18 °C", boil: "2856 °C", density: "19,30 g/cm³",
    discovered: "prähistorisch",
    desc: "Gold ist seit Jahrtausenden ein Symbol für Reichtum. Es ist chemisch nahezu inert, leitet Strom hervorragend und wird in Elektronik und Zahnmedizin genutzt."
  },
  {
    number: 80, symbol: "Hg", name: "Quecksilber", group: 12, period: 6,
    mass: "200,59", category: "Übergangsmetall", phase: "flüssig",
    electronegativity: 2.0, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s²",
    melt: "−38,83 °C", boil: "356,73 °C", density: "13,534 g/cm³",
    discovered: "prähistorisch",
    desc: "Quecksilber ist das einzige bei Raumtemperatur flüssige Metall. Es ist giftig und wird in Thermometern, Barometern und Leuchtstofflampen genutzt."
  },
  {
    number: 81, symbol: "Tl", name: "Thallium", group: 13, period: 6,
    mass: "204,38", category: "Metall", phase: "fest",
    electronegativity: 1.62, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",
    melt: "304 °C", boil: "1473 °C", density: "11,85 g/cm³",
    discovered: "1861, William Crookes",
    desc: "Thallium ist hochgiftig und wurde früher als Rattengift eingesetzt. Heute wird es in der Elektronik und Nuklearmedizin verwendet."
  },
  {
    number: 82, symbol: "Pb", name: "Blei", group: 14, period: 6,
    mass: "207,2", category: "Metall", phase: "fest",
    electronegativity: 2.33, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",
    melt: "327,46 °C", boil: "1749 °C", density: "11,342 g/cm³",
    discovered: "prähistorisch",
    desc: "Blei ist weich, dicht und formbar, aber neurotoxisch. Es wird in Batterien, Strahlenschutz und als Lot verwendet, zunehmend aber ersetzt."
  },
  {
    number: 83, symbol: "Bi", name: "Bismut", group: 15, period: 6,
    mass: "208,98", category: "Metall", phase: "fest",
    electronegativity: 2.02, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",
    melt: "271,40 °C", boil: "1564 °C", density: "9,78 g/cm³",
    discovered: "ca. 1500 (als eigenständiges Element: 1753, Claude Geoffroy)",
    desc: "Bismut ist ungiftig und bildet schillernde Oxidschichten (Treppenkristalle). Es ersetzt Blei in Schrotmunition und wird in Kosmetika genutzt."
  },
  {
    number: 84, symbol: "Po", name: "Polonium", group: 16, period: 6,
    mass: "[209]", category: "Metall", phase: "fest",
    electronegativity: 2.0, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",
    melt: "254 °C", boil: "962 °C", density: "9,196 g/cm³",
    discovered: "1898, Marie Curie / Pierre Curie",
    desc: "Polonium ist hochradioaktiv und wurde von Marie Curie entdeckt und nach ihrer Heimat Polen benannt. Es dient als Wärmequelle in Raumsonden."
  },
  {
    number: 85, symbol: "At", name: "Astat", group: 17, period: 6,
    mass: "[210]", category: "Halogen", phase: "fest",
    electronegativity: 2.2, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",
    melt: "302 °C", boil: "337 °C", density: "ca. 7 g/cm³ (geschätzt)",
    discovered: "1940, Dale R. Corson / K. R. MacKenzie / Emilio Segrè",
    desc: "Astat ist das seltenste natürlich vorkommende Element (weniger als 1 g in der Erdkruste). Es ist radioaktiv und zerfällt schnell."
  },
  {
    number: 86, symbol: "Rn", name: "Radon", group: 18, period: 6,
    mass: "[222]", category: "Edelgas", phase: "gasförmig",
    electronegativity: 2.2, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",
    melt: "−71 °C", boil: "−61,70 °C", density: "9,73 g/L",
    discovered: "1899, Ernest Rutherford / Robert B. Owens",
    desc: "Radon ist ein radioaktives Edelgas und die zweithäufigste Ursache für Lungenkrebs nach dem Rauchen. Es entsteht beim Zerfall von Uran im Boden."
  },
  {
    number: 87, symbol: "Fr", name: "Francium", group: 1, period: 7,
    mass: "[223]", category: "Alkalimetall", phase: "fest",
    electronegativity: 0.7, config: "[Rn] 7s¹",
    melt: "27 °C", boil: "677 °C", density: "ca. 2,48 g/cm³ (geschätzt)",
    discovered: "1939, Marguerite Perey",
    desc: "Francium ist extrem selten und radioaktiv (nur ca. 20–30 g in der Erdkruste). Es ist das am wenigsten elektronegative Element."
  },
  {
    number: 88, symbol: "Ra", name: "Radium", group: 2, period: 7,
    mass: "[226]", category: "Erdalkalimetall", phase: "fest",
    electronegativity: 0.9, config: "[Rn] 7s²",
    melt: "700 °C", boil: "1737 °C", density: "5,50 g/cm³",
    discovered: "1898, Marie Curie / Pierre Curie",
    desc: "Radium leuchtet im Dunkeln und wurde früher in Leuchtfarben für Uhren genutzt. Wegen seiner Radioaktivität ist es heute streng reguliert."
  },
  {
    number: 89, symbol: "Ac", name: "Actinium", group: 3, period: 7, fBlock: true,
    mass: "[227]", category: "Actinoid", phase: "fest",
    electronegativity: 1.1, config: "[Rn] 6d¹ 7s²",
    melt: "1050 °C", boil: "3200 °C", density: "10,07 g/cm³",
    discovered: "1899, André-Louis Debierne",
    desc: "Actinium ist der Namensgeber der Actinoide und hochradioaktiv. Es leuchtet im Dunkeln blau und wird als Neutronenquelle genutzt."
  },
  {
    number: 90, symbol: "Th", name: "Thorium", group: null, period: 7, fBlock: true,
    mass: "232,04", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 6d² 7s²",
    melt: "1750 °C", boil: "4788 °C", density: "11,72 g/cm³",
    discovered: "1828, Jöns Jakob Berzelius",
    desc: "Thorium kommt häufiger vor als Uran und gilt als vielversprechender Kernbrennstoff für Flüssigsalzreaktoren. Es ist schwach radioaktiv."
  },
  {
    number: 91, symbol: "Pa", name: "Protactinium", group: null, period: 7, fBlock: true,
    mass: "231,04", category: "Actinoid", phase: "fest",
    electronegativity: 1.5, config: "[Rn] 5f² 6d¹ 7s²",
    melt: "1568 °C", boil: "4027 °C", density: "15,37 g/cm³",
    discovered: "1913, Kasimir Fajans / Oswald Helmuth Göhring",
    desc: "Protactinium ist eines der seltensten und teuersten natürlich vorkommenden Elemente. Es wird hauptsächlich für wissenschaftliche Forschung genutzt."
  },
  {
    number: 92, symbol: "U", name: "Uran", group: null, period: 7, fBlock: true,
    mass: "238,03", category: "Actinoid", phase: "fest",
    electronegativity: 1.38, config: "[Rn] 5f³ 6d¹ 7s²",
    melt: "1132,2 °C", boil: "4131 °C", density: "19,05 g/cm³",
    discovered: "1789, Martin Heinrich Klaproth",
    desc: "Uran ist das letzte natürlich vorkommende Element und der wichtigste Kernbrennstoff. Es ist dicht, radioaktiv und spaltbar."
  },
  {
    number: 93, symbol: "Np", name: "Neptunium", group: null, period: 7, fBlock: true,
    mass: "[237]", category: "Actinoid", phase: "fest",
    electronegativity: 1.36, config: "[Rn] 5f⁴ 6d¹ 7s²",
    melt: "639 °C", boil: "3900 °C", density: "20,45 g/cm³",
    discovered: "1940, Edwin McMillan / Philip H. Abelson",
    desc: "Neptunium ist das erste Transuranelement und entsteht als Nebenprodukt in Kernreaktoren. Es wird für radioisotopische Batterien erforscht."
  },
  {
    number: 94, symbol: "Pu", name: "Plutonium", group: null, period: 7, fBlock: true,
    mass: "[244]", category: "Actinoid", phase: "fest",
    electronegativity: 1.28, config: "[Rn] 5f⁶ 7s²",
    melt: "639,4 °C", boil: "3228 °C", density: "19,84 g/cm³",
    discovered: "1940, Glenn T. Seaborg / Edwin McMillan / Joseph W. Kennedy / Arthur Wahl",
    desc: "Plutonium ist ein spaltbares Element und wird in Kernwaffen sowie als Brennstoff für schnelle Brüter verwendet. Es ist hochgiftig und radioaktiv."
  },
  {
    number: 95, symbol: "Am", name: "Americium", group: null, period: 7, fBlock: true,
    mass: "[243]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f⁷ 7s²",
    melt: "1176 °C", boil: "2011 °C", density: "13,67 g/cm³",
    discovered: "1944, Glenn T. Seaborg / Ralph A. James / Leon O. Morgan / Albert Ghiorso",
    desc: "Americium wird in Rauchmeldern als Ionisationsquelle genutzt. Es ist ein Transuranelement und in kleinsten Mengen in jedem Haushalt präsent."
  },
  {
    number: 96, symbol: "Cm", name: "Curium", group: null, period: 7, fBlock: true,
    mass: "[247]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f⁷ 6d¹ 7s²",
    melt: "1340 °C", boil: "3110 °C", density: "13,51 g/cm³",
    discovered: "1944, Glenn T. Seaborg / Ralph A. James / Albert Ghiorso",
    desc: "Curium leuchtet im Dunkeln purpurrot. Es wird in radioisotopischen Thermogeneratoren für die Raumfahrt und als Alpha-Teilchen-Quelle genutzt."
  },
  {
    number: 97, symbol: "Bk", name: "Berkelium", group: null, period: 7, fBlock: true,
    mass: "[247]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f⁹ 7s²",
    melt: "986 °C", boil: "2627 °C", density: "14,78 g/cm³",
    discovered: "1949, Glenn T. Seaborg / Stanley G. Thompson / Albert Ghiorso",
    desc: "Berkelium wird in winzigen Mengen hergestellt und für die Synthese noch schwererer Elemente verwendet. Es ist ein silbriges, radioaktives Metall."
  },
  {
    number: 98, symbol: "Cf", name: "Californium", group: null, period: 7, fBlock: true,
    mass: "[251]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹⁰ 7s²",
    melt: "900 °C", boil: "1470 °C", density: "15,1 g/cm³",
    discovered: "1950, Glenn T. Seaborg / Stanley G. Thompson / Albert Ghiorso / Kenneth Street Jr.",
    desc: "Californium ist eine intensive Neutronenquelle und wird zum Starten von Kernreaktoren und in der Krebstherapie (Brachytherapie) genutzt."
  },
  {
    number: 99, symbol: "Es", name: "Einsteinium", group: null, period: 7, fBlock: true,
    mass: "[252]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹¹ 7s²",
    melt: "860 °C", boil: "996 °C", density: "8,84 g/cm³",
    discovered: "1952, Albert Ghiorso et al. (im Fallout der ersten Wasserstoffbombe)",
    desc: "Einsteinium wurde im Fallout der ersten Wasserstoffbombe entdeckt und nach Albert Einstein benannt. Es dient der Synthese noch schwererer Elemente."
  },
  {
    number: 100, symbol: "Fm", name: "Fermium", group: null, period: 7, fBlock: true,
    mass: "[257]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹² 7s²",
    melt: "1527 °C", boil: "unbekannt", density: "ca. 9,7 g/cm³ (geschätzt)",
    discovered: "1952, Albert Ghiorso et al.",
    desc: "Fermium wurde ebenfalls im H-Bomben-Fallout entdeckt und nach Enrico Fermi benannt. Es existiert nur in mikroskopischen Mengen."
  },
  {
    number: 101, symbol: "Md", name: "Mendelevium", group: null, period: 7, fBlock: true,
    mass: "[258]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹³ 7s²",
    melt: "827 °C", boil: "unbekannt", density: "ca. 10,3 g/cm³ (geschätzt)",
    discovered: "1955, Glenn T. Seaborg / Albert Ghiorso / Bernard G. Harvey / Gregory R. Choppin / Stanley G. Thompson",
    desc: "Mendelevium wurde nach Dmitri Mendelejew, dem Vater des Periodensystems, benannt. Es war das erste Atom-für-Atom synthetisierte Element."
  },
  {
    number: 102, symbol: "No", name: "Nobelium", group: null, period: 7, fBlock: true,
    mass: "[259]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹⁴ 7s²",
    melt: "827 °C", boil: "unbekannt", density: "ca. 9,9 g/cm³ (geschätzt)",
    discovered: "1966, G. N. Flerov et al.",
    desc: "Nobelium ist nach Alfred Nobel benannt. Es ist ein synthetisches Element, das nur in Teilchenbeschleunigern hergestellt werden kann."
  },
  {
    number: 103, symbol: "Lr", name: "Lawrencium", group: 3, period: 7, fBlock: true,
    mass: "[266]", category: "Actinoid", phase: "fest",
    electronegativity: 1.3, config: "[Rn] 5f¹⁴ 7s² 7p¹",
    melt: "1627 °C", boil: "unbekannt", density: "ca. 14,4 g/cm³ (geschätzt)",
    discovered: "1961, Albert Ghiorso / Torbjørn Sikkeland / Almon E. Larsh / Robert M. Latimer",
    desc: "Lawrencium ist das letzte Actinoid und nach Ernest Lawrence (Erfinder des Zyklotrons) benannt. Es ist das schwerste Element der Actinoide."
  },
  {
    number: 104, symbol: "Rf", name: "Rutherfordium", group: 4, period: 7,
    mass: "[267]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d² 7s²",
    melt: "ca. 2100 °C", boil: "ca. 5500 °C", density: "ca. 23,2 g/cm³ (geschätzt)",
    discovered: "1969, Albert Ghiorso et al. / G. N. Flerov et al.",
    desc: "Rutherfordium ist nach Ernest Rutherford benannt und ein synthetisches superschweres Element. Nur wenige Atome wurden je erzeugt."
  },
  {
    number: 105, symbol: "Db", name: "Dubnium", group: 5, period: 7,
    mass: "[268]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d³ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 29,3 g/cm³ (geschätzt)",
    discovered: "1970, Albert Ghiorso et al. / G. N. Flerov et al.",
    desc: "Dubnium ist nach Dubna (Russland) benannt, wo viele superschwere Elemente erforscht wurden. Es ist radioaktiv und extrem kurzlebig."
  },
  {
    number: 106, symbol: "Sg", name: "Seaborgium", group: 6, period: 7,
    mass: "[269]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁴ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 35 g/cm³ (geschätzt)",
    discovered: "1974, Albert Ghiorso et al.",
    desc: "Seaborgium ehrt Glenn T. Seaborg, der maßgeblich an der Entdeckung vieler Transurane beteiligt war – einzigartig zu seinen Lebzeiten."
  },
  {
    number: 107, symbol: "Bh", name: "Bohrium", group: 7, period: 7,
    mass: "[270]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁵ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 37,1 g/cm³ (geschätzt)",
    discovered: "1981, Peter Armbruster / Gottfried Münzenberg et al. (GSI Darmstadt)",
    desc: "Bohrium ist nach Niels Bohr benannt. Es wurde am GSI Helmholtzzentrum in Darmstadt synthetisiert."
  },
  {
    number: 108, symbol: "Hs", name: "Hassium", group: 8, period: 7,
    mass: "[269]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁶ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 40,7 g/cm³ (geschätzt)",
    discovered: "1984, Peter Armbruster / Gottfried Münzenberg et al. (GSI Darmstadt)",
    desc: "Hassium ist nach dem lateinischen Namen Hassia für Hessen benannt. Es ist ein superschweres synthetisches Element."
  },
  {
    number: 109, symbol: "Mt", name: "Meitnerium", group: 9, period: 7,
    mass: "[278]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁷ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 37,4 g/cm³ (geschätzt)",
    discovered: "1982, Peter Armbruster / Gottfried Münzenberg et al. (GSI Darmstadt)",
    desc: "Meitnerium ehrt Lise Meitner, die Pionierin der Kernspaltung. Es ist ein extrem kurzlebiges synthetisches Element."
  },
  {
    number: 110, symbol: "Ds", name: "Darmstadtium", group: 10, period: 7,
    mass: "[281]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁸ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 34,8 g/cm³ (geschätzt)",
    discovered: "1994, Sigurd Hofmann et al. (GSI Darmstadt)",
    desc: "Darmstadtium ist nach der Stadt Darmstadt benannt. Es wurde am GSI synthetisiert und unterstreicht Deutschlands Beitrag zur Elementforschung."
  },
  {
    number: 111, symbol: "Rg", name: "Roentgenium", group: 11, period: 7,
    mass: "[282]", category: "Übergangsmetall", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d⁹ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 28,7 g/cm³ (geschätzt)",
    discovered: "1994, Sigurd Hofmann et al. (GSI Darmstadt)",
    desc: "Roentgenium ist nach Wilhelm Conrad Röntgen benannt, dem Entdecker der Röntgenstrahlen. Es ist ein synthetisches superschweres Element."
  },
  {
    number: 112, symbol: "Cn", name: "Copernicium", group: 12, period: 7,
    mass: "[285]", category: "Übergangsmetall", phase: "gasförmig (vermutet)",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 23,7 g/cm³ (geschätzt)",
    discovered: "1996, Sigurd Hofmann et al. (GSI Darmstadt)",
    desc: "Copernicium ehrt Nikolaus Kopernikus. Es könnte bei Raumtemperatur gasförmig sein – eine Seltenheit für ein Metall."
  },
  {
    number: 113, symbol: "Nh", name: "Nihonium", group: 13, period: 7,
    mass: "[286]", category: "Metall (vermutet)", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 16 g/cm³ (geschätzt)",
    discovered: "2004, RIKEN (Japan)",
    desc: "Nihonium ist das erste in Japan entdeckte Element (Nihon = Japan). Es ist radioaktiv und wurde im RIKEN-Institut synthetisiert."
  },
  {
    number: 114, symbol: "Fl", name: "Flerovium", group: 14, period: 7,
    mass: "[289]", category: "Metall (vermutet)", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 14 g/cm³ (geschätzt)",
    discovered: "1998, G. N. Flerov et al. (JINR Dubna)",
    desc: "Flerovium ist nach Georgi Fljorow, dem Gründer des JINR Dubna, benannt. Es gehört zu den superschweren Elementen der 7. Periode."
  },
  {
    number: 115, symbol: "Mc", name: "Moscovium", group: 15, period: 7,
    mass: "[290]", category: "Metall (vermutet)", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 13,5 g/cm³ (geschätzt)",
    discovered: "2003, JINR Dubna / LLNL Livermore",
    desc: "Moscovium ist nach der Region Moskau benannt. Es ist ein radioaktives Transactinid und wurde in Dubna synthetisiert."
  },
  {
    number: 116, symbol: "Lv", name: "Livermorium", group: 16, period: 7,
    mass: "[293]", category: "Metall (vermutet)", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 12,9 g/cm³ (geschätzt)",
    discovered: "2000, JINR Dubna / LLNL Livermore",
    desc: "Livermorium ehrt das Lawrence Livermore National Laboratory in Kalifornien, das an der Synthese superschwerer Elemente beteiligt ist."
  },
  {
    number: 117, symbol: "Ts", name: "Tenness", group: 17, period: 7,
    mass: "[294]", category: "Halogen (vermutet)", phase: "fest",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 7,2 g/cm³ (geschätzt)",
    discovered: "2010, JINR Dubna / ORNL / LLNL / Vanderbilt University",
    desc: "Tenness ist nach dem US-Bundesstaat Tennessee benannt. Es ist das bisher schwerste Halogen und extrem kurzlebig."
  },
  {
    number: 118, symbol: "Og", name: "Oganesson", group: 18, period: 7,
    mass: "[294]", category: "Edelgas (vermutet)", phase: "gasförmig (vermutet)",
    electronegativity: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",
    melt: "unbekannt", boil: "unbekannt", density: "ca. 5,0 g/cm³ (geschätzt)",
    discovered: "2006, JINR Dubna / LLNL Livermore",
    desc: "Oganesson ist das derzeit schwerste bekannte Element und nach Juri Oganessian benannt. Es komplettiert die 7. Periode des Periodensystems."
  },
];

export default elements;
