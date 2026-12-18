# Anneka · Jumping in Adelsdorf und online

Statische Website mit Astro 5, Tailwind CSS 4, MDX, Lucide, Sharp und Sitemap. Fotos und Schriften werden lokal ausgeliefert.

## Lokal starten

Mit Node.js 22 oder 24 und npm im Projektordner ausführen.

```sh
npm ci
npm run dev
```

Der Server zeigt die lokale Adresse im Terminal an. `npm run build` erzeugt die drei Hauptseiten und alle Beitragsseiten in `dist/`. Mit `npm run preview` lässt sich dieser Stand lokal prüfen.

## Inhalte ändern

- Die Vorstellung und Philosophie stehen in `src/pages/index.astro`.
- Kursort, Kursliste und E-Mail stehen in `src/data.ts`. Für einen weiteren Kurs im Center Stage den Eintrag in `courses` kopieren, eine eindeutige `id` für den Link vergeben und die übrigen Felder anpassen. Die Reihenfolge der Liste bestimmt die Anzeige. Kursdetails, Fragen, E-Mail-Betreff und strukturierte Daten entstehen aus dem jeweiligen Eintrag. Ab dem zweiten Kurs wechselt die Navigation automatisch zu „Kurse“. Die Anfahrt bleibt über `/kurse/#center-stage` erreichbar.
- Für einen neuen Beitrag eine Markdown-Datei in `src/content/aktuelles/` kopieren. Der Dateiname bestimmt die URL, z. B. `gutscheine.md` → `/aktuelles/gutscheine/`. Im Kopf Titel, Kategorie, Datum (`date: 2026-12-18`) und Kurzbeschreibung (`summary`) anpassen. Darunter folgt der vollständige Beitrag.
- Die Übersicht zeigt die neuesten Beiträge zuerst. Das Datum dient der Sortierung. Mit `draft: true` bleibt ein Entwurf aus Übersicht und Build heraus. Für Beiträge ohne E-Mail-Button einfach `action` und `subject` weglassen.
- Der Kontakt steht in `src/layouts/Layout.astro`. Impressum und Datenschutz in `src/components/Legal.astro` sind von jeder Seite über `#impressum` und `#datenschutz` erreichbar. Das Akzentlila ist in `src/styles/global.css` definiert.

## Veröffentlichung

Die Website ist für [anneka.strotmann.me](https://anneka.strotmann.me) konfiguriert. Bei einem Push auf `main` baut [GitHub Actions](https://github.com/timostrotmann/anneka.strotmann.me/actions/workflows/deploy.yml) die Website mit Node.js 24 und veröffentlicht den Inhalt von `dist/` auf GitHub Pages. Der Workflow lässt sich auch manuell starten.

Die benutzerdefinierte Domain wird in den Pages-Einstellungen verwaltet. Der DNS-Eintrag für `anneka` ist ein CNAME auf `timostrotmann.github.io`. Bei Änderungen an Hosting, Kontaktwegen oder Analysefunktionen auch die Rechtstexte prüfen.

## Auffindbarkeit

Astro erzeugt `/robots.txt` und `/sitemap-index.xml` beim Build. Die strukturierten Daten in `src/components/SearchData.astro` unterscheiden die Trainerin vom Veranstaltungsort und nutzen dieselben Angaben zu Jumping wie die sichtbare Kursseite.

Nach der Veröffentlichung kann die Sitemap `https://anneka.strotmann.me/sitemap-index.xml` in der Google Search Console eingereicht werden. Dort lassen sich die Startseite und `/kurse/` per URL-Prüfung kontrollieren.
