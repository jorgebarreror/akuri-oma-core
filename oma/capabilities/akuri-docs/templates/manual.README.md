# {{TITLE}} — {{PROJECT}}

## Control del documento

| Campo | Valor |
|---|---|
| Documento | {{TITLE}} {{PROJECT}} |
| Edición | **{{EDITION}}** |
| Versión documentada | **{{APP}}** |
| Fecha de actualización | {{DATE}} |
| Audiencia | {{AUDIENCE}} |
| Estado | Vigente |

## Índice

| Capítulo | Archivo |
|---|---|
| 1 | [Título del capítulo](md/01-capitulo.md) |

## Estructura

```
md/     fuente Markdown (capítulos)
img/    capturas de la edición
pdf/    PDF publicado
scripts/ captura y generación de PDF
```

## Generar

```bash
node manuals/latest/{{MANUAL}}/scripts/generate-pdf.mjs
```

## Reglas

1. La fuente única es `md/`.
2. Un cambio funcional abre una edición nueva.
3. Una errata se corrige sin cambiar la edición.
4. El PDF y el portal se regeneran; no se editan a mano.
