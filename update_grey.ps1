$files = Get-ChildItem -Filter *.html -Recurse
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    $evaluator = [System.Text.RegularExpressions.MatchEvaluator] {
        param($match)
        $classStr = $match.Value
        # Only process if this class string is meant to adapt (has a dark: variant or similar text)
        # or just blindly replace light mode text-gray classes while preserving dark:text-gray classes
        
        # We replace text-gray-300 -> 500, 400 -> 600, 500 -> 700, 600 -> 800
        # BUT only if it's not preceded by dark: or hover: (actually hover is fine to darken too)
        
        $classStr = [regex]::Replace($classStr, '(?<!dark:|hover:)text-gray-300', 'text-gray-500')
        $classStr = [regex]::Replace($classStr, '(?<!dark:|hover:)text-gray-400', 'text-gray-600')
        $classStr = [regex]::Replace($classStr, '(?<!dark:|hover:)text-gray-500', 'text-gray-700')
        $classStr = [regex]::Replace($classStr, '(?<!dark:|hover:)text-gray-600', 'text-gray-800')
        
        # also darken hovers just in case
        $classStr = [regex]::Replace($classStr, '(?<!dark:)hover:text-gray-400', 'hover:text-gray-600')
        $classStr = [regex]::Replace($classStr, '(?<!dark:)hover:text-gray-500', 'hover:text-gray-700')
        $classStr = [regex]::Replace($classStr, '(?<!dark:)hover:text-gray-600', 'hover:text-gray-800')

        return $classStr
    }
    
    # Only replace inside class="..." where there's a dark: variant (to ensure it's a light/dark adapting element)
    # OR if we know it's a light background (but that's hard to know).
    # Let's just apply this to class strings that contain "dark:" to be safe.
    
    $content = [regex]::Replace($content, 'class="[^"]*dark:[^"]*"', $evaluator)
    
    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}
