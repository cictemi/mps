# Как включить автовыкладку (один раз)

Робот уже лежит в `.github/workflows/deploy.yml`.
Осталось связать репозиторий с секретом и GitHub Pages.

## 1. Репозиторий

Код: https://github.com/cictemi/mps  

Локально (вложенный git в папке приложения):

```powershell
cd "D:\lib\app\$mol\app\mps"
git remote -v
# origin  https://github.com/cictemi/mps.git
git push -u origin main
```

## 2. Токен `GH_PAT`

1. https://github.com/settings/tokens → Generate new token (classic)
2. Галочки: `repo`, `workflow`
3. Скопируйте токен
4. В репозитории: **Settings → Secrets and variables → Actions → New repository secret**
5. Name: `GH_PAT`
6. Value: вставьте токен → Add secret

## 3. Pages + домен

1. Сделайте push в `main` (или **Actions → Deploy → Run workflow**)
2. Дождитесь зелёного job **Deploy** — появится ветка `gh-pages`
3. В репозитории: **Settings → Pages**
4. Source: Deploy from a branch → ветка `gh-pages` / папка `/ (root)` → Save
5. Custom domain: `mospromstroy.ru` → Save  
   (файл `CNAME` в репо уже есть; workflow также пишет его в артефакт)

## 4. Проверка

1. **Actions** → workflow **Deploy** должен быть зелёным
2. Откройте https://mospromstroy.ru  
   или https://cictemi.github.io/mps/

Дальше обычный цикл: правите локально → смотрите `:9080` → `git push` из `app/mps` → сайт обновляется сам.

```powershell
cd D:\lib\app\$mol\mam
npx mam app/mps
# http://localhost:9080/app/mps/-/test.html

cd D:\lib\app\$mol\app\mps
git add -A
git commit -m "..."
git push
```

**Важно:** в git только исходники модуля. `mam/`, `$mol` и папки `-/` на CI не коммитятся — их собирает `hyoo-ru/mam_build`.
