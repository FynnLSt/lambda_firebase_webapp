# Lambda Firebase Webapp

Dieses Paket ist die endgültige PHP-freie Variante:
- Vue 3 + Vite
- Firebase Hosting
- Firebase Authentication
- Cloud Firestore
- Firebase Storage

## Empfohlene Struktur

```text
lambda-firebase-webapp/
├── public/
├── src/
│   ├── components/
│   ├── firebase/
│   ├── router/
│   ├── services/
│   └── views/
├── .env.example
├── .firebaserc
├── firebase.json
├── firestore.rules
├── storage.rules
└── package.json
```

## Einrichtung

1. `.env.example` nach `.env` kopieren.
2. Firebase-Web-App-Daten in `.env` eintragen.
3. In Firebase aktivieren:
   - Authentication > Email/Password
   - Firestore Database
   - Storage
4. Abhängigkeiten installieren:

```bash
npm install
```

5. Lokal starten:

```bash
npm run dev
```

6. Build:

```bash
npm run build
```

7. Deployment:

```bash
firebase login
firebase use --add
firebase deploy
```

## Wichtige Hinweise

- Bestehende Beispiel-Daten kommen aus Firestore, nicht mehr aus PHP.
- Login bleibt nach Reload automatisch erhalten.
- Passwort-Reset läuft komplett über Firebase.
- Die Uploads landen in Firebase Storage.
- Beim Registrieren wird zusätzlich ein Benutzerprofil in `users/{uid}` angelegt.
