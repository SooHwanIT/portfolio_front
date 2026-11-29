# OG image 1200x630 — flat dark card. Run: powershell -ExecutionPolicy Bypass -File tools/og.ps1
Add-Type -AssemblyName System.Drawing
$w=1200; $h=630
$bmp = New-Object System.Drawing.Bitmap $w,$h
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$bg = [System.Drawing.ColorTranslator]::FromHtml('#0e0f12')
$fg = [System.Drawing.ColorTranslator]::FromHtml('#ececec')
$fg2 = [System.Drawing.ColorTranslator]::FromHtml('#c4c7ce')
$fg3 = [System.Drawing.ColorTranslator]::FromHtml('#979ca6')
$line = [System.Drawing.ColorTranslator]::FromHtml('#33363f')
$acc = [System.Drawing.ColorTranslator]::FromHtml('#e8ff47')
$g.Clear($bg)
$pen = New-Object System.Drawing.Pen $line,1
$g.DrawLine($pen, 72, 118, $w-72, 118)
$g.DrawLine($pen, 72, $h-96, $w-72, $h-96)
$fontName = 'Malgun Gothic'
$mono = 'Consolas'
$fEye = New-Object System.Drawing.Font $mono, 20
$fName = New-Object System.Drawing.Font $fontName, 96, ([System.Drawing.FontStyle]::Bold)
$fTag = New-Object System.Drawing.Font $fontName, 34
$fFoot = New-Object System.Drawing.Font $mono, 18
$bFg = New-Object System.Drawing.SolidBrush $fg
$bFg2 = New-Object System.Drawing.SolidBrush $fg2
$bFg3 = New-Object System.Drawing.SolidBrush $fg3
$bAcc = New-Object System.Drawing.SolidBrush $acc
$g.FillRectangle($bAcc, 72, 80, 14, 14)
$g.DrawString('01  CHOI SUHWAN  ·  FULL-STACK · AX DEVELOPER  ·  REV 2026.11', $fEye, $bFg3, 100, 74)
$g.DrawString('최수환', $fName, $bFg, 60, 160)
$g.DrawString('AI와 코드의 역할을 나누는', $fTag, $bFg2, 70, 330)
$g.DrawString('풀스택 개발자', $fTag, $bAcc, 70, 382)
$g.DrawString('상담 AI 에이전트 정답률 10% → 86%  ·  캡스톤 1등  ·  수상 8회', $fFoot, $bFg3, 72, $h-76)
# film holes along the right edge
for ($i=0; $i -lt 10; $i++) { $g.DrawRectangle($pen, $w-104, 150 + $i*34, 14, 10) }
$out = Join-Path (Get-Location) 'public\og.png'
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output "saved $out"

