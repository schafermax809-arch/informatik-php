# PHP Lernwerkstatt · Informatik

Interaktive deutsche Lernwebsite zur Informatikklausur, aufgebaut nach der bereitgestellten Klausurthemenliste.

## Übersichtliche Lernoberfläche

Die Startseite zeigt den nächsten Lernschritt sowie drei Einstiege: Lernen, Üben und Probeklausur. Sieben Kapitel erscheinen als fortlaufender Lernpfad. Ablauf-Labor, Karteikarten, Spickzettel und Quellen liegen im gemeinsamen Werkzeugmenü.

Lerntexte verwenden eine normale, gut lesbare Textschrift; Codebeispiele behalten eine Schrift mit fester Zeichenbreite. Tabellen und Diagramme sind regulär dargestellt. Die freigegebene Startseite bleibt unverändert. Ihre kräftige blaue Farbe, große Syne-Überschriften und kleine bewegte ASCII-Skulpturen ziehen sich nun durch die Unterseiten. Die Kapitelübersicht zeigt große nummerierte Einträge und hebt den nächsten Lernschritt hervor. Kapitel bieten Abschnittssprungmarken, eine mitlaufende Inhaltsübersicht und farblich hervorgehobenen PHP-Code. Quizfragen, Karteikarten, Ablauf-Labor und Probeklausur haben jeweils eigene, aufeinander abgestimmte Ansichten.

`style.css` enthält die Grundstile, `clarity.css` die klare Lernstruktur, `editorial.css` die Startseitengestaltung und `inside.css` die Gestaltung der Unterseiten. `reading.js` steuert die Abschnittsnavigation. `sculpture.js` projiziert selbst erzeugte extrudierte Schrift und Umlaufbahnen als ASCII-Zeichen auf ein Canvas. Die Animation reagiert auf den Zeiger, kann pausiert werden und respektiert reduzierte Bewegung. Außerhalb des Sichtbereichs, bei verborgenem Browser-Tab und nach einem Seitenwechsel wird die Animationsschleife angehalten. Die Pausewahl bleibt während der Sitzung erhalten. Auf schmalen Bildschirmen entfallen die kleinen Illustrationen zugunsten der Lesefläche. Lernstand und die Verknüpfung zum Portal verwenden die bisherigen Speicherschlüssel. Die Schriften Syne und Instrument Sans liegen einschließlich ihrer OFL-Lizenzen lokal unter `fonts/`.

- Lernwebsite: https://schafermax809-arch.github.io/informatik-php/
- Alle Lernseiten im Portal „weiter.“: https://schafermax809-arch.github.io/lernzettel/
- Zusätzlich bestehende Sites-Version: https://informatik-bg13-lernwerkstatt-rp.astral-dell-5385.chatgpt.site

## Inhalte

Sieben Lernkapitel zu PHP und HTML, Client-Server-Kommunikation, Formularen, GET/POST, Variablen und Sequenzen, if/else und verschachtelten Verzweigungen, switch sowie EVA, Programmablaufplänen und Struktogrammen. Dazu kommentierte Beispiele und die lokale Unterrichtsumgebung mit Notepad++, usbWebserver und Browser.

26 Quizfragen mit Erklärungen, 22 Karteikarten, ein Ablauf-Labor mit drei Darstellungen desselben Rabattbeispiels, eine Probeklausur mit 6 Aufgaben und 40 Punkten sowie ein druckbarer Spickzettel. Die Probeklausur verwendet Musterlösungen und Selbstbewertung; offene Texte werden nicht automatisch benotet.

## Ausführen und veröffentlichen

Statisches HTML, CSS und JavaScript ohne Installation oder Build-Schritt. `index.html` lässt sich direkt im Browser öffnen. Alternativ im Repository einen lokalen HTTP-Server starten. Die Dateien müssen zusammenbleiben.

GitHub Pages veröffentlicht die Dateien aus dem Hauptverzeichnis des Branches `main`. `.nojekyll` deaktiviert Jekyll. Alle internen Dateien und PDF-Links sind relativ und funktionieren unter `/informatik-php/`.

Das Ablauf-Labor ist eine JavaScript-Simulation des festen Beispiels. Für echtes PHP wird eine eigene PHP-Umgebung benötigt.

## Integration mit weiter.

Das zentrale Repository `lernzettel` führt die Website unter der eigenen ID `informatik-php` in `sites.js`, mit sieben Kapiteln in `library.js`. Die vorhandene ältere Informatik-Seite bleibt als separates Buch erhalten.

Die Website enthält einen Rücklink zu allen Lernseiten. Beim tatsächlichen Öffnen eines Kapitels wird `weiter-resume-v1:informatik-php` mit `site`, `chapter`, `title`, `course` und `at` im Browserspeicher aktualisiert. So kann das Portal auf demselben GitHub-Pages-Ursprung genau dieses Kapitel zum Weiterlernen anbieten. Die Sites-Version hat einen anderen Ursprung und teilt diesen Speicher deshalb nicht mit GitHub Pages.

Kapitelmarkierungen, Quizverlauf, Karten und Antwortentwürfe werden unter `php-lernwerkstatt-v1` nur lokal gespeichert. Es gibt keine Konten, kein Tracking und keine geräteübergreifende Synchronisierung.

## Quellen

Die drei bereitgestellten PDFs liegen unter `material/` und sind in der Quellenansicht verlinkt. Die Klausurthemenliste gibt den Umfang vor. Grundlagen stammen aus den beiden weiteren Unterrichtsunterlagen; fehlende Fachinhalte und sämtliche Übungen sind ergänzt und im Lernmaterial gekennzeichnet. Ergänzende Quellen sind das PHP-Handbuch und die MDN-Dokumentation. Die Übungsklausur ist keine Originalklausur.

## Prüfung

`node --check app.js` prüft die JavaScript-Syntax. Die wesentlichen Lernabläufe wurden im Browser geprüft: alle Kapitel, Quiz-Feedback, Karteikarten, Selbstbewertung, Kapitelspeicherung, mobile Navigation und die Rabatt-Grenzfälle 99 und 100 Euro.
