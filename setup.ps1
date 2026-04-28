Write-Host "Initialisation du Système d'Information Scolaire..." -ForegroundColor Cyan

# Check if .NET 8 is installed
$dotnetVersion = dotnet --version
if ($dotnetVersion -notlike "8.*") {
    Write-Warning "Le SDK .NET 8 n'a pas été détecté ($dotnetVersion). Veuillez l'installer."
}

# Restore packages
Write-Host "Restauration des packages NuGet..."
dotnet restore

# Run the application
Write-Host "Lancement de l'application..."
Write-Host "La base de données sera créée automatiquement." -ForegroundColor Green
dotnet run
