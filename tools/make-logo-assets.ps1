# Makes the hub's logo files from one source image (the full Tekton Games logo, 1536x1024).
#   powershell -File tools\make-logo-assets.ps1 [path\to\logo-image]
# Writes hub\logo.png (emblem + name), hub\emblem.png (emblem only) and hub\tekton.ico (shortcut icon).
param([string]$Source = (Join-Path (Split-Path -Parent $PSScriptRoot) "hub\logo-source.webp"))
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName PresentationCore
$hub = Join-Path (Split-Path -Parent $PSScriptRoot) "hub"

$fs = [IO.File]::OpenRead($Source)
$img = [Windows.Media.Imaging.BitmapDecoder]::Create($fs, 'None', 'OnLoad').Frames[0]
$fs.Close()

function Save-Png($bitmap, $path) {
  $enc = New-Object Windows.Media.Imaging.PngBitmapEncoder
  $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($bitmap))
  $out = [IO.File]::Create($path); $enc.Save($out); $out.Close()
}
function Get-PngBytes($bitmap) {
  $enc = New-Object Windows.Media.Imaging.PngBitmapEncoder
  $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($bitmap))
  $ms = New-Object IO.MemoryStream; $enc.Save($ms); return ,$ms.ToArray()
}
function Crop($x, $y, $w, $h) { New-Object Windows.Media.Imaging.CroppedBitmap $img, (New-Object Windows.Int32Rect $x, $y, $w, $h) }
function Resize($bitmap, $size) {
  $s = $size / $bitmap.PixelWidth
  $t = New-Object Windows.Media.Imaging.TransformedBitmap $bitmap, (New-Object Windows.Media.ScaleTransform $s, $s)
  return $t
}

# Coordinates are for the 1536x1024 source image.
Save-Png (Crop 250 120 1036 780) (Join-Path $hub "logo.png")
$emblem = Crop 505 92 530 530
Save-Png (Resize $emblem 512) (Join-Path $hub "emblem.png")

# Multi-size .ico (PNG entries) for the desktop shortcut.
$sizes = 256, 48, 32, 16
$images = foreach ($s in $sizes) { ,(Get-PngBytes (Resize $emblem $s)) }
$ico = [IO.File]::Create((Join-Path $hub "tekton.ico"))
$w = New-Object IO.BinaryWriter $ico
$w.Write([UInt16]0); $w.Write([UInt16]1); $w.Write([UInt16]$sizes.Count)
$offset = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) {
  $dim = if ($sizes[$i] -ge 256) { 0 } else { $sizes[$i] }
  $w.Write([Byte]$dim); $w.Write([Byte]$dim); $w.Write([Byte]0); $w.Write([Byte]0)
  $w.Write([UInt16]1); $w.Write([UInt16]32); $w.Write([UInt32]$images[$i].Length); $w.Write([UInt32]$offset)
  $offset += $images[$i].Length
}
foreach ($b in $images) { $w.Write($b) }
$w.Close()

# Background colour of the logo, so the page can match it.
$px = New-Object byte[] 4
(Crop 10 10 1 1).CopyPixels($px, 4, 0)
"logo background: #{0:x2}{1:x2}{2:x2}" -f $px[2], $px[1], $px[0]
