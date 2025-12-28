# Simple Codebase Combiner - PowerShell Script
# Combines all source code into a single markdown file

param(
    [string]$OutputFile = "CODEBASE_COMPLETE.md"
)

$ErrorActionPreference = "SilentlyContinue"

# Folders to exclude
$ExcludeFolders = @('node_modules', '.next', 'build', 'dist', '.git', '.vscode', 'out', 'coverage')

# Extensions to exclude
$ExcludeExt = @('.png', '.jpg', '.jpeg', '.gif', '.ico', '.ttf', '.woff', '.woff2', '.eot', '.pdf', '.zip', '.exe', '.dll')

# Files to exclude
$ExcludeFiles = @('package-lock.json', 'yarn.lock', 'debug_screenshot.png', 'font_base64.txt', 'logo_base64.txt', 'logo_new_base64.txt')

Write-Host "Starting codebase combination..." -ForegroundColor Cyan
Write-Host "Output file: $OutputFile" -ForegroundColor Gray
Write-Host ""

# Create header
$header = @"
# Complete Codebase Documentation
## Project: PaintEye Warranty Management System

**Generated:** $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')

---

## Source Code

"@

$header | Out-File -FilePath $OutputFile -Encoding UTF8

$fileCount = 0

# Get all files
Get-ChildItem -Path . -File -Recurse | ForEach-Object {
    $file = $_
    $skip = $false

    # Check if in excluded folder
    foreach ($folder in $ExcludeFolders) {
        if ($file.FullName -like "*\$folder\*") {
            $skip = $true
            break
        }
    }

    # Check if excluded extension
    if ($ExcludeExt -contains $file.Extension) {
        $skip = $true
    }

    # Check if excluded file
    if ($ExcludeFiles -contains $file.Name) {
        $skip = $true
    }

    if (-not $skip) {
        try {
            $relativePath = $file.FullName.Replace((Get-Location).Path + "\", "")
            $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8

            if ([string]::IsNullOrWhiteSpace($content)) {
                $content = "(Empty file)"
            }

            # Determine syntax
            $syntax = switch ($file.Extension) {
                '.ts' { 'typescript' }
                '.tsx' { 'typescript' }
                '.js' { 'javascript' }
                '.jsx' { 'javascript' }
                '.json' { 'json' }
                '.css' { 'css' }
                '.html' { 'html' }
                '.md' { 'markdown' }
                '.sql' { 'sql' }
                '.prisma' { 'prisma' }
                '.yml' { 'yaml' }
                '.yaml' { 'yaml' }
                '.env' { 'bash' }
                '.sh' { 'bash' }
                '.ps1' { 'powershell' }
                default { 'text' }
            }

            Write-Host "  Processing: $relativePath" -ForegroundColor Gray

            $fileSection = @"

---

### $relativePath

**Lines:** $(($content -split "`n").Count)
**Size:** $([math]::Round($file.Length / 1KB, 2)) KB

``````$syntax
$content
``````

"@

            $fileSection | Out-File -FilePath $OutputFile -Append -Encoding UTF8
            $fileCount++
        }
        catch {
            Write-Host "  Error: $relativePath - $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

$outputSize = (Get-Item $OutputFile).Length / 1MB
$outputSize = [math]::Round($outputSize, 2)

Write-Host ""
Write-Host "Completed!" -ForegroundColor Green
Write-Host "Total files: $fileCount" -ForegroundColor White
Write-Host "Output file: $OutputFile" -ForegroundColor White
Write-Host "Output size: $outputSize MB" -ForegroundColor White
Write-Host ""
Write-Host "Done! Open $OutputFile to view your codebase." -ForegroundColor Green
