#!/usr/bin/env bash
# Fábrica de software com IA: adiciona os arquivos do curso ao projeto da pasta atual.
# Nunca sobrescreve nem apaga arquivo. Se o nome já existe, o arquivo novo fica ao lado.
# Leia antes de rodar: https://hdoria.github.io/fabrica-de-software-ia/setup.sh
set -eu

main() {
  local base="${ASF_BASE:-https://hdoria.github.io/fabrica-de-software-ia}"
  base="${base%/}"
  local here
  here="$(pwd -P)"

  if [ "$here" = "/" ] || [ "$here" = "$(cd "$HOME" && pwd -P)" ]; then
    echo "Parei: rode isto dentro da pasta do seu projeto, não em $here." >&2
    exit 1
  fi
  command -v curl >/dev/null 2>&1 || { echo "Parei: isto precisa do curl." >&2; exit 1; }
  if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "Aviso: esta pasta não é um repo git. O curso parte de um, então rode: git init"
  fi

  # arquivo no site | para onde vai | para onde vai se o nome já existe
  local files=(
    "coding.md|coding.md|coding.course.md"
    "kit/CLAUDE.md|CLAUDE.md|CLAUDE.course.md"
    "kit/settings.json|.claude/settings.json|.claude/settings.course.json"
    "kit/hooks/protect-files.sh|.claude/hooks/protect-files.sh|.claude/hooks/protect-files.course.sh"
  )

  # Baixa tudo antes, para que um download com falha não grave nada.
  local bodies=() entry src body
  for entry in "${files[@]}"; do
    src="${entry%%|*}"
    body="$(curl -fsSL "$base/$src")" || { echo "Parei: não consegui baixar $base/$src" >&2; exit 1; }
    bodies+=("$body")
  done

  set -o noclobber # ">" refuses to replace a file, even one that appeared a moment ago
  local written=() kept=() course="coding.md" i rest dest alt
  for i in "${!files[@]}"; do
    rest="${files[$i]#*|}"
    dest="${rest%%|*}"
    alt="${rest#*|}"
    if [ -e "$dest" ]; then
      if [ -e "$alt" ]; then kept+=("$dest and $alt"); continue; fi
      dest="$alt"
    fi
    mkdir -p "$(dirname "$dest")"
    printf '%s\n' "${bodies[$i]}" > "$dest"
    written+=("$dest")
    case "$dest" in
      coding.course.md) course="coding.course.md" ;;
      *.sh) chmod +x "$dest" ;;
    esac
  done

  echo
  echo "Adicionado em $here:"
  if [ "${#written[@]}" -eq 0 ]; then echo "  nada novo"; fi
  for dest in ${written[@]+"${written[@]}"}; do echo "  + $dest"; done
  for dest in ${kept[@]+"${kept[@]}"}; do echo "  = mantidos como estavam: $dest"; done
  for dest in ${written[@]+"${written[@]}"}; do
    case "$dest" in
      CLAUDE.course.md) echo "Você já tinha um CLAUDE.md. Copie para ele o que quiser do CLAUDE.course.md." ;;
      .claude/settings.course.json) echo "Você já tinha um .claude/settings.json. Junte o .claude/settings.course.json a ele na mão." ;;
    esac
  done
  command -v jq >/dev/null 2>&1 || echo "O hook protect-files precisa do jq. Instale (macOS: brew install jq, Linux: o gerenciador de pacotes da sua distro)."
  echo
  echo "Próximo passo: abra o seu agente nesta pasta e digite:"
  echo "  Leia o $course e me conduza pelo passo 1 neste repo."
}

main "$@"
