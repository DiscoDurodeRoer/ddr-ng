import {
  AfterViewInit,
  Component,
  inject,
} from '@angular/core';
import {
  DdrTableCol,
  DdrTableComponent,
  DdrTableItem
} from 'ddr-ng/components/table';
import {
  DdrTranslateService,
  DdrTranslatePipe
} from 'ddr-ng/translate';
import { DdrCardComponent } from 'ddr-ng/components/card';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrClipboardDirective } from 'ddr-ng/directives/clipboard';
import { DdrToastService } from 'ddr-ng/toast';
import { DocumentationProvider } from '../../showcase/base-showcase/bean/documentation';
declare var Prism: any;

@Component({
  selector: 'app-mcp',
  templateUrl: './mcp.component.html',
  styleUrl: './mcp.component.scss',
  imports: [
    DdrCardComponent,
    DdrButtonComponent,
    DdrTranslatePipe,
    DdrClipboardDirective,
    DdrTableComponent
  ],
  providers: [
    DdrToastService
  ],
})
export class McpComponent implements AfterViewInit {
  private ddrToastService: DdrToastService = inject(DdrToastService);
  private ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);

  public commandClaudeCode = 'claude mcp add ddr-ng -- npx -y ddr-ng-mcp';
  public commandClaudeCodeProject = 'claude mcp add --scope project ddr-ng -- npx -y ddr-ng-mcp';

  public colsTools: DdrTableCol[] = [
    {
      label: 'provider.name',
      property: 'name',
    },
    {
      label: 'provider.description',
      property: 'description',
    }
  ];

  public colsEnv: DdrTableCol[] = [
    {
      label: 'provider.name',
      property: 'name',
    },
    {
      label: 'provider.description',
      property: 'description',
    },
    {
      label: 'provider.default',
      property: 'default',
    },
    {
      label: 'provider.values',
      property: 'values',
    }
  ];

  public itemsTools: DdrTableItem<DocumentationProvider>[] = [
    { item: { name: 'ddr_overview', description: 'mcp.tool.overview' } },
    { item: { name: 'ddr_list_elements', description: 'mcp.tool.list.elements' } },
    { item: { name: 'ddr_get_element', description: 'mcp.tool.get.element' } },
    { item: { name: 'ddr_get_examples', description: 'mcp.tool.get.examples' } },
    { item: { name: 'ddr_search', description: 'mcp.tool.search' } },
    { item: { name: 'ddr_get_api', description: 'mcp.tool.get.api' } },
    { item: { name: 'ddr_get_guide', description: 'mcp.tool.get.guide' } },
    { item: { name: 'ddr_get_theme', description: 'mcp.tool.get.theme' } },
    { item: { name: 'ddr_get_changelog', description: 'mcp.tool.get.changelog' } },
  ];

  public itemsEnv: DdrTableItem<DocumentationProvider>[] = [
    {
      item: {
        name: 'DDR_NG_MCP_LANG',
        description: 'mcp.env.lang',
        default: 'en',
        values: `'en' | 'es'`
      }
    },
    {
      item: {
        name: 'DDR_NG_MCP_DATA',
        description: 'mcp.env.data',
        default: '-',
        values: 'string'
      }
    }
  ];

  ngAfterViewInit(): void {
    setTimeout(() => {
      Prism.highlightAll();
    });
  }

  copyText() {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('success'),
      this.ddrTranslateService.getTranslate('get.started.copy.text'),
    );
  }
}
