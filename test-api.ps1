$body = @{ value = "test" } | ConvertTo-Json
$response = Invoke-RestMethod -Uri "http://localhost:3000/strings" -Method POST -Body $body -ContentType "application/json"
Write-Host "POST Response:"
$response | ConvertTo-Json -Depth 10
Write-Host "`n"

$getResponse = Invoke-RestMethod -Uri "http://localhost:3000/strings"
Write-Host "GET Response:"
$getResponse | ConvertTo-Json -Depth 10
