/**
 * Modelo de la base de conocimiento que genera `generator/generate.ts`
 * (data/ddr-ng.json) y que consume el servidor MCP.
 */

export type Lang = 'en' | 'es';

/** Texto traducido. Si una clave no tiene traducción se guarda la clave tal cual. */
export type I18nText = Record<Lang, string>;

export type ElementType = 'component' | 'directive' | 'pipe' | 'service' | string;

export interface DocRow {
  name: string;
  component?: string;
  description?: I18nText;
  type?: string;
  required?: boolean;
  default?: string;
  values?: string;
}

export interface DocStyle {
  class: string;
  description: I18nText;
}

export interface DocTemplate {
  name: string;
  component?: string;
  description: I18nText;
}

export interface DocSlot {
  selector: string;
  description: I18nText;
}

export interface DocServiceMethod {
  name: string;
  description: I18nText;
}

export interface DocExample {
  title: I18nText;
  htmlCode?: string;
  tsCode?: string;
  cssCode?: string;
  /** Nombres de interfaces auxiliares (ver KnowledgeBase.sharedClasses). */
  classes: string[];
}

/** Miembro de la API extraído del código fuente de la librería. */
export interface ApiMember {
  kind: 'input' | 'model' | 'output' | 'contentChild' | 'contentChildren' | 'viewChild' | 'viewChildren' | 'property' | 'method';
  name: string;
  /** Alias público (input/output con `alias`). */
  alias?: string;
  type?: string;
  required?: boolean;
  default?: string;
  /** Valores posibles (inputs/models cuyo tipo es una unión de literales). */
  values?: string;
  /** Firma completa para métodos. */
  signature?: string;
  jsDoc?: string;
}

export interface ApiDeclaration {
  name: string;
  kind: 'component' | 'directive' | 'pipe' | 'service' | 'class' | 'interface' | 'type' | 'enum' | 'function' | 'const';
  entryPoint: string;
  file: string;
  /** Selector (componentes/directivas) o nombre (pipes). */
  selector?: string;
  pipeName?: string;
  exportAs?: string;
  /** Texto de la declaración (interfaces, tipos, funciones, constantes cortas). */
  source?: string;
  members?: ApiMember[];
  jsDoc?: string;
}

export interface EntryPoint {
  /** p. ej. `ddr-ng/components/button`. */
  path: string;
  /** Carpeta relativa a projects/ddr-ng-lib. */
  folder: string;
  exports: string[];
}

export interface DocElement {
  /** Ruta de la documentación, p. ej. `ddr-button`. */
  id: string;
  title: string;
  type: ElementType;
  /** Categoría del menú lateral (p. ej. "Form"). */
  category?: I18nText;
  url: string;
  description: I18nText;
  /** Declaración principal de la librería (clase). */
  className?: string;
  selector?: string;
  pipeName?: string;
  importPath?: string;
  /** Todas las declaraciones de la librería relacionadas (clase principal y subcomponentes). */
  relatedDeclarations: string[];
  inputs: DocRow[];
  inputsOutputs: DocRow[];
  outputs: DocRow[];
  params: DocRow[];
  translations: DocRow[];
  templates: DocTemplate[];
  slots: DocSlot[];
  styles: DocStyle[];
  service?: { name: string; methods: DocServiceMethod[] };
  examples: DocExample[];
}

export interface Guide {
  id: string;
  title: string;
  url: string;
  /** Contenido en Markdown. */
  content: I18nText;
}

export interface ChangelogEntry {
  version: string;
  /** Lista Markdown de cambios. */
  changes: I18nText;
}

export interface ThemeVariable {
  name: string;
  value: string;
  section?: string;
}

export interface Theme {
  name: string;
  stylesPath: string;
  variables: ThemeVariable[];
}

export interface KnowledgeBase {
  library: {
    name: string;
    version: string;
    description: string;
    homepage: string;
    repository: string;
    angularVersion: string;
    peerDependencies: Record<string, string>;
    dependencies: Record<string, string>;
  };
  generatedAt: string;
  elements: DocElement[];
  guides: Guide[];
  entryPoints: EntryPoint[];
  declarations: ApiDeclaration[];
  sharedClasses: Record<string, string>;
  themes: Theme[];
  versions: string[];
  changelog: ChangelogEntry[];
}
