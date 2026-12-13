import { DdrTableItem } from "ddr-ng"

export interface DocumentationInput {
  name: string
  component?: string
  description: string
  type: string
  required: boolean
  default?: string
  values?: string
}

export interface DocumentationParam {
  name: string
  description: string
  type: string
  required: boolean
  default?: string
  values?: string
}

export interface DocumentationOutput {
  name: string
  component?: string
  description: string
  type: string
}

export interface DocumentationTranslation {
  name: string
  description: string
}

export interface DocumentationService {
  name: string
  methods: DdrTableItem<DocumentationServiceMethod>[]
}

export interface DocumentationServiceMethod {
  name: string
  description: string
}

export interface DocumentationTemplate {
  name: string
  component?: string
  description: string
}

export interface DocumentationSlot {
  selector: string
  description: string
}

export interface DocumentationClass {
  htmlCode: string
}

export interface DocumentationStyle {
  class: string
  description: string
}

/**
 * Característica de accesibilidad del elemento: atributo ARIA, rol, tecla, input... (`feature`)
 * y qué hace (`description`, clave de traducción).
 */
export interface DocumentationAccessibility {
  feature: string
  description: string
}

export interface DocumentationExample {
  /**
   * Ruta (relativa a src/app/showcase y sin extensión) del componente del ejemplo.
   * Si se indica, el código HTML, TS y SCSS se lee de sus ficheros .html, .ts y .scss.
   * Los campos htmlCode, tsCode y cssCode, si se rellenan, tienen prioridad.
   */
  source?: string
  htmlCode?: string
  cssCode?: string
  tsCode?: string
  name?: string;
  classes?: DocumentationClass[]
}

export interface DocumentationProvider {
  name: string
  description: string
  type?: string
  required?: boolean
  default?: string
  values?: string
}

/**
 * Inputs y outputs generados del código de la librería (public/data/api.json, generado por
 * projects/ddr-ng-mcp/src/generator/api.ts con npm run generate-api).
 *
 * - Los `input()` van a la tabla de inputs y los `model()` a la de inputs/outputs.
 * - Las entradas de `inputs`/`inputsOutputs`/`outputs` sobrescriben campos de la fila generada con el
 *   mismo `name` (y `component`, si se indica), o se añaden si no existe; `hidden: true` la quita.
 */
export interface DocumentationApi {
  /**
   * Selector(es) del elemento en api.json. Por defecto, el `component` del showcase.
   * Con varios (componente y subcomponentes), cada fila indica su componente en la columna `component`.
   */
  selector?: string | string[]
  inputs?: DocumentationApiOverride<DocumentationInput>[]
  inputsOutputs?: DocumentationApiOverride<DocumentationInput>[]
  outputs?: DocumentationApiOverride<DocumentationOutput>[]
}

export type DocumentationApiOverride<T> = Partial<T> & { name: string, hidden?: boolean }

export interface Documentation {

  /** Si se indica, las tablas de inputs y outputs se generan del código (ignora `inputs` y `outputs`). */
  api?: DocumentationApi

  htmlCode?: string
  cssCode?: string
  tsCode?: string


  examples?: DocumentationExample[]
  inputs?: DdrTableItem<DocumentationInput>[]
  params?: DdrTableItem<DocumentationParam>[]
  inputsOutputs?: DdrTableItem<DocumentationInput>[]
  outputs?: DdrTableItem<DocumentationOutput>[]
  translations?: DdrTableItem<DocumentationTranslation>[]
  templates?: DdrTableItem<DocumentationTemplate>[]
  slots?: DdrTableItem<DocumentationSlot>[]
  service?: DocumentationService
  styles?: DdrTableItem<DocumentationStyle>[]
  /** Si tiene filas, se muestra la pestaña de accesibilidad. */
  accessibility?: DdrTableItem<DocumentationAccessibility>[]
}

export const CLASSES: Record<string, DocumentationClass> = {
  'DdrTableCol': {
    htmlCode: `
export interface DdrTableCol {
    property: string
    label: string
    tooltip?: string
    modeSort?: DdrTableModeSort
    sortable?: boolean
}`
  },
  'DdrTableItem': {
    htmlCode: `
export interface DdrTableItem<T> {
    item: T
    actions?: DdrAction<T>[]
    index?: number
    selected?: boolean
}`
  },
  'DdrAction': {
    htmlCode: `
export interface DdrAction<T> {
  label: string
  value?: string
  icon?: string
  img?: string
  item?: T
  index?: number
}`
  },
  'DdrTreeNode': {
    htmlCode: `
export interface DdrTreeNode<T> {
  name: string
  icon?: string
  open?: boolean
  children?: DdrTreeNode<T>[]
  data?: T
  actions?: DdrAction<T>[]
}`
  },
  'DdrButton': {
    htmlCode: `
import { DdrIconPositionButton } from "ddr-ng/types";

export interface DdrButton {
    text?: string;
    icon?: string;
    tooltipText?: string;
    disabled?: boolean
    iconPosition?: DdrIconPositionButton
}`
  },
  'DdrButtonSelectable': {
    htmlCode: `export interface DdrButtonSelectable extends DdrButton {
    value: string
}`
  },
  'DdrFileHandle': {
    htmlCode: `
import { SafeUrl } from "@angular/platform-browser";

export interface DdrFileHandle {
    file: File,
    url: SafeUrl
}`
  },
  'DdrAvailability': {
    htmlCode: `
export interface DdrAvailability {
    dayweek: number;
    startHour: string;
    endHour: string;
}`
  },
  'DdrBusyRange': {
    htmlCode: `
export interface DdrBusyRange {
    startDate: Date | string;
    endDate: Date | string;
}`
  },
  'DdrBlockedRange': {
    htmlCode: `
export interface DdrBlockedRange extends DdrBusyRange {
    reason?: string;
}`
  },
  'DdrSlot': {
    htmlCode: `
export interface DdrSlot {
    id: number;
    dayweek: number;
    date?: Date;
    startHour: string;
    endHour: string;
    status: DdrSlotStatus;
    reason?: string;
    repeatWeekly?: boolean;
}`
  },
  'DdrSelectItem': {
    htmlCode: `
export interface DdrSelectItem<T> {
    label: string;
    value: T;
    selected?: boolean;
    disabled?: boolean;
}`
  },
  'ProgrammingLanguage': {
    htmlCode: `
export interface ProgrammingLanguage {
  name: string;
}`
  },
  'PersonTable': {
    htmlCode: `
export interface Person {
  name: string;
  surname: string;
  age: number;
  weight: number
  documentation?: { nif: string }
}`
  },
  'PersonStep': {
    htmlCode: `
export interface Person {
  name: string;
  age: number;
}`
  },
  'DdrAuth': {
    htmlCode: `
export interface DdrAuth {
  username: string;
  password: string;
  remember?: boolean;
}`
  },
  'DdrRegister': {
    htmlCode: `
export interface DdrRegister {
  username: string;
  password: string;
}`
  },
  'TreeData': {
    htmlCode: `export interface TreeData {
    value: string
}`,
  }
}