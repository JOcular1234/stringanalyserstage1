# Deploy script for Railway
Write-Host "Committing changes..." -ForegroundColor Cyan
git add package.json package-lock.json
git commit -m "fix-express-version"

Write-Host "`nPushing to remote..." -ForegroundColor Cyan
git push

Write-Host "`nDone! Railway will auto-deploy." -ForegroundColor Green
Write-Host "Check Railway logs at: https://railway.app" -ForegroundColor Yellow
