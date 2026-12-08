# Fábrica de software com IA: adiciona os arquivos do curso ao projeto da pasta atual.
# Nunca sobrescreve nem apaga arquivo. Se o nome já existe, o arquivo novo fica ao lado.
# Leia antes de rodar: https://hdoria.github.io/fabrica-de-software-ia/setup.ps1
& {
  $ErrorActionPreference = 'Stop'
  $base = if ($env:ASF_BASE) { $env:ASF_BASE.TrimEnd('/') } else { 'https://hdoria.github.io/fabrica-de-software-ia' }
  $loc = Get-Location
  $here = $loc.ProviderPath.TrimEnd('\')

  if ($loc.Provider.Name -ne 'FileSystem' -or $here -eq $HOME.TrimEnd('\') -or $here.Length -le 3) {
    Write-Host "Parei: rode isto dentro da pasta do seu projeto, não em $($loc.ProviderPath)."
    return
  }
  $dir = $here; $git = $false
  while ($dir) { if (Test-Path -LiteralPath (Join-Path $dir '.git')) { $git = $true; break }; $dir = Split-Path $dir -Parent }
  if (-not $git) { Write-Host 'Aviso: esta pasta não é um repo git. O curso parte de um, então rode: git init' }

  # file on the site, where it goes, where it goes if that name is taken
  $files = @(
    @('coding.md', 'coding.md', 'coding.course.md'),
    @('kit/CLAUDE.md', 'CLAUDE.md', 'CLAUDE.course.md'),
    @('kit/settings.json', '.claude\settings.json', '.claude\settings.course.json'),
    @('kit/hooks/protect-files.sh', '.claude\hooks\protect-files.sh', '.claude\hooks\protect-files.course.sh')
  )

  # Baixa tudo antes, para que um download com falha não grave nada. Bytes are kept as they are (LF stays LF).
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $web = New-Object Net.WebClient
  $bodies = @()
  foreach ($f in $files) {
    try { $bodies += , $web.DownloadData("$base/$($f[0])") }
    catch { Write-Host "Parei: não consegui baixar $base/$($f[0])"; return }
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
  Write-Host "Adicionado em ${here}:"
  if ($written.Count -eq 0) { Write-Host '  nada novo' }
  foreach ($n in $written) { Write-Host "  + $n" }
  foreach ($n in $kept) { Write-Host "  = mantidos como estavam: $n" }
  if ($written -contains 'CLAUDE.course.md') { Write-Host 'Você já tinha um CLAUDE.md. Copie para ele o que quiser do CLAUDE.course.md.' }
  if ($written -contains '.claude\settings.course.json') { Write-Host 'Você já tinha um .claude\settings.json. Junte o .claude\settings.course.json a ele na mão.' }
  if (-not (Get-Command jq -ErrorAction SilentlyContinue)) { Write-Host 'The protect-files hook needs jq. Install it: winget install jqlang.jq' }
  Write-Host ''
  Write-Host 'Próximo passo: abra o seu agente nesta pasta e digite:'
  Write-Host "  Leia o $course e me conduza pelo passo 1 neste repo."
}
