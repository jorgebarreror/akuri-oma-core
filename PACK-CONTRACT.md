# Contrato del pack

## 0. Filosofía

**Para qué existe un pack.** Para **consistencia**: que en un desarrollo se sigan siempre las mismas
reglas. La consistencia no es que todos usen NestJS; es que todos usen **el mismo NestJS**.

**Qué es un pack.** Una **decisión congelada y verificable sobre cómo se hace un dominio**: fija una
variante concreta de uso de una tecnología (o de una práctica, o de un medio), la expresa como reglas
con gate, selección por contexto y construcción, y se declara por referencia para que todo el
desarrollo aplique esa variante y ninguna otra.

**El pack no enseña la tecnología; fija la variante y detecta la deriva.** Cómo funciona NestJS lo
sabe el modelo o un skill; el pack dice *cuál NestJS* y comprueba que no se cambie.

**Cuatro niveles.**

```
Tecnología   NestJS                    → la sabe el modelo / el skill
Familia      nest                      → el sustrato; agrupa variantes
Pack         nest-oma                  → la decisión; se congela y se declara
Proyecto     .akuri/01-tech-stack      → elige UNA variante + reglas locales
```

Una misma tecnología admite varias variantes incompatibles: `nest-classic`, `nest-oma`
(hexagonal por módulo, la forma Akuri-OMA usada por invesnetwork y sidel) y
`nest-hexagonal-global` (hexagonal en todo el backend).
Son packs distintos, de la misma familia, excluyentes entre sí.

**Sin default.** El sistema no elige una variante por su cuenta. Si un proyecto usa una tecnología
cuya familia tiene variantes y no ha declarado ninguna, el motor **se detiene y exige la
declaración**; no inventa, no hereda y no aplica una variante “recomendada”.

**Muchas variantes, una sola declarada.** Una familia puede tener tantas variantes como formas reales
de hacer el sustrato. Lo que importa es **detectarla, declararla y usarla siempre igual**; si la
variante no existe todavía, se construye. La biblioteca está abierta a variantes nuevas; cada versión
publicada es inmutable. El ciclo completo está en §13.

**Congelado y versionado.** Una versión publicada no se modifica: cambiarla es publicar otra versión.
“Congelado” describe la versión, no impide que el pack evolucione.

**Base y variantes.** Las reglas neutrales (nombres, estructura común) viven una sola vez en un pack
base no seleccionable (`selectable: false`); las variantes las incorporan con `includes:`. Un proyecto
nunca declara el base.

**Qué no es un pack.**

| Es | No es |
|---|---|
| Biblioteca de referencia, pasiva | Framework ni dependencia del código del producto |
| Contrato + enforcement + construcción | Repo de documentación ni template para copiar |
| Global, versionado, congelado | El `.akuri/` del proyecto (local, mutable, específico) |
| Leído por el engine | MCP server, plugin de runtime o decisor |
| Un nivel de conocimiento | Un nivel de autoridad (A1/A2/A3) |

**Precedencia.** A1 gobierna; el pack implementa; el proyecto declara y añade. Un pack no puede
contradecir A1 ni debilitar una directiva. Un proyecto puede añadir reglas o `overridear` una del pack
de forma explícita y registrada; nunca en silencio.

---

## 1. Identidad

| Campo | Regla |
|---|---|
| `pack` | **id único global de la variante**, kebab-case (`^[a-z][a-z0-9]*(-[a-z0-9]+)*$`), estable: renombrarlo es un cambio incompatible |
| `technology` | sustrato que la variante usa (`nest`, `angular`, `git`); **no** es la identidad |
| `family` | agrupa variantes del mismo sustrato (`nest`); **obligatoria** |
| `variant` | nombre legible de la variante (`classic`, `oma`, `hexagonal-global`) |
| `selectable` | `false` en packs base o de referencia; un proyecto nunca los declara. Por defecto `true` |
| `aliases` | nombres del **sustrato/familia** (`nestjs` → `nest`), no de la variante; no colisionan con otro `pack` ni con otra familia |
| `family` + `exclusive` | dos miembros `exclusive: true` de la misma familia **no se componen** |
| `version` | versión de la variante; la declara el pack, no el catálogo |

**El id nombra la variante, no la tecnología.** `nest` como id es una advertencia: con una sola forma
de hacerlo puede ser tolerado, pero en cuanto exista una segunda variante el id debe distinguirla.

## 2. Manifiesto

**Obligatorias (8):** `schemaVersion`, `pack`, `technology`, `family`, `version`, `kind`,
`description`, `barrel`.

**Opcionales declaradas (lista cerrada):** `variant`, `selectable`, `includes`, `drift`,
`rulesets`, `patterns`, `constructors`, `constructor-<name>`, `troubleshooting`, `mcp`,
`design-language`, `rules-engine`, `product-version`, `language-version`, `aliases`, `exclusive`.

Una clave fuera de esta lista **no es válida**: se declara aquí primero.

