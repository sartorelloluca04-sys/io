# 🏠 App Visualizzatore Serramenti AI

App web per visualizzare serramenti su foto di case usando Leonardo.ai

## 🚀 Deploy su Netlify (GRATIS)

### Metodo 1: Deploy da GitHub (Consigliato)

1. **Crea un repository GitHub:**
   - Vai su https://github.com/new
   - Nome repository: `serramenti-ai-app`
   - Crea repository pubblico
   
2. **Carica i file:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TUO-USERNAME/serramenti-ai-app.git
   git push -u origin main
   ```

3. **Deploy su Netlify:**
   - Vai su https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Scegli GitHub e autorizza
   - Seleziona il tuo repository `serramenti-ai-app`
   - Build settings:
     - Build command: (lascia vuoto)
     - Publish directory: `public`
   - Click "Deploy site"

### Metodo 2: Deploy Drag & Drop (PIÙ VELOCE)

1. **Vai su:** https://app.netlify.com/drop
2. **Trascina** l'intera cartella `serramenti-app` nel browser
3. **Fatto!** Il sito è online in 30 secondi

### Metodo 3: Netlify CLI

```bash
# Installa Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd serramenti-app
netlify deploy --prod
```

## 📋 Dopo il Deploy

1. Netlify ti darà un URL tipo: `https://nome-casuale.netlify.app`
2. Puoi personalizzare il dominio in: Site settings → Domain management
3. Condividi il link con i tuoi clienti!

## 🔑 Come usare l'app

1. Apri l'URL del sito
2. Inserisci la tua API Key di Leonardo.ai
3. Carica foto casa + foto serramento
4. Click "Genera Visualizzazione"
5. Scarica il risultato!

## 💰 Costi

- **Netlify:** GRATIS (100GB bandwidth/mese)
- **Leonardo.ai:** ~$0.05-0.10 per generazione

## 🛠️ Tecnologie

- Frontend: HTML + Tailwind CSS + JavaScript
- Backend: Netlify Functions (serverless)
- AI: Leonardo.ai API con ControlNet

## 📝 Note

- Le API key degli utenti NON vengono salvate
- Tutto viene processato in tempo reale
- Nessun database necessario
- 100% serverless

## 🔒 Sicurezza

- Le chiamate API passano attraverso Netlify Functions
- Nessun CORS problem
- API key protette lato server

---

**Pronto per il deploy!** 🚀
