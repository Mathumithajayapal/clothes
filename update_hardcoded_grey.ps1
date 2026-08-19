$files = Get-ChildItem -Filter *.html -Recurse
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    # Product card review counts / old prices
    $content = $content -replace 'text-gray-400 text-xs ml-1', 'text-gray-500 dark:text-gray-400 text-xs ml-1'
    $content = $content -replace 'text-gray-400 line-through text-sm', 'text-gray-500 dark:text-gray-400 line-through text-sm'
    $content = $content -replace 'text-\[0\.65rem\] text-gray-400 ml-auto', 'text-[0.65rem] text-gray-500 dark:text-gray-400 ml-auto'
    
    # Testimonial titles
    $content = $content -replace 'text-gray-400 text-xs', 'text-gray-600 dark:text-gray-400 text-xs'
    $content = $content -replace 'text-xs text-gray-400', 'text-xs text-gray-600 dark:text-gray-400'
    
    # Other specific texts seen on white/light gray backgrounds
    $content = $content -replace 'text-gray-400 text-lg leading-relaxed', 'text-gray-600 dark:text-gray-400 text-lg leading-relaxed'
    $content = $content -replace 'text-gray-400 max-w-2xl mx-auto', 'text-gray-600 dark:text-gray-400 max-w-2xl mx-auto'
    
    # Footer links/text which are on dark backgrounds usually, so we skip general text-gray-400 replacements
    # just in case, but let's check for any remaining obvious ones in white sections.

    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}
