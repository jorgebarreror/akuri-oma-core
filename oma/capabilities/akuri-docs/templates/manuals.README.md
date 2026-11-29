# Manuales — {{PROJECT}}

Índice y política editorial de la documentación.

## Estructura

| Ruta | Contenido |
|---|---|
| `latest/usuario/` | Manual de usuario vigente |
| `latest/tecnico/` | Manual técnico vigente |
| `updates/` | Deltas por versión de la aplicación |
| `archive/` | Ediciones congeladas |
| `VERSIONS.md` | Matriz aplicación ↔ edición ↔ manual |

## Política editorial

1. `latest/` siempre describe la última versión publicada.
2. Un cambio funcional regenera el manual completo y abre edición.
3. Una errata se corrige en `latest/` y se registra en el `CHANGELOG`.
4. Los deltas viven en `updates/` y no sustituyen al manual.
5. Las ediciones congeladas se mueven a `archive/` y no se editan.
6. Todo PDF se genera desde `md/`; nunca se edita a mano.
7. Nada se publica sin `check-docs.py` en PASS.

## Cómo actualizar

```bash
node manuals/latest/<manual>/scripts/generate-pdf.mjs
python3 <capability>/tools/check-docs.py --repo . --build
python3 <capability>/tools/build-docs.py --repo .
```
