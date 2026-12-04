import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrAction } from 'ddr-ng/models';
import { DdrTreeComponent } from './ddr-tree.component';
import { DdrTreeNode } from './bean/ddr-tree-node';

interface Item {
  id: number;
}

const buildNodes = (): DdrTreeNode<Item>[] => [
  {
    name: 'Raíz',
    icon: 'bi bi-folder',
    data: { id: 1 },
    actions: [{ label: 'Editar', icon: 'bi bi-pencil' }],
    children: [
      { name: 'Hijo 1', data: { id: 2 }, actions: [{ label: 'Borrar', icon: 'bi bi-trash' }] },
      { name: 'Hijo 2', data: { id: 3 }, children: [{ name: 'Nieto', data: { id: 4 } }] },
    ],
  },
  { name: 'Hoja', data: { id: 5 } },
];

@Component({
  imports: [DdrTreeComponent],
  template: `
    <ddr-tree
      [nodes]="nodes()"
      [open]="open()"
      [border]="border()"
      [canClick]="canClick()"
      [showIconArrow]="showIconArrow()"
      [actionsOnlyLeafs]="actionsOnlyLeafs()"
      [transparent]="transparent()"
      [labelNoData]="labelNoData()"
      (clickNode)="clicked.push($event)"
      (selectAction)="actions.push($event)" />
  `,
})
class TreeHostComponent {
  readonly nodes = signal<DdrTreeNode<Item>[]>(buildNodes());
  readonly open = signal<boolean>(false);
  readonly border = signal<boolean>(false);
  readonly canClick = signal<boolean>(true);
  readonly showIconArrow = signal<boolean>(true);
  readonly actionsOnlyLeafs = signal<boolean>(false);
  readonly transparent = signal<boolean>(false);
  readonly labelNoData = signal<string | undefined>(undefined);
  readonly clicked: Item[] = [];
  readonly actions: DdrAction<Item>[] = [];
}

@Component({
  imports: [DdrTreeComponent],
  template: `
    <ddr-tree [nodes]="nodes" [open]="true">
      <ng-template #templateNode let-item="item">
        <span class="custom-node">#{{ item.id }}</span>
      </ng-template>
    </ddr-tree>
  `,
})
class TreeTemplateHostComponent {
  readonly nodes = buildNodes();
}

// Mismo uso que la página de changelog: [open]="true" fijo y nodos filtrados desde fuera
@Component({
  imports: [DdrTreeComponent],
  template: `<ddr-tree [border]="true" [open]="true" [nodes]="nodes()" />`,
})
class TreeOpenAllHostComponent {
  readonly nodes = signal<DdrTreeNode<Item>[]>([
    {
      name: 'Versión 2',
      data: { id: 10 },
      children: [
        {
          name: 'Cambios 2',
          data: { id: 11 },
          children: [{ name: 'Cambio 2.1', data: { id: 12 }, children: [{ name: 'Detalle 2.1', data: { id: 13 } }] }],
        },
      ],
    },
    {
      name: 'Versión 1',
      data: { id: 20 },
      children: [{ name: 'Cambios 1', data: { id: 21 }, children: [{ name: 'Cambio 1.1', data: { id: 22 } }] }],
    },
  ]);
}

