# AI Software Factory: adds the course files to the project in the current folder.
# It never overwrites or deletes a file. If a name is taken, the new file goes next to it.
# Read it before you run it: https://ai-software-factory.fullist.dev/setup.ps1
& {
  $ErrorActionPreference = 'Stop'
  $base = if ($env:ASF_BASE) { $env:ASF_BASE.TrimEnd('/') } else { 'https://ai-software-factory.fullist.dev' }
  $loc = Get-Location
  $here = $loc.ProviderPath.TrimEnd('\')

  if ($loc.Provider.Name -ne 'FileSystem' -or $here -eq $HOME.TrimEnd('\') -or $here.Length -le 3) {
    Write-Host "Stopped: run this inside your project folder, not in $($loc.ProviderPath)."
    return
  }
  $dir = $here; $git = $false
  while ($dir) { if (Test-Path -LiteralPath (Join-Path $dir '.git')) { $git = $true; break }; $dir = Split-Path $dir -Parent }
  if (-not $git) { Write-Host 'Note: this folder is not a git repo. The course assumes one, so run: git init' }

  # file on the site, where it goes, where it goes if that name is taken
  $files = @(
    @('coding.md', 'coding.md', 'coding.course.md'),
    @('kit/CLAUDE.md', 'CLAUDE.md', 'CLAUDE.course.md'),
    @('kit/settings.json', '.claude\settings.json', '.claude\settings.course.json'),
    @('kit/hooks/protect-files.sh', '.claude\hooks\protect-files.sh', '.claude\hooks\protect-files.course.sh')
  )

  # Download everything first, so a failed download writes nothing. Bytes are kept as they are (LF stays LF).
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $web = New-Object Net.WebClient
  $bodies = @()
  foreach ($f in $files) {
    try { $bodies += , $web.DownloadData("$base/$($f[0])") }
    catch { Write-Host "Stopped: could not download $base/$($f[0])"; return }
  }

  $written = @(); $kept = @(); $course = 'coding.md'
  for ($i = 0; $i -lt $files.Count; $i++) {
    $name = $files[$i][1]; $alt = $files[$i][2]
    if (Test-Path -LiteralPath (Join-Path $here $name)) {
      if (Test-Path -LiteralPath (Join-Path $here $alt)) { $kept += "$name and $alt"; continue }
      $name = $alt
    }
    $path = Join-Path $here $name
    [void](New-Item -ItemType Directory -Force -Path (Split-Path $path -Parent))
    # CreateNew refuses to replace a file, even one that appeared a moment ago.
    $out = [IO.File]::Open($path, [IO.FileMode]::CreateNew)
    try { $out.Write($bodies[$i], 0, $bodies[$i].Length) } finally { $out.Close() }
    $written += $name
    if ($name -eq 'coding.course.md') { $course = $name }
  }

  Write-Host ''
  Write-Host "Added to ${here}:"
  if ($written.Count -eq 0) { Write-Host '  nothing new' }
  foreach ($n in $written) { Write-Host "  + $n" }
  foreach ($n in $kept) { Write-Host "  = kept as they were: $n" }
  if ($written -contains 'CLAUDE.course.md') { Write-Host 'You already had a CLAUDE.md. Copy what you want from CLAUDE.course.md into it.' }
  if ($written -contains '.claude\settings.course.json') { Write-Host 'You already had .claude\settings.json. Merge .claude\settings.course.json into it by hand.' }
  if (-not (Get-Command jq -ErrorAction SilentlyContinue)) { Write-Host 'The protect-files hook needs jq. Install it: winget install jqlang.jq' }
  Write-Host ''
  Write-Host 'Next: open your agent in this folder and type:'
  Write-Host "  Read $course and take me through step 1 in this repo."
}
