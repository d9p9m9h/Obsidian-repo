  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "←——————————|Detail|——————————→" -ForegroundColor DarkMagenta
  Write-Host "——————————|Detail|——————————" -ForegroundColor DarkMagenta
  Write-Host "Script directory   : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory  : $CurrentDir" -ForegroundColor DarkGray
  Write-Host "Git exit code      : $GitExitCode" -ForegroundColor DarkGray
