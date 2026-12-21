# Geht auf dich! – flache Version fürs iPhone (Version 1.2.0)

Diese Version hat **keine Unterordner**. Alle Dateien liegen direkt nebeneinander. So klappt der Upload zu GitHub auch nur mit dem iPhone, denn Safari lädt keine Ordner hoch. Es sind weniger als 20 Dateien.

Du brauchst nur: iPhone, Safari, die App **Dateien**, ein kostenloses Konto bei **GitHub** und eins bei **Render**. Kein PC, kein Terminal.

---

## 1. ZIP entpacken (Dateien-App)

1. Die Datei `geht-auf-dich-deploy.zip` in der App **Dateien** speichern (z. B. unter „Auf meinem iPhone → Downloads“).
2. Kurz auf die ZIP-Datei tippen. Das iPhone entpackt sie automatisch in einen Ordner `geht-auf-dich-deploy`.
3. Ordner öffnen und prüfen: Darin liegen Dateien wie `index.html`, `app.js`, `server.js`, `package.json`, `render.yaml` und einige Bilder und Schriften. Unterordner gibt es nicht.

## 2. GitHub-Konto und privates Repository anlegen

1. In Safari **github.com** öffnen und auf **Sign up** tippen. E-Mail, Passwort, Benutzername eingeben, E-Mail bestätigen.
2. Oben rechts auf dein Profilbild → **Your repositories** → **New** (oder direkt `github.com/new` öffnen).
3. **Repository name:** `geht-auf-dich`.
4. Unbedingt **Private** auswählen. Das Spiel ist nur für Kollegen gedacht.
5. Alles andere leer lassen (keine README, keine .gitignore, keine Lizenz) und **Create repository** tippen.

## 3. Dateien hochladen (Safari)

1. Tipp: In Safari links in der Adressleiste auf **„aA“** und dann **„Desktop-Website anfordern“** wählen. Dann sieht GitHub aus wie am PC und alle Knöpfe sind da.
2. Im neuen, leeren Repository auf den Link **uploading an existing file** tippen. Bei einem Repository, das schon Dateien hat: **Add file → Upload files**.
3. Auf **choose your files** tippen → **Dateien durchsuchen** (nicht „Fotomediathek“).
4. Den Ordner `geht-auf-dich-deploy` öffnen, oben rechts **Auswählen** tippen, dann unten **Alle auswählen** und **Öffnen**.
5. Warten, bis alle Dateien in der Liste stehen. GitHub nimmt bis zu 100 Dateien auf einmal und bis 25 MB pro Datei. Diese Version liegt weit darunter.
6. Ganz unten bei „Commit changes“ einfach auf den grünen Knopf **Commit changes** tippen.
7. Prüfen: In der Dateiliste des Repositorys müssen `package.json`, `server.js` und `render.yaml` direkt sichtbar sein (nicht in einem Ordner).

## 4. Auf Render veröffentlichen

1. In Safari **render.com** öffnen → **Get Started** → **GitHub** wählen und mit deinem GitHub-Konto anmelden. Render den Zugriff auf das Repository `geht-auf-dich` erlauben (es reicht, nur dieses eine Repository freizugeben).
2. Im Render-Dashboard oben auf **New +** → **Blueprint**.
3. Das Repository `geht-auf-dich` auswählen. Render liest die Datei `render.yaml` und schlägt den Dienst `geht-auf-dich` vor (kostenloser Tarif, Node, `npm install`, `npm start`).
4. Auf **Apply** bzw. **Deploy Blueprint** tippen. Der erste Start dauert ein paar Minuten. Fertig ist es, wenn beim Dienst **Live** steht.
5. Oben beim Dienst steht deine Adresse, zum Beispiel `https://geht-auf-dich-abcd.onrender.com`. Das ist der Link für alle.

Kontrolle: `https://DEINE-ADRESSE/healthz` zeigt „ok“, und `https://DEINE-ADRESSE/api/info` zeigt `"app":"geht-auf-dich"`.

## 5. Spielen

- **Link teilen:** Die Render-Adresse in die Kollegen-Gruppe schicken. Wer sie öffnet, kann über „Teilen → Zum Home-Bildschirm“ ein App-Symbol anlegen.
- **Etwa 1 Minute vorher öffnen:** Im kostenlosen Tarif schläft der Server nach 15 Minuten ohne Besucher ein. Der erste Aufruf weckt ihn, das dauert bis zu einer Minute. Während des Spiels bleibt er wach.
- **Gastgeber:** Neues Spiel → Geräte → „Raum für Handys und Fernseher öffnen“. Es erscheinen Raumcode und QR-Code.
- **Mitspieler:** QR-Code scannen oder Adresse öffnen → „Spiel beitreten“ → **Mitspieler** wählen, Raumcode und Namen eingeben.
- **Fernseher:** Am Fernseher-Browser, an einem Laptop am HDMI-Kabel oder per Bildschirmübertragung die Adresse öffnen → „Spiel beitreten“ → **Fernseher** wählen → Raumcode. Der Fernseher zeigt nur Öffentliches, nie Rollen oder geheime Antworten. Vollbild-Knopf rechts oben.
- Startet Render kurz neu, verbinden sich alle Geräte von selbst wieder („Verbindung wird wiederhergestellt …“).
- Ohne Server, also nur ein Handy, funktioniert das Spiel wie immer.

## 6. Updates nur mit dem iPhone

1. Die neue `geht-auf-dich-deploy.zip` in der Dateien-App entpacken (wie in Schritt 1).
2. Auf GitHub im Repository **Add file → Upload files** (Desktop-Website anfordern, siehe oben).
3. Wie in Schritt 3 **alle** Dateien des neuen Ordners auswählen und hochladen. Gleichnamige Dateien werden dabei ersetzt.
4. **Commit changes** tippen. Render merkt die Änderung und veröffentlicht die neue Version nach ein paar Minuten automatisch.
5. Falls eine Datei in einer neuen Version nicht mehr vorkommt: Auf GitHub die Datei antippen → Menü **…** → **Delete file** → **Commit changes**.
6. Auf den Handys einmal die Seite neu laden. Die App holt sich die neue Version selbst, der Offline-Speicher wird dabei erneuert.

## Was ist welche Datei?

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite |
| `app.js` | das ganze Spiel (alle Programmteile in einer Datei) |
| `app.css` | Aussehen |
| `cards.json` | alle Karten |
| `sw.js` | Offline-Speicher (Service Worker) |
| `manifest.webmanifest`, `icon-*.png`, `icon.svg` | App-Symbol und Installation |
| `*.woff2`, `SCHRIFTEN-LIZENZ.txt` | Schriften (offline) und ihre Lizenz |
| `server.js` | Spielserver für mehrere Handys und Fernseher |
| `package.json` | sagt Render, wie der Server gestartet wird |
| `render.yaml` | Bauplan für Render |

Diese flache Version wird automatisch aus der normalen Projektstruktur erzeugt (`npm run build:flat`). Karten und Code bitte in der normalen Struktur ändern, nicht hier.
