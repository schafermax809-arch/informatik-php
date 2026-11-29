# PHP Lernwerkstatt · Informatik BG13

Interaktive Lernwebsite für die Informatikklausur, aufgebaut nach der bereitgestellten Themenliste.

- Lernwebsite: https://schafermax809-arch.github.io/informatik-php/
- Zentrales Lernportal: https://schafermax809-arch.github.io/lernzettel/
- Bestehende Sites-Version: https://informatik-bg13-lernwerkstatt-rp.astral-dell-5385.chatgpt.site

## Design und Ansicht

Blau ist die Voreinstellung. Eine ausdrücklich gespeicherte Collage-Auswahl bleibt erhalten. Der kleine Knopf „Ansicht“ unten rechts öffnet die Einstellungen. „Blau“ zeigt kräftige blaue Flächen und eine animierte ASCII-Schrift, „Collage“ weiße Flächen, große schwarze Schrift und Fundstücke. Unabhängig davon zeigt „Scrollen“ alle Inhalte untereinander; „Tabs“ zeigt die Bereiche einzeln. Kapitel- und Werkzeuglinks funktionieren in beiden Ansichten. Die Auswahl wird im Browser gespeichert.

Beide Ansichten verwenden dieselben DOM-Elemente. Beim Design- oder Ansichtswechsel bleiben Quizauswahl, Karten und Antwortentwürfe erhalten. In der Collage bewegen sich Objekte beim Scrollen; Abschnittsüberschriften blenden sich ein. Der Scroll-Abschnitt zwischen Lernstoff und Praxis zeigt eine kurz im Sichtbereich verbleibende Collage. Es gibt kein erzwungenes Scrollen. Reduzierte Bewegung wird berücksichtigt, die ASCII-Animation kann pausiert werden.

## Inhalte

Sieben Kapitel: PHP und HTML, Client–Server, Formulare mit GET/POST, Sequenzen und Variablen, if/else und verschachtelte Auswahl, switch, EVA mit PAP und Struktogrammen sowie die lokale Unterrichtsumgebung. Dazu 26 Quizfragen, 22 Karteikarten, ein Ablauf-Labor mit drei Darstellungen, eine Probeklausur mit sechs Aufgaben und 40 Punkten sowie ein Spickzettel.

Unter „Selber coden“ stehen zehn Schreibaufgaben zu Ausgabe, EVA, if, verschachtelter Auswahl, switch und Formularen sowie ein freier Editor bereit. „Als Webseite ansehen“ führt PHP wirklich im Browser aus und zeigt die erzeugte HTML-Seite. Hinweise und Musterlösungen sind aufklappbar. Entwürfe werden je Aufgabe gespeichert. Formulare können dieselbe Datei per GET oder POST erneut ausführen.

Die Probeklausur verwendet Musterlösungen und Selbstbewertung; offene Texte werden nicht automatisch benotet. Das Labor simuliert ein festes Beispiel im Browser und führt keinen beliebigen PHP-Code aus.

## Lernstand und Portal

Der bisherige Speicherschlüssel `php-lernwerkstatt-v1` bleibt erhalten. Design und Ansicht liegen getrennt unter `php-lernwerkstatt-theme-v1` und `php-lernwerkstatt-layout-v1`. Beim tatsächlich sichtbaren Kapitel wird `weiter-resume-v1:informatik-php` für das bestehende Lernportal aktualisiert. Die Kapiteladressen bleiben unverändert.

Alle Daten liegen lokal im jeweiligen Browser; es gibt keine Konten oder geräteübergreifende Synchronisierung. Die Sites-Version hat einen anderen Ursprung und teilt ihren Speicher nicht mit GitHub Pages.

## Ausführen und Quellen

Statisches HTML, CSS und JavaScript ohne Installation oder Build-Schritt. Für den PHP-Editor GitHub Pages, Sites oder einen lokalen HTTP-Server verwenden, etwa `python -m http.server 8000`. Reine HTML-Vorschauen und Lerninhalte funktionieren auch direkt über `index.html`. Die PHP-Laufzeit wird beim ersten PHP-Aufruf geladen (ca. 19 MB). Details, Lizenz und reproduzierbarer Build stehen unter [vendor/php](vendor/php/README.md). GitHub Pages veröffentlicht das Hauptverzeichnis von `main`; `.nojekyll` deaktiviert Jekyll.

Die drei bereitgestellten PDFs liegen unter `material/`. Die Klausurthemenliste gibt den Umfang vor. Grundlagen stammen aus den Unterrichtsunterlagen, fehlende Inhalte und Übungen sind ergänzt und gekennzeichnet. Die Übungsklausur ist keine Originalklausur. Die Quellenansicht verlinkt Unterrichtsunterlagen, PHP-Handbuch und MDN. Bildassets und Prompts sind in [ASSETS.md](ASSETS.md) dokumentiert.

## Validierung

JavaScript-Syntax, eindeutige IDs, interne Sprunglinks, Desktop und Handy ohne seitlichen Überstand, Design- und Ansichtswechsel, gespeicherte Auswahl, erhaltene Quizantwort beim Umschalten, Kapitelwechsel mit Zurück-Funktion, Karteikarten und Laborschritte wurden geprüft.

