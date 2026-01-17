$base = "https://images.unsplash.com"
$tables = @{
    # Solo (5)
    "solo_1.jpg"   = "$base/photo-1544148103-0773bf10d330?w=500"
    "solo_2.jpg"   = "$base/photo-1520250497591-112f2f40a3f4?w=500"
    "solo_3.jpg"   = "$base/photo-1604328698692-f76ea9498e76?w=500"
    "solo_4.jpg"   = "$base/photo-1540331547168-8b6310d425f9?w=500"
    "solo_5.jpg"   = "$base/photo-1525648199074-cee30ba79a4a?w=500"
    
    # Couple (8)
    "couple_1.jpg" = "$base/photo-1517248135467-4c7edcad34c4?w=500"
    "couple_2.jpg" = "$base/photo-1559339352-11d035aa65de?w=500"
    "couple_3.jpg" = "$base/photo-1544025162-d76690b6d02a?w=500"
    "couple_4.jpg" = "$base/photo-1550966871-3ed3c47e2ce2?w=500"
    "couple_5.jpg" = "$base/photo-1560624052-449f5ddf0c31?w=500"
    "couple_6.jpg" = "$base/photo-1521017432531-fbd92d768814?w=500"
    "couple_7.jpg" = "$base/photo-1560053916-2490cc328723?w=500"
    "couple_8.jpg" = "$base/photo-1606019556396-7c22955f1f0a?w=500"

    # Family (7)
    "family_1.jpg" = "$base/photo-1552566626-52f8b828add9?w=500"
    "family_2.jpg" = "$base/photo-1515003197210-e0cd71810b5f?w=500"
    "family_3.jpg" = "$base/photo-1533777857889-4be7c70b33f7?w=500"
    "family_4.jpg" = "$base/photo-1555244162-803834f70033?w=500"
    "family_5.jpg" = "$base/photo-1564883457313-2d2110c78a01?w=500"
    "family_6.jpg" = "$base/photo-1598218171092-238b1f50f449?w=500"
    "family_7.jpg" = "$base/photo-1577106263724-2c8e03bfe9f4?w=500"
}

if (-not (Test-Path "images\tables")) {
    New-Item -ItemType Directory -Force -Path "images\tables"
}

foreach ($key in $tables.Keys) {
    try {
        Invoke-WebRequest -Uri $tables[$key] -OutFile "images\tables\$key"
        Write-Host "Downloaded $key"
    }
    catch {
        Write-Host "Error downloading $key"
    }
}
