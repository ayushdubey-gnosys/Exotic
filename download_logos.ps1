# PowerShell script to download car brand logos
$baseUrl = "https://raw.githubusercontent.com/filippofilip95/car-logos-dataset/master/logos/optimized/"
$outputDir = "c:\Users\harsh\OneDrive\Desktop\FC-Main\Exotic cars\ExoticCars\ExoticCars\public\logos"

# Create output directory if it doesn't exist
if (!(Test-Path -Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
}

# Array of all car brand slugs from the dataset
$slugs = @(
    "ferrari", "lamborghini", "bugatti", "koenigsegg", "pagani",
    "rolls-royce", "bentley", "aston-martin", "mclaren", "jaguar",
    "porsche", "bmw", "mercedes-benz", "audi", "volkswagen",
    "toyota", "honda", "nissan", "mazda", "subaru",
    "ford", "chevrolet", "gmc", "cadillac", "dodge",
    "lexus", "infiniti", "acura", "genesis",
    "volvo", "peugeot", "renault", "fiat", "alfa-romeo",
    "land-rover", "jeep", "hyundai", "kia", "mitsubishi",
    "9ff", "abadal", "abarth", "abbott-detroit", "abt", "ac",
    "aiways", "aixam", "alpina", "alpine", "alta", "alvis", "amc",
    "apollo", "arash", "arcfox", "ariel", "aro", "arrinera", "arrival",
    "artega", "ascari", "askam", "aspark", "atalanta", "auburn",
    "audi-sport", "austin", "autobacs", "autobianchi", "axon",
    "bac", "baic-motor", "baojun", "beiben", "berkeley", "berliet",
    "bertone", "bestune", "bharatbenz", "bitter", "bizzarrini",
    "bmw-m", "borgward", "bowler", "brabus", "brammo", "brilliance",
    "bristol", "brooke", "bufori", "buick", "byd", "byton",
    "camc", "canoo", "caparo", "carlsson", "caterham", "changan",
    "changfeng", "chery", "chevrolet-corvette", "chrysler", "cisitalia",
    "citroen", "cizeta", "cole", "corre-la-licorne", "cupra",
    "dacia", "daewoo", "daf", "daihatsu", "daimler", "dartz",
    "datsun", "david-brown", "dayun", "de-tomaso", "delage", "desoto",
    "detroit-electric", "devel-sixteen", "diatto", "dina", "dkw", "dmc",
    "dodge-viper", "dongfeng", "donkervoort", "drako", "ds", "duesenberg",
    "eagle", "edag", "edsel", "eicher", "elemental", "elfin", "elva",
    "englon", "erf", "eterniti", "exeed",
    "facel-vega", "faraday-future", "faw", "faw-jiefang", "fioravanti",
    "fisker", "foden", "force-motors", "ford-mustang", "foton", "fpv",
    "franklin", "freightliner", "fso",
    "gac-group", "gardner-douglas", "gaz", "geely", "general-motors",
    "geo", "geometry", "gilbern", "gillet", "ginetta", "golden-dragon",
    "gonow", "great-wall", "grinnall", "gumpert",
    "hafei", "haima", "haval", "hawtai", "hennessey", "higer", "hillman",
    "hindustan-motors", "hino", "hiphi", "hispano-suiza", "holden",
    "hommell", "hongqi", "hongyan", "horch", "hsv", "hudson", "hummer",
    "hupmobile",
    "ic-bus", "ih", "ikco", "innocenti", "intermeccanica", "international",
    "irizar", "isdera", "iso", "isuzu", "iveco",
    "jac", "jawa", "jba-motors", "jensen", "jetour", "jetta", "jmc",
    "kaiser", "kamaz", "karlmann-king", "karma", "keating", "kenworth",
    "king-long",
    "ktm", "lada", "lagonda", "lancia", "landwind", "laraki", "leapmotor",
    "levc", "leyland", "li-auto", "lifan", "ligier", "lincoln", "lister",
    "lloyd", "lobini", "lordstown", "lotus", "lucid", "luxgen", "lynk-and-co",
    "mack", "mahindra", "man", "mansory", "marcos", "marlin", "maserati",
    "mastretta", "maxus", "maybach", "maz", "mazzanti", "melkus",
    "mercedes-amg", "mercury", "merkur", "mev", "mg", "microcar", "mini",
    "mitsuoka", "mk", "morgan", "morris", "mosler",
    "navistar", "nevs", "nikola", "nio", "nissan-gt-r", "nissan-nismo",
    "noble", "oldsmobile", "oltcit", "omoda", "opel", "osca",
    "paccar", "packard", "panhard", "panoz", "pegaso", "perodua",
    "peterbilt", "pgo", "pierce-arrow", "pininfarina", "plymouth",
    "polestar", "pontiac", "praga", "premier", "prodrive", "proton",
    "qoros", "radical", "ram", "rambler", "ranz",
    "renault-samsung", "rezvani", "riley", "rimac", "rinspeed", "rivian",
    "roewe", "ronart", "rossion", "rover", "ruf",
    "saab", "saic-motor", "saipa", "saleen", "saturn", "scania", "scion",
    "seat", "setra", "sev", "shacman", "simca", "singer", "singulato",
    "sinotruk", "sisu", "skoda", "smart", "soueast", "spania-gta", "spirra",
    "spyker", "ssangyong", "ssc", "sterling", "studebaker", "stutz",
    "suffolk", "suzuki",
    "talbot", "tata", "tatra", "tauro", "techart", "tesla",
    "toyota-alphard", "toyota-century", "toyota-crown", "tramontana",
    "trion", "triumph", "troller", "tucker", "tvr",
    "uaz", "ud", "ultima",
    "vandenbrink", "vauxhall", "vector", "vencer", "venturi", "venucia",
    "vinfast", "vlf",
    "w-motors", "wanderer", "wartburg", "weltmeister", "western-star",
    "westfield", "wey", "wiesmann", "willys-overland", "workhorse", "wuling",
    "xpeng",
    "yulon", "yutong",
    "zarooq-motors", "zastava", "zaz", "zeekr", "zenos", "zenvo",
    "zhongtong", "zinoro", "zotye"
)

Write-Host "Starting download of $($slugs.Count) car brand logos..." -ForegroundColor Green
Write-Host "Output directory: $outputDir" -ForegroundColor Cyan

$downloaded = 0
$failed = 0
$skipped = 0

foreach ($slug in $slugs) {
    $fileName = "$slug.png"
    $outputPath = Join-Path -Path $outputDir -ChildPath $fileName
    
    # Skip if file already exists
    if (Test-Path -Path $outputPath) {
        Write-Host "Skipped: $fileName (already exists)" -ForegroundColor Yellow
        $skipped++
        continue
    }
    
    $url = "$baseUrl$fileName"
    
    try {
        Write-Host "Downloading: $fileName..." -NoNewline
        Invoke-WebRequest -Uri $url -OutFile $outputPath -ErrorAction Stop
        Write-Host " Done" -ForegroundColor Green
        $downloaded++
        
        # Small delay to avoid overwhelming the server
        Start-Sleep -Milliseconds 100
    }
    catch {
        Write-Host " Failed: $($_.Exception.Message)" -ForegroundColor Red
        $failed++
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Download Summary:" -ForegroundColor Cyan
Write-Host "  Total brands: $($slugs.Count)" -ForegroundColor White
Write-Host "  Downloaded: $downloaded" -ForegroundColor Green
Write-Host "  Skipped: $skipped" -ForegroundColor Yellow
Write-Host "  Failed: $failed" -ForegroundColor Red
Write-Host "========================================" -ForegroundColor Cyan
