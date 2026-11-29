```powershell
Get-ChildItem chapters -Filter *.md | ForEach-Object {
  $n = $_.Name.Substring(0,2)
  $t = Get-ChildItem translated -Filter "$n-*.md" | Where-Object { $_.Name -notlike "*new-terms*" } | Select-Object -First 1
  $o = Get-ChildItem obsidian -Filter "$n-*.md" | Select-Object -First 1
  "== $n"
  node pipeline.mjs check-code $_.FullName $t.FullName
  node pipeline.mjs check-code $_.FullName $o.FullName --ignore-mermaid
} | Tee-Object check-all.txt

node pipeline.mjs glossary-fix _glossary.md --status proposed | Tee-Object glossary-report.txt
```