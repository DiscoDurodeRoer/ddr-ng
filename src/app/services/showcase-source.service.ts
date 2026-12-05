import { Service } from '@angular/core';

export interface ShowcaseSource {
  html?: string
  ts?: string
  scss?: string
}

/**
 * Lee el código fuente de los ejemplos de la documentación.
 * Los ficheros de src/app/showcase/**\/showcases se copian como assets en /showcase-src (ver angular.json).
 */
@Service()
export class ShowcaseSourceService {

  private readonly cache = new Map<string, Promise<ShowcaseSource>>();

  load(source: string): Promise<ShowcaseSource> {
    let result = this.cache.get(source);
    if (!result) {
      result = Promise.all([
        this.read(`${source}.html`),
        this.read(`${source}.ts`),
        this.read(`${source}.scss`),
      ]).then(([html, ts, scss]) => ({ html, ts, scss }));
      this.cache.set(source, result);
    }
    return result;
  }

  private async read(file: string): Promise<string | undefined> {
    try {
      const response = await fetch(`/showcase-src/${file}`, { cache: 'no-store' });
      if (!response.ok) {
        return undefined;
      }
      const text = await response.text();
      // Si el fichero no existe, el servidor puede devolver el index.html de la app
      if (/^\s*<!doctype html/i.test(text)) {
        return undefined;
      }
      return text.trimEnd();
    } catch {
      return undefined;
    }
  }
}