**El manifiesto es YAML de un solo documento.** Sin `---` final. Sin `: ` sin comillas dentro de un
escalar (usar `>-`).

**`includes`.** Lista de ids de packs base cuyos **rules, constructores y patrones** se incorporan
por referencia. Un pack incluido debe existir, ser `selectable: false` y pertenecer a la misma
`family`. El motor recorre la cadena (variante → base) al componer; nada se duplica.

**`drift`.** Lista de variantes de la misma familia que este pack **rechaza**. Es la declaración
explícita de la deriva que sus gates deben detectar; `check-packs` la valida como metadato (K18,
aviso).

## 3. Núcleo por `kind`

| Kind | Directorios obligatorios | Contenido mínimo |
|---|---|---|
| `technology`, `language` | `rules/`, `rulesets/` | al menos una regla con gate |
| `documentation` | `01-language/`, `rules/`, `rulesets/`, `tools/` | doc-types + normas + gates |
| `methodology` | al menos uno de `rules/`, `constructors/`, o un catálogo de patrones declarado | el catálogo declarado |

El directorio `tools/` es un **índice opcional** del pack: los gates viven junto a su regla
(`rules/<id>/deterministic/`). Exigirlo donde no aporta es estructura decorativa.

**Capas opcionales declaradas:** `01-principles/`, `02-mechanisms/`, `03-patterns/`,
`99-references/`, `examples/`, `tests/`, `mcp/`. Cualquier otra carpeta de primer nivel es
vocabulario nuevo y debe declararse aquí.

## 4. Barrel

`barrel.yaml` (o el archivo que declare `barrel:`) es **YAML** y expone al menos uno de `tools`,
`rules`, `rulesets`. Toda ruta declarada resuelve. Un barrel en Markdown no es un barrel.

## 5. Reglas y rulesets

- Toda regla (`rules/**/*.md`) declara `gate:` y el gate resuelve.
- Todo ruleset declara `rules:` con ids que existen en su pack o en un pack incluido.
- Una regla con gate **no puede prometer más de lo que el gate comprueba**; si el gate es parcial,
  la regla lo dice.
- Toda regla con gate tiene al menos un fixture que lo ejecuta. Un gate sin fixture no está
  demostrado.
- **Anti-deriva.** Todo pack seleccionable con variantes hermanas debe tener al menos una regla de
  categoría `drift` cuyo gate falle ante la forma de otra variante. Sin ella, el pack no fija nada:
  solo describe.

## 6. Encontrabilidad

Todo `.md` del pack es alcanzable desde `barrel.yaml`, el `README.md` del pack o otro documento del
mismo pack. **Huérfano = no encontrable**, no «no usado»: un pack es una biblioteca y sus libros
deben estar en el índice.

## 7. Una copia por variante

El mismo `rule-id` no vive en dos packs de la **misma familia**: una copia en el base y
`includes:` en las variantes. Entre **familias distintas** es deuda declarada (aviso K12)
hasta extraer un base compartido; no se considera una variante.

## 8. Composición y selección

Un proyecto declara en `.akuri/01-tech-stack/stack.yaml` los packs que usa, con lista ordenada:

```yaml
packs:
  - {id: nest-oma, version: 1.0.0}
  - {id: prisma, version: 1.0.0}
```

Reglas de selección:

1. **Una variante por familia.** El proyecto declara **exactamente un** pack seleccionable por
   `family` que use.
2. **Sin default.** Si una tecnología usada pertenece a una familia con variantes y el proyecto no
   declaró ninguna, el motor **falla** y exige la declaración; no elige, no hereda, no aplica un
   valor recomendado.
3. **Excluyentes.** Dos packs `exclusive: true` de la misma familia en la misma declaración son un
   error.
4. **Base no se declara.** Un pack con `selectable: false` no puede aparecer en `packs:`; se incorpora
   por `includes:`.
5. **Versión pinneada.** Un pack declarado con una versión distinta a la del catálogo es un error;
   no se actualiza en silencio.
6. **El motor no compone un pack no declarado.** `resolve-context`/`select-context`/`plan-context`
   fallan si la tecnología usada resuelve a una familia sin variante declarada, o a un pack no
   declarado.

La resolución es en dos pasos: **tecnología/alias → familia → variante declarada por el proyecto**; la composición sigue la cadena de `includes` (reglas, constructores y patrones).
`check-stack` (expuesto como `oma_stack`) valida la declaración completa.

## 9. Versionado

- **Semver por pack.** Cada variante versiona sola; la familia no tiene versión.
- **Una versión actual por id** en la biblioteca empaquetada. El catálogo indexa `id → path/version`.
- **Release inmutable.** Publicar un cambio exige subir la versión; una versión publicada no se toca.
- **Pin explícito.** El proyecto fija `{id, version}`; una diferencia con el catálogo es un error de
  migración (S02), nunca una actualización silenciosa.
