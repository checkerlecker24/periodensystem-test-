const categoryInfo = {
  "Alkalimetall": {
    title: "Alkalimetalle (Gruppe 1)",
    desc: "Alkalimetalle sind die Elemente der 1. Hauptgruppe (außer Wasserstoff). Sie sind silbrig glänzende, weiche Metalle mit nur einem Außenelektron. Deshalb sind sie extrem reaktionsfreudig und geben dieses Elektron leicht ab – sie bilden stets +1-Ionen. Sie reagieren heftig mit Wasser unter Wasserstoffbildung und kommen in der Natur nur in Verbindungen vor. Mit steigender Ordnungszahl nimmt die Reaktivität zu: Lithium ist am wenigsten, Cäsium am stärksten reaktiv.",
    examples: "Lithium (Akkus), Natrium (Kochsalz), Kalium (Dünger)",
  },
  "Erdalkalimetall": {
    title: "Erdalkalimetalle (Gruppe 2)",
    desc: "Erdalkalimetalle besitzen zwei Außenelektronen und sind etwas weniger reaktiv als Alkalimetalle, aber immer noch sehr reaktionsfreudig. Sie bilden +2-Ionen. Ihre Oxide wurden früher als 'Erden' bezeichnet, daher der Name. Sie sind härter und haben höhere Schmelzpunkte als Alkalimetalle. Magnesium und Calcium sind essenzielle Nährstoffe für Lebewesen.",
    examples: "Magnesium (Leichtbau, Pflanzenchlorophyll), Calcium (Knochen, Zähne)",
  },
  "Übergangsmetall": {
    title: "Übergangsmetalle (Gruppen 3–12)",
    desc: "Übergangsmetalle bilden das Herzstück des Periodensystems. Sie haben teilweise gefüllte d-Orbitale, was ihnen einzigartige Eigenschaften verleiht: mehrere Oxidationsstufen, farbige Verbindungen und oft magnetisches Verhalten. Sie sind gute Katalysatoren (z.B. Eisen im Haber-Bosch-Verfahren, Platin im Auto-Katalysator). Viele sind technisch unverzichtbar – von Eisen über Kupfer bis zu Titan und Gold.",
    examples: "Eisen (Stahl), Kupfer (Elektrik), Gold, Silber, Titan (Flugzeuge, Implantate)",
  },
  "Lanthanoid": {
    title: "Lanthanoide ('Seltene Erden')",
    desc: "Die 15 Lanthanoide (Lanthan bis Lutetium) gehören zu den f-Block-Elementen und füllen das 4f-Orbital auf. Sie sind chemisch sehr ähnlich und kommen in der Natur fast immer vergesellschaftet vor. Trotz des Namens sind sie nicht extrem selten, aber schwierig voneinander zu trennen. Sie sind Schlüsselelemente moderner Technik: in Smartphone-Displays, LED-Leuchtstoffen, Permanentmagneten (Neodym) und Katalysatoren.",
    examples: "Neodym (Super-Magnete), Europium (rote Bildschirmfarbe), Gadolinium (MRT-Kontrastmittel)",
  },
  "Actinoid": {
    title: "Actinoide (radioaktive f-Block-Elemente)",
    desc: "Die 15 Actinoide (Actinium bis Lawrencium) füllen das 5f-Orbital. Alle Actinoide sind radioaktiv – viele haben keine stabilen Isotope. Die leichteren Actinoide (Thorium, Uran) kommen natürlich vor; alle schwereren (Transurane ab Plutonium) werden künstlich in Kernreaktoren oder Teilchenbeschleunigern erzeugt. Sie sind die energiegeladensten Elemente und die Basis der Kernenergie.",
    examples: "Uran (Kernbrennstoff), Plutonium (Kernwaffen, Brüter-Reaktoren), Americium (Rauchmelder)",
  },
  "Metall": {
    title: "Sonstige Metalle",
    desc: "Diese Gruppe umfasst Metalle, die nicht zu den Hauptgruppenmetallen oder Übergangsmetallen im engeren Sinn gehören – vor allem die schwereren Elemente der 13.–16. Gruppe (Aluminium, Gallium, Indium, Zinn, Thallium, Blei, Bismut sowie die superschweren Transactinide). Sie sind elektrisch leitfähig, verformbar und haben oft niedrigere Schmelzpunkte als Übergangsmetalle.",
    examples: "Aluminium (Verpackung, Bau), Zinn (Bronze, Lötzinn), Blei (Akkus, Strahlenschutz)",
  },
  "Halbmetall": {
    title: "Halbmetalle (Metalloide)",
    desc: "Halbmetalle stehen an der Treppenlinie zwischen Metallen und Nichtmetallen und zeigen Eigenschaften beider Welten. Sie sind der Schlüssel zur Halbleitertechnologie: Silicium ist das Fundament der Computerindustrie, Germanium wurde in den ersten Transistoren genutzt. Ihre elektrische Leitfähigkeit liegt zwischen der von Metallen und Nichtmetallen und kann durch Dotierung gesteuert werden.",
    examples: "Bor (Glas, Keramik), Silicium (Computerchips, Solarzellen), Arsen (Halbleiter, früher Gift)",
  },
  "Nichtmetall": {
    title: "Nichtmetalle",
    desc: "Nichtmetalle sind die Bausteine des Lebens: Kohlenstoff, Wasserstoff, Sauerstoff, Stickstoff, Phosphor und Schwefel bilden die Grundlage aller organischen Moleküle. Sie sind im Allgemeinen spröde (wenn fest), leiten keinen Strom und bilden bevorzugt kovalente Bindungen. Sie haben hohe Elektronegativität und treten oft als Gase (wie O2, N2) oder molekulare Feststoffe auf.",
    examples: "Wasserstoff (Universum-Hauptbestandteil), Kohlenstoff (Leben!), Sauerstoff (Atmung), Stickstoff (Dünger)",
  },
  "Halogen": {
    title: "Halogene (Gruppe 17 – Salzbildner)",
    desc: "Halogene haben sieben Außenelektronen – nur ein Elektron fehlt zur Edelgaskonfiguration. Das macht sie zu den reaktivsten Nichtmetallen. Sie bilden mit Metallen Salze (z.B. NaCl – Kochsalz), daher der Name 'Halogen' (griech. 'Salzbildner'). Ihre Reaktivität nimmt nach unten ab: Fluor ist das reaktivste aller Elemente, Iod das mildeste Halogen.",
    examples: "Fluor (Zahnpasta, Teflon), Chlor (Desinfektion, PVC), Iod (Schilddrüse, Desinfektion)",
  },
  "Edelgas": {
    title: "Edelgase (Gruppe 18)",
    desc: "Edelgase haben eine vollständig besetzte äußerste Elektronenschale – der 'Edelgaszustand', den alle anderen Elemente durch Reaktionen anstreben. Deshalb sind sie chemisch extrem träge (inert) und gehen fast keine Verbindungen ein. Sie sind farb-, geruch- und geschmacklos und leuchten in charakteristischen Farben, wenn sie elektrisch angeregt werden (Neonröhren!).",
    examples: "Helium (Ballons, Kühlung MRT), Neon (Leuchtreklame), Argon (Schutzgas beim Schweißen), Xenon (Scheinwerfer)",
  },
};

export default categoryInfo;
