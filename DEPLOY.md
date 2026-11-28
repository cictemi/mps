# Как включить автовыкладку (один раз)

Робот уже лежит в `.github/workflows/deploy.yml`.
Осталось связать папку с GitHub и доменом.

## 1. Создайте пустой репозиторий на GitHub

1. Откройте https://github.com/new
2. Name: `mospromstroy` (или любое имя)
3. **без** README / .gitignore / license
4. Create repository

## 2. Залейте код

В PowerShell:

```powershell
cd "D:\lib\app\$mol\app\mps"
git remote add origin https://github.com/VitaliyRotan/mospromstroy.git
git push -u origin main
```

(подставьте свой логин/имя репо, если другие)

## 3. Токен `GH_PAT`

1. https://github.com/settings/tokens → Generate new token (classic)
2. Галочки: `repo`, `workflow`
3. Скопируйте токен
4. В репозитории: **Settings → Secrets and variables → Actions → New repository secret**
5. Name: `GH_PAT`
6. Value: вставьте токен → Add secret

## 4. Pages + домен

1. В репозитории: **Settings → Pages**
2. Source: Deploy from a branch → ветка `gh-pages` / папка `/ (root)` → Save  
   (ветка появится после первого успешного прогона Actions)
3. Custom domain: `mospromstroy.ru` → Save
4. Если домен сейчас на старом репо `mospromsroy` — уберите custom domain там, чтобы не конфликтовал

## 5. Проверка

1. **Actions** → должен пройти workflow **Deploy**
2. Откройте https://mospromstroy.ru

Дальше обычный цикл: правите локально → смотрите `:9080` → `git push` → сайт обновляется сам.
