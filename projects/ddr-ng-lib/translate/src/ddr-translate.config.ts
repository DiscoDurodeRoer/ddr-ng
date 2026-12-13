import { DdrSelectItem } from "ddr-ng/models";

export interface DdrTranslateConfig {
  path: string;
  language?: string;
  availableLanguages?: DdrSelectItem<string>[]
}
