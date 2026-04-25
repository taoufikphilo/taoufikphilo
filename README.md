# MathCollège — Prototype UI/UX

Ce dépôt contient un prototype web simple (HTML/CSS/JS) basé sur ton document **MathCollège — Spécifications UI/UX v1.1**.

## Ce qui fonctionne maintenant

- QCM **chaîné** par chapitre (plusieurs questions, bouton "Question suivante")
- Boutons de chapitres qui chargent leurs propres séries de questions
- Navigation basse élève (Accueil / Exercices / Progrès)
- Boutons d'actions enseignant (PDF / CSV / Suggestions) avec feedback visuel
- Bascule de rôle **Élève / Enseignant**
- Bascule langue **FR / AR** (avec direction RTL)

## Lancer localement

```bash
python3 -m http.server 8080
```

Puis ouvrir: `http://localhost:8080`

## Fichiers

- `index.html` — structure UI
- `styles.css` — styles et palette
- `app.js` — interactions et logique QCM
