$body = @{ value = "racecar" } | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/strings" -Method POST -Body $body -ContentType "application/json"
    Write-Host "SUCCESS!" -ForegroundColor Green
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "FAILED!" -ForegroundColor Red
    Write-Host $_.Exception.Message
}
