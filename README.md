# Démo J5 : l'Action qui passe au rouge

`minimist` est en version 1.2.5, qui a une faille critique connue. Le pipeline échoue à l'étape « Auditer les dépendances ».

## Voir le problème

```bash
npm ci
npm audit --audit-level=high
```

## Corriger

```bash
npm install --save-exact minimist@1.2.8
npm audit --audit-level=high
git commit -am "Mise à jour de minimist"
git push
```

## Remettre la démo au rouge

```bash
git revert --no-edit HEAD
git push
npm ci
```