- **Coexistencia de versiones**: permitida por el contrato (el catálogo puede indexar `id@version`
  cuando haga falta), no usada aún; se introducirá solo cuando dos proyectos necesiten versiones
  distintas de la misma variante.

## 10. Gate

`tools/check-packs.py` valida este contrato.

| Código | Comprueba | Sección |
|---|---|---|
| K01 | manifiesto YAML de un solo documento | 2 |
| K02 | claves obligatorias presentes | 2 |
| K03 | sin claves fuera de la lista cerrada | 2 |
| K04 | id kebab-case, único, no genérico | 1 |
| K05 | coherencia con el catálogo `packs.yaml` (en ambas direcciones) | 1 |
| K06 | barrel YAML con secciones | 4 |
| K07 | rutas del barrel resuelven | 4 |
| K08 | toda regla declara `gate:` y resuelve | 5 |
| K09 | los rulesets referencian reglas existentes (incluye los `includes`) | 5 |
| K10 | núcleo de directorios por `kind` (sin exigir `tools/`) | 3 |
| K11 | encontrabilidad (WARN; falla con `--strict`) | 6 |
| K12 | `rule-id` duplicado entre packs de la misma familia (entre familias: aviso) | 7 |
| K13 | todo `basis` resuelve | 10 |
| K14 | aviso: pack `methodology` con gates atados a una tecnología | 10 |
| K15 | toda regla con gate tiene fixture (WARN hasta el 100 %) | 5 |
| K16 | coherencia base/variante: `family`, `variant`, `selectable`, `includes` válidos | 1-2 |
| K17 | coherencia de familia: alias únicos; un `includes` de la misma familia debe ser un base no seleccionable (entre familias se permite para compartir reglas) | 1-2 |
| K18 | aviso: todo pack seleccionable de una familia con hermanas declara `drift` y una regla `drift` | 5 |

Sin PASS de este gate, la biblioteca no es una biblioteca: es una colección.

## 11. Gate de la declaración del proyecto

`check-stack` valida que la declaración del proyecto sea un contrato:

| Código | Comprueba |
|---|---|
| S00 | el proyecto está registrado y su `.akuri` existe |
| S01 | `01-tech-stack/stack.yaml` existe y declara `packs` |
| S02 | cada pack declarado existe en el catálogo y la versión coincide |
| S03 | toda tecnología de instancia que resuelve a una familia está declarada |
| S04 | ningún pack se declara dos veces |
| S05 | exactamente una variante seleccionable por familia |
| S06 | ningún pack `selectable: false` aparece en `packs:` |
| S07 | ninguna familia con variantes queda sin declarar (sin default) |

## 12. Las metodologías son referencia, no artefacto componible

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


## 13. Ciclo de vida de una variante

Una variante no nace solo por diseño: se **detecta** en el código, se **declara** y se **usa**; si no
existe, se **construye**.

### 13.1 Detectar

- Lee la forma real: estructura de carpetas, forma de los módulos, imports, decoradores, capas,
  nombres y límites.
- Produce un **perfil observado**: variante candidata, evidencia (rutas), zonas mixtas y desviaciones.
- **No decide: propone.** La detección es probabilística; la confirmación es humana.
- Si el código **mezcla estilos**, lo reporta. El navigator decide si el híbrido es el estilo querido
  (se declara como variante nueva) o un accidente (se elige una variante y se migra).

### 13.2 Declarar

- El proyecto declara **exactamente una variante por familia** en `01-tech-stack/stack.yaml`.
- **Sin default**: si falta, el motor se detiene y exige la declaración.
- La declaración fija variante y versión; no se cambia en silencio.

### 13.3 Usar consistentemente

- Los gates de la variante se ejecutan en `create/audit/fix`.
- Las reglas de categoría `drift` detectan la forma de las otras variantes conocidas.
- Una excepción puntual es una regla local registrada, no un cambio de variante.

### 13.4 Construir si no existe

Si la variante detectada o decidida no está en la biblioteca, se construye un pack:

1. id de la variante + `family` + `technology` + `variant` + `exclusive` + `drift`;
2. reglas neutrales en un base no seleccionable, incorporadas con `includes` (sin duplicar);
3. reglas con gate, al menos una por invariante, y una regla de categoría `drift`;
4. ruleset por tipo de artefacto; constructores/how-tos si el pack construye;
5. fixtures que prueben cada gate y la detección de deriva;
6. `check-packs` PASS (K01-K18).

El **builder determinista** crea el esqueleto válido; la **skill** guía la extracción socrática de las
reglas desde el código o desde la decisión. El pack no se publica hasta que sus gates demuestren lo
que declara. Una variante publicada se congela y evoluciona con nuevas versiones.

### 13.5 Greenfield y brownfield

- **Greenfield:** decidir → declarar → construir/usar.
- **Brownfield:** detectar → (adoptar el híbrido como variante nueva | normalizar a una existente) →
  declarar → auditar y migrar.
