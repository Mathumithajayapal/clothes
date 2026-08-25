$files = Get-ChildItem -Path 'c:\Users\akaki\Downloads\clothing\js' -Filter '*.js'
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    $content = $content -replace '#c9a96e', '#a0722a'
    $content = $content -replace 'rgba\(201,169,110', 'rgba(160,114,42'
    $content = $content -replace '#b8923a', '#8a5e1a'
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8 -NoNewline
}
Write-Host "Done replacing colors in JS files."
