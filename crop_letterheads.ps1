Add-Type -AssemblyName System.Drawing

function CropImage($src, $dst, $x, $y, $w, $h) {
    $bmp = [System.Drawing.Bitmap]::FromFile((Resolve-Path $src).Path)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $cropped = $bmp.Clone($rect, $bmp.PixelFormat)
    $cropped.Save((Join-Path (Get-Location) $dst), [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $cropped.Dispose()
    $bmp.Dispose()
    Write-Host "Cropped $dst ($w x $h) successfully"
}

# Exact edge-to-edge crops from 2544 x 3504 source letterheads (trimming right-side & bottom scanner margins)
# Page 1: Link ERP (bar ends at x=2432, bottom at y=3496)
CropImage "public/linkerp_letterhead.jpg" "public/linkerp_header.jpg" 0 0 2432 420
CropImage "public/linkerp_letterhead.jpg" "public/linkerp_footer.jpg" 0 3240 2430 256

# Page 2: Sifratech (bar ends at x=2392, bottom at y=3496)
CropImage "public/sifratech_letterhead.jpg" "public/sifratech_header.jpg" 0 0 2436 420
CropImage "public/sifratech_letterhead.jpg" "public/sifratech_footer.jpg" 0 3240 2390 256

# Page 3: ALT-S (bar ends at x=2470, bottom at y=3494)
CropImage "public/alts_letterhead.jpg" "public/alts_header.jpg" 0 0 2472 420
CropImage "public/alts_letterhead.jpg" "public/alts_footer.jpg" 0 3180 2468 314