describe('DdrTreeComponent', () => {
  let fixture: ComponentFixture<TreeHostComponent>;
  let host: TreeHostComponent;

  const query = (selector: string): HTMLElement | null => fixture.nativeElement.querySelector(selector);
  const queryAll = (selector: string): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll(selector));
  const nodeTexts = () => queryAll('.ddr-tree__container__node__content__text').map((n) => n.textContent?.trim());
  const nodeByName = (name: string): HTMLElement | undefined =>
    queryAll('.ddr-tree__container').find(
      (c) => c.querySelector('.ddr-tree__container__node__content__text')?.textContent?.trim() == name,
    );
  const click = (element: Element | null | undefined) => {
    (element as HTMLElement | null | undefined)?.click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, TreeHostComponent, TreeTemplateHostComponent, TreeOpenAllHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(TreeHostComponent);
    host = fixture.componentInstance;
  });

  describe('render', () => {
    it('should render the root nodes closed by default', () => {
      fixture.detectChanges();

      expect(query('.ddr-tree'), 'Debe pintar el contenedor').not.toBeNull();
      expect(nodeTexts(), 'Solo deben verse los nodos raíz').toEqual(['Raíz', 'Hoja']);
      expect(query('ddr-tree ddr-tree'), 'No debe pintar árboles hijos').toBeNull();
      expect(query('.ddr-tree__no-data'), 'No debe mostrar el mensaje sin datos').toBeNull();
    });

    it('should show the no data message when nodes is empty', () => {
      host.nodes.set([]);
      fixture.detectChanges();

      expect(query('.ddr-tree__no-data')?.textContent?.trim(), 'Debe mostrar la clave por defecto').toBe(
        'tree.no.data',
      );
      expect(query('.ddr-tree__container'), 'No debe pintar nodos').toBeNull();
    });

    it('should show a custom no data label', () => {
      host.nodes.set([]);
      host.labelNoData.set('Sin elementos');
      fixture.detectChanges();

      expect(query('.ddr-tree__no-data')?.textContent?.trim(), 'Debe mostrar la etiqueta personalizada').toBe(
        'Sin elementos',
      );
    });

    it('should render the arrow only for nodes with children', () => {
      fixture.detectChanges();

      expect(nodeByName('Raíz')?.querySelector('.bi-chevron-right'), 'La raíz debe tener flecha').not.toBeNull();
      expect(nodeByName('Hoja')?.querySelector('.bi-chevron-right'), 'La hoja no debe tener flecha').toBeNull();
      expect(
        nodeByName('Hoja')?.querySelector('.ddr-tree__container__node__content--full-width'),
        'La hoja ocupa todo el ancho',
      ).not.toBeNull();
    });

    it('should render the node icon', () => {
      fixture.detectChanges();

      expect(nodeByName('Raíz')?.querySelector('i.bi-folder'), 'Debe pintar el icono del nodo').not.toBeNull();
    });
  });

  describe('inputs', () => {
    it('should hide the arrow when showIconArrow is false', () => {
      host.showIconArrow.set(false);
      fixture.detectChanges();

      expect(query('.bi-chevron-right'), 'No debe haber flechas').toBeNull();
    });

    it('should apply border and transparent classes', () => {
      fixture.detectChanges();
      expect(query('.ddr-tree__container__node.border'), 'Sin borde por defecto').toBeNull();
      expect(query('.ddr-tree--transparent'), 'No transparente por defecto').toBeNull();

      host.border.set(true);
      host.transparent.set(true);
      fixture.detectChanges();

      expect(queryAll('.ddr-tree__container__node.border').length, 'Todos los nodos deben tener borde').toBe(2);
      expect(query('.ddr-tree--transparent'), 'Debe ser transparente').not.toBeNull();
    });

    it('should open all nodes recursively when open is true', () => {
      host.open.set(true);
      fixture.detectChanges();

      expect(nodeTexts(), 'Deben verse todos los nodos').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Nieto', 'Hoja']);
      expect(nodeByName('Raíz')?.querySelector('.bi-chevron-down'), 'La flecha debe apuntar abajo').not.toBeNull();
    });

    it('should expand every level of the tree with a fixed open input (changelog usage)', () => {
      const openFixture = TestBed.createComponent(TreeOpenAllHostComponent);
      openFixture.detectChanges();
      const texts = () =>
        Array.from(openFixture.nativeElement.querySelectorAll('.ddr-tree__container__node__content__text')).map((n) =>
          (n as HTMLElement).textContent?.trim(),
        );

      expect(texts(), 'Deben verse todos los niveles').toEqual([
        'Versión 2',
        'Cambios 2',
        'Cambio 2.1',
        'Detalle 2.1',
        'Versión 1',
        'Cambios 1',
        'Cambio 1.1',
      ]);
      expect(
        openFixture.nativeElement.querySelector('.bi-chevron-right'),
        'Ninguna flecha debe apuntar a la derecha',
      ).toBeNull();

      const openHost = openFixture.componentInstance;
      openHost.nodes.update((nodes) => nodes.filter((n) => n.name == 'Versión 1'));
      openFixture.detectChanges();

      expect(texts(), 'Al filtrar deben seguir abiertos todos los niveles').toEqual([
        'Versión 1',
        'Cambios 1',
        'Cambio 1.1',
      ]);
    });

    it('should propagate border and transparent to nested trees', () => {
      host.open.set(true);
      host.border.set(true);
      host.transparent.set(true);
      fixture.detectChanges();

      expect(queryAll('.ddr-tree__container__node.border').length, 'Todos los nodos deben tener borde').toBe(5);
      expect(queryAll('.ddr-tree--transparent').length, 'Todos los árboles deben ser transparentes').toBe(3);
    });

    it('should close all nodes when open changes to false', () => {
      host.open.set(true);
      fixture.detectChanges();

      host.open.set(false);
      fixture.detectChanges();

      expect(nodeTexts(), 'Solo deben verse los nodos raíz').toEqual(['Raíz', 'Hoja']);
    });

    it('should mark nodes as clickable only when canClick is true', () => {
      fixture.detectChanges();
      expect(queryAll('.ddr-tree__container.cursor-pointer').length, 'Debe tener cursor pointer').toBe(2);

      host.canClick.set(false);
      fixture.detectChanges();
      expect(query('.ddr-tree__container.cursor-pointer'), 'No debe tener cursor pointer').toBeNull();
    });
  });

  describe('interaction', () => {
    it('should toggle the node when clicking the arrow without emitting clickNode', () => {
      fixture.detectChanges();

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));

      expect(nodeTexts(), 'Debe abrir los hijos').toEqual(expect.arrayContaining(['Raíz', 'Hijo 1', 'Hijo 2', 'Hoja']));
      expect(nodeByName('Raíz')?.querySelector('.bi-chevron-down'), 'La flecha debe apuntar abajo').not.toBeNull();
      expect(host.clicked, 'No debe emitir clickNode').toEqual([]);

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));
      expect(nodeTexts(), 'Debe cerrar los hijos').toEqual(['Raíz', 'Hoja']);
    });

    it('should emit clickNode and open the children when clicking a node', () => {
      fixture.detectChanges();

      click(nodeByName('Raíz'));

      expect(host.clicked, 'Debe emitir el data del nodo').toEqual([{ id: 1 }]);
      expect(nodeTexts(), 'Debe abrir los hijos').toEqual(expect.arrayContaining(['Raíz', 'Hijo 1', 'Hijo 2', 'Hoja']));
    });

    it('should expand only the first level when opening a node', () => {
      fixture.detectChanges();

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));

      expect(nodeTexts(), 'Solo deben verse los hijos directos').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Hoja']);
      expect(nodeByName('Hijo 2')?.querySelector('.bi-chevron-right'), 'El hijo debe seguir cerrado').not.toBeNull();
    });

    it('should keep the open state of each child when collapsing and expanding its parent', () => {
      fixture.detectChanges();

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));
      click(nodeByName('Hijo 2')?.querySelector('.ddr-tree__container__node__content__icon'));
      expect(nodeTexts(), 'Debe abrir el nieto').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Nieto', 'Hoja']);

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));
      expect(nodeTexts(), 'Debe cerrar la raíz').toEqual(['Raíz', 'Hoja']);

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));
      expect(nodeTexts(), 'Hijo 2 debe recordar que estaba abierto').toEqual([
        'Raíz',
        'Hijo 1',
        'Hijo 2',
        'Nieto',
        'Hoja',
      ]);
    });

    it('should expand only the first level after closing and reopening a fully opened tree', () => {
      host.open.set(true);
      fixture.detectChanges();
      host.open.set(false);
      fixture.detectChanges();

      click(nodeByName('Raíz'));

      expect(nodeTexts(), 'Solo deben verse los hijos directos').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Hoja']);
    });

    it('should emit clickNode for a leaf node', () => {
      fixture.detectChanges();

      click(nodeByName('Hoja'));

      expect(host.clicked, 'Debe emitir el data de la hoja').toEqual([{ id: 5 }]);
    });

    it('should bubble clickNode from nested nodes only once', () => {
      host.open.set(true);
      fixture.detectChanges();

      click(nodeByName('Nieto'));

      expect(host.clicked, 'Debe emitir solo el data del nieto').toEqual([{ id: 4 }]);
      expect(nodeTexts(), 'No debe cerrar los padres').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Nieto', 'Hoja']);
    });

    it('should not emit nor toggle when canClick is false', () => {
      host.canClick.set(false);
      fixture.detectChanges();

      click(nodeByName('Raíz'));

      expect(host.clicked, 'No debe emitir clickNode').toEqual([]);
      expect(nodeTexts(), 'No debe abrir los hijos').toEqual(['Raíz', 'Hoja']);
    });

    it('should still toggle with the arrow when canClick is false', () => {
      host.canClick.set(false);
      fixture.detectChanges();

      click(nodeByName('Raíz')?.querySelector('.ddr-tree__container__node__content__icon'));

      expect(nodeTexts(), 'La flecha debe abrir los hijos').toEqual(
        expect.arrayContaining(['Raíz', 'Hijo 1', 'Hijo 2', 'Hoja']),
      );
    });
  });

  describe('actions', () => {
    it('should render a button split only for nodes with actions', () => {
      host.open.set(true);
      fixture.detectChanges();

      expect(nodeByName('Raíz')?.querySelector(':scope > .ddr-tree__container__node ddr-button-split')).not.toBeNull();
      expect(nodeByName('Hijo 1')?.querySelector('ddr-button-split'), 'Hijo 1 tiene acciones').not.toBeNull();
      expect(nodeByName('Hoja')?.querySelector('ddr-button-split'), 'La hoja no tiene acciones').toBeNull();
      expect(queryAll('ddr-button-split').length, 'Debe haber 2 botones de acciones').toBe(2);
    });

    it('should render actions only on leafs when actionsOnlyLeafs is true', () => {
      host.open.set(true);
      host.actionsOnlyLeafs.set(true);
      fixture.detectChanges();

      expect(queryAll('ddr-button-split').length, 'Solo la hoja Hijo 1 debe tener acciones').toBe(1);
      expect(nodeByName('Hijo 1')?.querySelector('ddr-button-split')).not.toBeNull();
    });

    it('should emit selectAction with the node data as item', () => {
      host.open.set(true);
      fixture.detectChanges();

      click(nodeByName('Hijo 1')?.querySelector('ddr-button-split button'));

      expect(host.actions.length, 'Debe emitir selectAction').toBe(1);
      expect(host.actions[0].label, 'Debe emitir la acción pulsada').toBe('Borrar');
      expect(host.actions[0].item, 'El item debe ser el data del nodo hijo').toEqual({ id: 2 });
    });

    it('should not emit clickNode nor toggle the node when clicking an action', () => {
      fixture.detectChanges();

      click(nodeByName('Raíz')?.querySelector('ddr-button-split button'));

      expect(host.actions.length, 'Debe emitir selectAction').toBe(1);
      expect(host.clicked, 'No debe emitir clickNode').toEqual([]);
      expect(nodeTexts(), 'No debe abrir el nodo').toEqual(['Raíz', 'Hoja']);
    });

    it('should not emit clickNode nor close the parents when clicking an action of a nested node', () => {
      host.open.set(true);
      fixture.detectChanges();

      click(nodeByName('Hijo 1')?.querySelector('ddr-button-split button'));

      expect(host.actions.map((a) => a.item), 'Debe emitir selectAction con el data del hijo').toEqual([{ id: 2 }]);
      expect(host.clicked, 'No debe emitir clickNode').toEqual([]);
      expect(nodeTexts(), 'No debe cerrar la raíz').toEqual(['Raíz', 'Hijo 1', 'Hijo 2', 'Nieto', 'Hoja']);
    });
  });

  describe('templateNode', () => {
    it('should render the custom template for every node, including nested ones', () => {
      const templateFixture = TestBed.createComponent(TreeTemplateHostComponent);
      templateFixture.detectChanges();

      const custom = Array.from(
        templateFixture.nativeElement.querySelectorAll('.ddr-tree__container__node__content__custom .custom-node'),
      ).map((n) => (n as HTMLElement).textContent?.trim());

      expect(custom, 'Debe pintar la plantilla con el item de cada nodo').toEqual(['#1', '#2', '#3', '#4', '#5']);
    });

    it('should not render custom content without template', () => {
      fixture.detectChanges();

      expect(query('.custom-node'), 'No debe haber contenido personalizado').toBeNull();
    });
  });
});