Der Code-Editor wurde mit echter PHP-Ausgabe, Syntaxfehler und anschließender Korrektur, POST-Formular, HTML-Ausgabe, Abbruch einer Endlosschleife, erneutem PHP-Start, gespeicherten Entwürfen sowie beiden Designs und Ansichten auf einem Handyformat geprüft.

## PAP- und Struktogramm-Builder

Unter „Werkzeuge · PAP & Struktogramm bauen“ lässt sich ein eigener Ablauf aus Eingabe, Berechnung, Ausgabe und Entscheidung aufbauen. Ja- und Nein-Zweige können bis zu vier Entscheidungen tief verschachtelt werden. Bausteine sind beschriftbar, löschbar und innerhalb ihres Zweigs verschiebbar. PAP und Struktogramm stellen denselben Ablauf dar. Rückgängig/Wiederholen, aufgabenweise gespeicherte Entwürfe, Zoom und SVG-Download sind vorhanden.

Vier Aufgaben stehen im Builder und zusätzlich im Codeeditor bereit: Wild Duck (199 Euro pro Board; ab 10 Boards 5 % Rabatt), Pizza-Palast (bis 20 Euro 5 %, unter 40 Euro 10 %, ab 40 Euro 15 % plus 5 Euro Abzug), Lernshop (Mengenrabatt und Versand) und Freizeitbad (Altersstaffel). Die ersten beiden orientieren sich an den neu bereitgestellten PDFs unter `material/`; die weiteren Aufgaben sind eigene Transfers. Musterlösungen sind ausdrücklich abrufbar. Der originale Unterrichtsauftrag mit getrennten HTML-/PHP-Dateien wird in der Browser-Vorschau als Formular in derselben Datei umgesetzt.

Ein begrenzter Ausdrucksparser berechnet Testwerte aus dem tatsächlich gebauten Ablauf. Es wird kein JavaScript evaluiert. Zahlen, Variablen, Klammern, Grundrechenarten, numerische Vergleiche und logische Verknüpfungen sind möglich; Dezimalzahlen verwenden einen Punkt. Ein Testlauf markiert die durchlaufenen Bausteine. Tests vergleichen genau eine numerische Ausgabe auf Cent gerundet; sie beweisen nicht die vollständige Korrektheit des Aufbaus. „Ablauf als PHP ausprobieren“ überträgt einen vollständigen PHP-Entwurf mit Formular in den bestehenden Editor und seine echte PHP-Vorschau.

Geprüft: 19 Preis- und Grenzfälle, Fehler bei leeren oder ungültigen Ausdrücken und fehlenden Variablen, Operatorrangfolge, logischer Kurzschluss, PHP-Transfer, XML-Struktur beider SVG-Darstellungen und des heruntergeladenen Exports. Im Browser wurden eigene Bausteine ergänzt, verschoben und bearbeitet, verschachtelte Zweige getestet, Entwürfe nach Neuladen wiederhergestellt, Rückgängig/Wiederholen, beide Diagramme, die Formularlösungen, der PHP-Transfer sowie beide Designs und Ansichten ohne Seitenüberstand im Handyformat geprüft.

## Bausteine ziehen und direkt beschriften

Der Werkzeugkasten enthält vier ziehbare Bausteine. Beim Ziehen erscheinen Einfügestellen zwischen den Anweisungen sowie in Ja- und Nein-Zweigen. Bestehende Bausteine können zwischen Positionen und Zweigen verschoben werden; Entscheidungen nehmen ihre untergeordneten Bausteine mit. Ungültige Verschiebungen in eigene Unterzweige sowie Überschreitungen der bisherigen Tiefen- und Größenlimits werden ohne Änderung des Ablaufs abgelehnt. Die Verbindungen und der Aufbau werden automatisch angepasst.

Ein Klick auf einen Baustein öffnet ein kleines Beschriftungsfenster direkt am Diagramm. Berechnungen lassen sich als vollständige Anweisung wie `preis = anzahl * 199` eingeben. Enter oder „Fertig“ übernimmt, Esc oder das Schließsymbol verwirft die noch nicht übernommenen Änderungen. Der Testwert einer Eingabe wird beim Übernehmen auch in den Testeingaben aktualisiert. Auf dem Handy und per Tastatur kann alternativ ein Baustein gewählt und anschließend eine Einfügestelle aktiviert werden. Die bisherige Listenbedienung steht eingeklappt zur Verfügung.

Geprüft wurden echtes Ziehen aus der Palette in den PAP, direktes Beschriften, Einfügen in verschachtelte Zweige, das Ziehen eines vorhandenen Bausteins vom Ja- in den Nein-Zweig im Struktogramm, das geänderte Rechenergebnis und Rückgängig. Hinzu kommen mobile Breite, beide Designs und Ansichten sowie automatisierte Prüfungen für Reihenfolge, Zweigwechsel, Zyklenschutz, Grenzen und unveränderten Export ohne Bedienflächen. Alle bisherigen 19 Preis- und Grenztests bestehen weiterhin.
