# Contrato del pack

**Qué es un pack.** Una biblioteca de ayudas para implementar una tecnología o una metodología:
reglas con gate, rulesets, patrones, constructores, troubleshooting. Está disponible para quien la
necesite; no se instala en todos los proyectos. Se juzga por **corrección, encontrabilidad y
honestidad de sus gates**, nunca por popularidad.

**La biblioteca es congelada.** Un pack no evoluciona por costumbre: se lee tal cual está. Un
proyecto declara en su `.akuri/01-tech-stack/stack.yaml` los dos o tres packs que necesita
(`packs: [{id, version}]`); la biblioteca entera no se instala ni se recorre. Un pack sin uso no
genera deuda: la calidad se mide sobre los packs que un proyecto sí declara.

**`packs.yaml` es generado.** `tools/build-packs-index.py` lo deriva de cada `pack.yaml`; editarlo
a mano es un fallo. K05 compara catálogo y packs en ambas direcciones.

**Qué es este documento.** El contrato que todo pack cumple. Sin él, cada pack inventa su vocabulario
y la biblioteca deja de ser una biblioteca: es un archivo con 19 criterios distintos.

---

## 1. Identidad

| Campo | Regla |
|---|---|
| `pack` | **id único global**, kebab-case (`^[a-z][a-z0-9]*(-[a-z0-9]+)*$`), estable: renombrarlo es un cambio incompatible |
| `technology` | faceta, **no** identidad: varios packs pueden compartirla |
| `aliases` | nombres anteriores o de conveniencia (`nestjs` → `nest`); no puede colisionar con otro `pack` |
| `family` + `exclusive` | familia de variantes estructurales; dos miembros `exclusive: true` no se componen |
| `version` | versión del pack; la declara el pack, no el catálogo |

**Id ≠ tecnología por defecto.** Cuando exista una segunda forma de hacer lo mismo, el id debe
distinguirla (`nest-hexagonal`), no reutilizar `nest`.

Ids genéricos (`design`, `documentation`, `methodologies`, `next`, `data`, `general`) son un **aviso**, no un fallo: solo se renombra cuando el id **miente** sobre el contenido (p. ej. `methodologies` para un catálogo que es solo el general).

## 2. Manifiesto

**Obligatorias (7):** `schemaVersion`, `pack`, `technology`, `version`, `kind`, `description`, `barrel`.

**Opcionales declaradas (lista cerrada):** `rulesets`, `patterns`, `constructors`,
`constructor-<name>`, `troubleshooting`, `mcp`, `design-language`, `rules-engine`,
`product-version`, `language-version`, `aliases`, `family`, `variant`, `exclusive`, `includes`.

Una clave fuera de esta lista **no es válida**: se declara aquí primero.

**El manifiesto es YAML de un solo documento.** Sin `---` final. Sin `: ` sin comillas dentro de un
escalar (usar `>-`). Esto no es estilo: un consumidor YAML falla y el motor tuvo que escribir un
parser de líneas para sobrevivirlo.

## 3. Núcleo por `kind`

| Kind | Directorios obligatorios | Contenido mínimo |
|---|---|---|
| `technology`, `language` | `rules/`, `rulesets/` | al menos una regla con gate |
| `documentation` | `01-language/`, `rules/`, `rulesets/`, `tools/` | doc-types + normas + gates |
| `methodology` | al menos uno de `rules/`, `constructors/`, o un catálogo de patrones declarado | el catálogo declarado |

El directorio `tools/` es un **índice opcional** del pack: los gates viven junto a su regla (`rules/<id>/deterministic/`). Exigirlo donde no aporta es estructura decorativa.

**Capas opcionales declaradas:** `01-principles/`, `02-mechanisms/`, `03-patterns/`,
`99-references/`, `examples/`, `tests/`, `mcp/`. Cualquier otra carpeta de primer nivel es
vocabulario nuevo y debe declararse aquí.

## 4. Barrel

`barrel.yaml` (o el archivo que declare `barrel:`) es **YAML** y expone al menos uno de `tools`,
`rules`, `rulesets`. Toda ruta declarada resuelve. Un barrel en Markdown no es un barrel.

## 5. Reglas y rulesets

- Toda regla (`rules/**/*.md`) declara `gate:` y el gate resuelve.
- Todo ruleset declara `rules:` con ids que existen en su pack.
- Una regla con gate **no puede prometer más de lo que el gate comprueba**; si el gate es parcial,
  la regla lo dice.
