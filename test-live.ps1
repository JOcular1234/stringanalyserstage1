# Test live Railway deployment
$baseUrl = "https://stringanalyserstage1.up.railway.app"

Write-Host "Testing Railway deployment...`n" -ForegroundColor Cyan

# Test root
Write-Host "1. Testing root endpoint..." -ForegroundColor Yellow
try {
    $root = Invoke-RestMethod -Uri "$baseUrl/"
    Write-Host "✓ Root works: $($root.message)`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Root failed: $($_.Exception.Message)`n" -ForegroundColor Red
    exit 1
}

# Test POST
Write-Host "2. Testing POST /strings..." -ForegroundColor Yellow
$body = @{ value = "testdeployment" } | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/strings" -Method POST -Body $body -ContentType "application/json"
    Write-Host "✓ POST works! Status 201" -ForegroundColor Green
    Write-Host "Response:" -ForegroundColor Gray
    $response | ConvertTo-Json -Depth 5
    Write-Host ""
} catch {
    Write-Host "✗ POST failed!" -ForegroundColor Red
    Write-Host "Status: $($_.Exception.Response.StatusCode.value__)" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host "`n✓✓✓ Deployment is WORKING! ✓✓✓" -ForegroundColor Green
Write-Host "You can now submit to the bot!" -ForegroundColor Cyan
