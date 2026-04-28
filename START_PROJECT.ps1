# Script pour lancer le projet complet (Backend + Frontend)

Write-Host "--- Démarrage du Système d'Information Scolaire ---" -ForegroundColor Cyan

# 1. Lancer le Backend dans une nouvelle fenêtre
Write-Host "[1/2] Lancement du Backend (API .NET)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd . ; dotnet run"

# 2. Attendre quelques secondes que le backend s'initialise
Start-Sleep -Seconds 5

# 3. Lancer le Frontend dans une nouvelle fenêtre
Write-Host "[2/2] Lancement du Frontend (React)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend-react ; npm install ; npm run dev"

Write-Host "`nSuccès ! Les deux services démarrent dans des fenêtres séparées." -ForegroundColor Green
Write-Host "Backend : http://localhost:5181/swagger"
Write-Host "Frontend : http://localhost:5173"
