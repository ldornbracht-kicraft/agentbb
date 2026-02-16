# Brumberg LV-Analyst & Bid Manager

Eine KI-gestützte Webanwendung zur automatisierten Analyse von Leistungsverzeichnissen (LVs) und zum Matching mit Brumberg-Produkten.

## Technologie-Stack

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS
- **AI:** Google Gemini API (via `@google/genai`)
- **Build:** Serverless / No-Build (ES Modules via `esm.sh`)

## Deployment Anleitung

Diese Anwendung ist eine reine Client-Side-Applikation. Sie benötigt keinen Node.js Server zur Laufzeit.

### 1. Dateien vorbereiten
Laden Sie alle Dateien dieses Projekts in einen Ordner herunter.

### 2. API Key Konfiguration (WICHTIG)
Da die Anwendung im Browser läuft, hat sie keinen Zugriff auf Server-Umgebungsvariablen. Sie müssen den API-Key manuell bereitstellen.

**Option A: Für statisches Hosting (Netlify, GitHub Pages, etc.)**
Fügen Sie in der `index.html` im `<head>` Bereich folgendes Script hinzu:

```html
<script>
  window.process = {
    env: {
      API_KEY: "HIER_IHREN_GOOGLE_API_KEY_EINFÜGEN"
    }
  };
</script>
```

**Sicherheitshinweis:** Beschränken Sie Ihren API-Key in der Google Cloud Console unbedingt auf die Domain Ihrer gehosteten Website (HTTP Referrer Restriction), um Missbrauch zu verhindern.

### 3. Hosting
Laden Sie den Ordner auf einen beliebigen statischen Webhoster hoch:
- **Netlify:** Ziehen Sie den Ordner einfach in das "Drop"-Feld im Netlify Dashboard.
- **Vercel:** Installieren Sie die Vercel CLI (`npm i -g vercel`) und führen Sie `vercel deploy` aus.
- **Lokal:** Nutzen Sie einen lokalen Server, z.B. `npx serve` oder die "Live Server" Extension in VS Code.

## Lokale Entwicklung

Wenn Sie die Anwendung lokal weiterentwickeln möchten:

1. Öffnen Sie den Ordner in VS Code.
2. Nutzen Sie eine Extension wie "Live Server", um die `index.html` zu starten.
3. Stellen Sie sicher, dass der API Key wie oben beschrieben konfiguriert ist.
