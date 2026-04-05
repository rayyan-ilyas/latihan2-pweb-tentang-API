@echo off
REM Jalankan local server menggunakan PowerShell
cd /d "%~dp0"

echo.
echo 🌍 Starting local server...
echo 📁 Directory: %CD%
echo.

REM Menggunakan PowerShell untuk membuat HTTP server sederhana
powershell -NoProfile -Command ^
  "$listener = New-Object System.Net.HttpListener;" ^
  "$listener.Prefixes.Add('http://localhost:8000/');" ^
  "$listener.Start();" ^
  "Write-Host '✅ Server running at http://localhost:8000';" ^
  "Write-Host 'Press Ctrl+C to stop the server';" ^
  "while($listener.IsListening) { $context = $listener.GetContext(); $response = $context.Response; $filePath = '.$(([uri]$context.Request.Url).LocalPath)'; if($filePath -eq './' -or $filePath -eq '.'){$filePath = './index.html'} if(-not(Test-Path $filePath)){$response.StatusCode = 404; $response.OutputStream.Write([System.Text.Encoding]::UTF8.GetBytes('404 Not Found'), 0, 12)} else {$file = [System.IO.File]::ReadAllBytes($filePath); $response.OutputStream.Write($file, 0, $file.Length)} $response.OutputStream.Close() }"

pause