- Toda regla con gate tiene al menos un fixture que lo ejecuta. Un gate sin fixture no está demostrado.

## 6. Encontrabilidad

Todo `.md` del pack es alcanzable desde `barrel.yaml`, el `README.md` del pack o otro documento del
mismo pack. **Huérfano = no encontrable**, no «no usado»: un pack es una biblioteca y sus libros
deben estar en el índice.

## 7. Una copia por variante

El mismo `rule-id` no vive en dos packs componibles. Si dos packs lo comparten:

- es la **misma** variante → una copia y un puntero (`includes:`), o
- son **variantes distintas** → declararlo con `family` + `exclusive` y aceptar que no se componen.

## 8. Composición

Un proyecto compone packs en `.akuri/01-tech-stack` con lista ordenada
(`packs: [{id, version}]`). Dos packs de la misma `family` con `exclusive: true` componen un
**error**. Un `rule-id` duplicado entre packs componibles es **error**, salvo `overrides:`.

El motor no compone un pack no declarado: `resolve-context`/`select-context`/`plan-context`
fallan si la tecnología usada resuelve a un pack que el proyecto no declara, o si la versión
declarada no coincide con la del catálogo. `check-stack` (expuesto como `oma_stack`) valida la
declaración completa.

## 9. Gate

`tools/check-packs.py` valida este contrato.

| Código | Comprueba | Sección |
|---|---|---|
| K01 | manifiesto YAML de un solo documento | 2 |
| K02 | claves obligatorias | 2 |
| K03 | sin claves fuera de la lista cerrada | 2 |
| K04 | id kebab-case, único, no genérico | 1 |
| K05 | coherencia con el catálogo `packs.yaml` | 1 |
| K06 | barrel YAML con secciones | 4 |
| K07 | rutas del barrel resuelven | 4 |
| K08 | toda regla declara `gate:` y resuelve | 5 |
| K09 | los rulesets referencian reglas existentes | 5 |
| K10 | núcleo de directorios por `kind` (sin exigir `tools/`) | 3 |
| K11 | encontrabilidad (WARN; falla con `--strict`) | 6 |
| K12 | `rule-id` duplicado entre packs | 7 |
| K15 | Toda regla con gate tiene al menos un fixture que lo ejecuta. Un gate sin fixture no está demostrado. (WARN siempre, también con `--strict`, hasta el 100 % de cobertura) | 5 |

Sin PASS de este gate, la biblioteca no es una biblioteca: es una colección.

## 10. Las metodologías son referencia, no artefacto componible

Una metodología (MVC, hexagonal, capas) es **conceptual y agnóstica**. Un gate, en cambio, nunca es
conceptual: para comprobar algo tiene que leer archivos de una tecnología concreta.

Caso decisivo, medido: el pack `mvc` se declara «language-neutral by contract», pero su gate
`mvc-thin-controller` busca `->query(`, `new PDO` y `Config\Database` y usa `--ext .php`. Es decir:
solo detecta PHP; frente a Prisma pasa sin ver nada.

| Objeto | Naturaleza | ¿Componible? | ¿Tiene gate? |
|---|---|---|---|
| Metodología | concepto | **no** | **no** |
| Implementación (regla concreta) | tecnología + patrón | sí | sí |

**Una metodología vive aparte, como referencia para construir packs.** No se compone en un proyecto,
no se audita y no se le inventan criterios. Guía al autor del pack y explica por qué existe una regla.

**El enlace es una cita, no una composición.** La regla concreta declara:

```yaml
basis: methodologies/general/architecture-patterns/structural/hexagonal.md
```

Ruta relativa a la raíz de `akuri-packs/`. Si un pack no puede citar su base, probablemente no la tiene.

**Regla consecuente.** Si una regla solo puede comprobarse con una tecnología, pertenece al pack de esa
tecnología. Un pack `methodology` con gates atados a una herramienta está mal clasificado: o el gate se
vuelve neutral, o la regla se muda.

**Prohibido:** un pack `methodology` cuyos gates dependan de una herramienta; un `basis` que no exista.

## 10.1 Gates de esta sección

| Código | Comprueba |
|---|---|
| K13 | todo `basis:` declarado en una regla resuelve a un archivo existente (relativo a la raíz de packs) |
| K14 | **aviso**: un pack `methodology` cuyos checkers contienen marcadores de tecnología (`.php`, `.ts`, `.tsx`, `PDO`, `@nestjs`, `prisma`, `angular`, `react`, `flutter`) |
