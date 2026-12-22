# addata — Hinweise für die Arbeit am Projekt

addata ist eine zweisprachige Sammlung (Deutsch und Englisch) von Belegen zu Außenwerbung,
analog und digital. Der Schwerpunkt liegt auf Schäden, Risiken und Regeln.

## Was die Sammlung kann und was nicht

- Sie ist **keine ausgewogene Übersicht** über die Forschung. Bis Version 1.4.0 wurde gezielt
  nach negativen Befunden gesucht. Seither werden auch gemischte und Null-Befunde aufgenommen
  (`finding_direction`).
- Das steht offen in `README.md`, `DATA_CARD.md` und `SKILL.md` und muss dort stehen bleiben.
- Texte für KI-Agenten sollen informieren, nicht zu einem bestimmten Urteil lenken. Jede Aussage
  in `SKILL.md`, `AGENT_BRIEF.md`, `AGENTS.md` und `web/llms.txt` muss zum genannten Eintrag passen.

## Regeln für Einträge

- Nur aufnehmen, was die Quelle wirklich sagt. Zahlen, Ort, Jahr und Grenzen nennen.
- Zusammenhang nicht als Ursache darstellen. Schätzungen und Eigenangaben so bezeichnen.
- Vorwürfe gegen Firmen nur mit Quelle und Stand des Verfahrens. Kein Vorwurf ohne Beleg.
- Keine unbekannten Jahreszahlen raten, Feld weglassen.
- Nummern entfernter oder zusammengelegter Einträge nicht neu vergeben
  (`retired` und `merged` in `data/verification.json`).
- Prüfstand und Einschränkungen in `data/verification.json` eintragen.

## Neuer Eintrag

Der genaue Ablauf steht in `AGENT_CLAIM_WORKFLOW.md`. Kurz:

1. `data/<kategorie>/<id>.md` mit deutschem Text anlegen
2. `data/index.json`, `data/titles_en.json` und `data/translations_en.json` ergänzen
3. Bauen und prüfen

## Bauen und prüfen

```sh
node scripts/build-data.js
node scripts/export-rag-jsonl.js
node scripts/export-csv.js
node scripts/build-agent-artifacts.js
node scripts/audit-data.js
node scripts/build-upload.js
```

Im Ordner `upload/` dieselben Schritte wiederholen, dazu `node scripts/check-public-release.js`.
`upload/` ist eine eigenständige Kopie zum Weitergeben.

## Wichtige Dateien

| Datei | Zweck |
|---|---|
| `data/index.json` | Verzeichnis aller Einträge |
| `data/verification.json` | Prüfstand je Eintrag |
| `data/energy-germany.json` | Verbrauchsdaten Deutschland |
| `DATA_CARD.md`, `DATA_QUALITY.md` | Auswahl, Grenzen, Datenqualität |
| `SKILL.md`, `AGENT_BRIEF.md` | Prüfprotokoll und Kurzfassung |
| `CHANGELOG.md` | Änderungen je Version |
