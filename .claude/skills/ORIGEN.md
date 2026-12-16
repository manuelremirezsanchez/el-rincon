# Skills instaladas en El Rincón (14/12/2026)

Copiadas tal cual de sus repositorios públicos, después de leerlas (no se conectan a internet).

| Skill | De dónde viene | Versión (commit) | Licencia |
|---|---|---|---|
| frontend-design | github.com/anthropics/skills | c82f95bc9d46711013adb11f692bcd915f559ce0 | LICENSE.txt (Apache 2.0) |
| web-design-guidelines | github.com/vercel-labs/agent-skills | 18e8440f8e9eebe072fe1617bf19af957e942a97 | MIT (según su README) |
| unslop-anything | github.com/erkamyaman/unslop-anything | 4b92c16f9dc1684e6bb8b903aac52324cbf6ae62 | MIT (LICENSE) |

Importante: las reglas de CLAUDE.md (sencillez para mayores, nada que se mueva, botones grandes) mandan sobre lo que digan estas skills.

## Añadidas el 14/12/2026 (las pidió Manuel)
- **impeccable**: github.com/pbakaus/impeccable, commit 5b481ccf91eb73792ba2ed14db8706139c2d8def, licencia Apache 2.0 (LICENSE.txt). Copiados solo SKILL.md y reference/ de plugin/skills/impeccable. **No se copian** scripts/ (lanzador de un programa compilado), agents/ ni hooks (se ejecutarían solos al abrir cada sesión). La skill sabe trabajar sin ellos («Launcher unavailable»).
- **accessibility-general**: github.com/mgifford/accessibility-skills, commit 52a0f4d29db9aed87766e7e4daa0ecdf9cce2310, carpeta skills/ACCESSIBILITY-general (SKILL.md y SYNC.md), licencia AGPL-3.0 (LICENSE.txt). Las skills de temas a las que remite (contraste, lenguaje sencillo…) no están copiadas.

## Spec Kit (16/12/2026, lo pidió Manuel)
- **speckit-*** (9 skills) y la carpeta `.specify/`: github.com/github/spec-kit, specify-cli 1.5.2.dev0, instalado con `specify init --here --force --integration claude --script ps`.
- Usa guiones de PowerShell (`.specify/scripts/powershell/`), pensados para Windows. En la nube de Claude (Linux) no hay PowerShell, así que esos guiones no se pueden ejecutar allí.
- Licencia MIT (proyecto de GitHub).
