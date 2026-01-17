$images = @{
    "starter1.jpg" = "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    "starter2.jpg" = "https://images.unsplash.com/photo-1572695157363-bc31c5dd3c8b?w=500"
    "starter3.jpg" = "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    "starter4.jpg" = "https://images.unsplash.com/photo-1606756819385-22d76a771966?w=500"
    "starter5.jpg" = "https://images.unsplash.com/photo-1512485800893-b08ec1ea59b1?w=500"
    "main1.jpg" = "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    "main2.jpg" = "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500"
    "main3.jpg" = "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500"
    "main4.jpg" = "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500"
    "main5.jpg" = "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500"
    "dessert1.jpg" = "https://images.unsplash.com/photo-1551024601-569d6f8e617d?w=500"
    "dessert2.jpg" = "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500"
    "dessert3.jpg" = "https://images.unsplash.com/photo-1488477181946-6428a029177b?w=500"
    "dessert4.jpg" = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"
    "dessert5.jpg" = "https://images.unsplash.com/photo-1616031037011-087000171abe?w=500"
}

if (-not (Test-Path "images")) {
    New-Item -ItemType Directory -Force -Path "images"
}

foreach ($key in $images.Keys) {
    $url = $images[$key]
    $output = "images\$key"
    Write-Host "Downloading $key..."
    try {
        Invoke-WebRequest -Uri $url -OutFile $output
        Write-Host "Saved $key"
    } catch {
        Write-Host "Failed to download $key : $_"
    }
}
