param([string]$out = 'scratch-sheet.png', [string]$q = '')
Set-Location C:\Users\Risky\Documents\vtuber-agent
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
pnpm build 2>&1 | Select-Object -Last 2
Remove-Item $out -ErrorAction SilentlyContinue
Start-Process -FilePath node_modules\electron\dist\electron.exe -ArgumentList 'scripts\shot.mjs', $out, $q -Wait
(Get-Item $out).Length
