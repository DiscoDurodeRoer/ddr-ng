import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { provideAnimations } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrButtonSplitComponent } from 'ddr-ng/components/button-split';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTableComponent } from './ddr-table.component';
import { DdrCheckboxBinaryComponent } from 'ddr-ng/components/checkbox-binary';
import { DdrNestedPropertyPipe } from 'ddr-ng/pipes/nested-property';
import { DdrTableItem } from './bean/ddr-table-item';
import { DdrAction } from 'ddr-ng/models';
import { DdrPaginatorComponent } from 'ddr-ng/paginator';

describe('DdrTableComponent', () => {
    let fixture: ComponentFixture<DdrTableComponent<{
        rowNumber: number;
    }>>;
    let component: DdrTableComponent<{
        rowNumber: number;
    }>;
    let ddrConstantsService: DdrConstantsService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                CommonModule,
                DdrPaginatorComponent,
                DdrCheckboxBinaryComponent,
                DdrButtonSplitComponent,
                DdrTranslatePipe,
                DdrTableComponent,
                DdrNestedPropertyPipe
            ],
            providers: [
                provideAnimations()
            ]
        }).compileComponents();

        ddrConstantsService = TestBed.inject(DdrConstantsService);
        fixture = TestBed.createComponent(DdrTableComponent<{
            rowNumber: number;
        }>);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('cols', [
            { label: '', property: 'rowNumber' },
        ]);
        const actions = [
            { label: '', value: 'SAVE' }
        ];
        const items = [
            { rowNumber: 1 },
            { rowNumber: 2 },
            { rowNumber: 3 },
            { rowNumber: 4 },
            { rowNumber: 5 },
            { rowNumber: 6 },
            { rowNumber: 7 },
            { rowNumber: 8 },
            { rowNumber: 9 },
            { rowNumber: 10 },
            { rowNumber: 11 },
            { rowNumber: 12 },
            { rowNumber: 13 },
            { rowNumber: 14 },
            { rowNumber: 15 },
            { rowNumber: 16 },
            { rowNumber: 17 },
            { rowNumber: 18 },
            { rowNumber: 19 },
            { rowNumber: 20 },
        ];
        const itemsEx: DdrTableItem<{
            rowNumber: number;
        }>[] = [];
        items.forEach(item => {
            itemsEx.push({
                actions,
                item
            });
        });
        fixture.componentRef.setInput('items', itemsEx);
    });

    it('should select element', () => {
        fixture.detectChanges();

        let firstRow = fixture.debugElement.query(By.css('tbody .ddr-table__table--body-row:first-child'));
        vi.spyOn(component.selectItem, "emit");
        firstRow.triggerEventHandler('click', {
            target: firstRow.nativeElement
        });
        fixture.detectChanges();
        const returnItem: DdrTableItem<{
            rowNumber: number;
        }> = {
            item: { rowNumber: 1 },
            actions: [
                { label: '', value: 'SAVE' }
            ]
        };
        expect(component.selectItem.emit, 'El evento selectItem debe lanzarse').toHaveBeenCalledWith({ ...returnItem });
    });

    it('should not select element', () => {
        fixture.componentRef.setInput('canSelectItems', false);
        fixture.detectChanges();

        let firstRow = fixture.debugElement.query(By.css('tbody .ddr-table__table--body-row:first-child'));
        vi.spyOn(component.selectItem, "emit");
        firstRow.triggerEventHandler('click', {
            target: firstRow.nativeElement
        });
        fixture.detectChanges();

        expect(component.selectItem.emit, 'El evento selectItem debe lanzarse').not.toHaveBeenCalled();
    });

    it('should select an action', () => {
        fixture.componentRef.setInput('showActions', true);
        fixture.detectChanges();

        let splitButton = fixture.debugElement.query(By.css('tbody .ddr-table__table--body-row:first-child .ddr-table__table--body-row--actions ddr-button-split'));
        let splitButtonComponent: DdrButtonSplitComponent<string> = splitButton.componentInstance;
        vi.spyOn(component.selectAction, "emit");
        splitButtonComponent.sendAction({ label: '', value: 'SAVE' });
        fixture.detectChanges();
        const returnedAction: DdrAction<{
            rowNumber: number;
        }> = {
            item: { rowNumber: 1 },
            index: 0,
            value: 'SAVE',
            label: ''
        };
        expect(component.selectAction.emit, 'El evento selectAction debe lanzarse').toHaveBeenCalledWith({ ...returnedAction });
    });

    it('shouldn`t select an action', () => {
        fixture.componentRef.setInput('showActions', false);
        fixture.detectChanges();

        let splitButton = fixture.debugElement.query(By.css('tbody .ddr-table__table--body-row:first-child .ddr-table__table--body-row--actions ddr-button-split'));
        expect(splitButton).toBeNull();
    });

    it('should has a specific numbers of columns', () => {
        fixture.detectChanges();

        let columns = fixture.debugElement.queryAll(By.css('.ddr-table__table--header-row th'));
        expect(columns.length).toBe(1);

        fixture.componentRef.setInput('showActions', true);
        fixture.detectChanges();

        columns = fixture.debugElement.queryAll(By.css('.ddr-table__table--header-row th'));
        expect(columns.length).toBe(2);

        fixture.componentRef.setInput('multiple', true);
        fixture.detectChanges();

        columns = fixture.debugElement.queryAll(By.css('.ddr-table__table--header-row th'));
        expect(columns.length).toBe(3);
    });

    it('should change number rows', () => {
        fixture.detectChanges();

        const paginatorComponent: DdrPaginatorComponent = fixture.debugElement.query(By.directive(DdrPaginatorComponent)).componentInstance;

        let rows = fixture.debugElement.queryAll(By.css('tr.ddr-table__table--body-row'));
        expect(rows.length).toBe(10);
        expect(component.rows()).toBe(10);

        paginatorComponent.changePageSize.emit(25);
        fixture.detectChanges();
        rows = fixture.debugElement.queryAll(By.css('tr.ddr-table__table--body-row'));
        expect(rows.length).toBe(20);
        expect(component.rows()).toBe(25);

        paginatorComponent.changePageSize.emit(50);
        fixture.detectChanges();
        rows = fixture.debugElement.queryAll(By.css('tr.ddr-table__table--body-row'));
        expect(rows.length).toBe(20);
        expect(component.rows()).toBe(50);
    });

    it('should paginate on the server with totalItems', () => {
        // items es la página que devuelve el servidor: no se recorta
        fixture.componentRef.setInput('items', component.items().slice(0, 10));
        fixture.componentRef.setInput('totalItems', 95);
        fixture.componentRef.setInput('page', 3);
        fixture.detectChanges();

        const paginator: DdrPaginatorComponent = fixture.debugElement.query(By.directive(DdrPaginatorComponent)).componentInstance;
        expect(paginator.totalItems(), 'El paginador recibe totalItems').toBe(95);
        expect(paginator.totalPages(), 'Debe haber 10 páginas').toBe(10);
        expect(fixture.nativeElement.querySelector('.ddr-paginator__buttons'), 'Debe mostrarse la paginación').not.toBeNull();

        const rows = fixture.debugElement.queryAll(By.css('tr.ddr-table__table--body-row'));
        expect(rows.length, 'En la página 3 se muestran los items recibidos').toBe(10);
    });

    it('should show the first page with startPageZero', () => {
        fixture.componentRef.setInput('startPageZero', true);
        fixture.componentRef.setInput('page', 0);
        fixture.detectChanges();

        const rows = fixture.debugElement.queryAll(By.css('tr.ddr-table__table--body-row'));
        expect(rows.length, 'Se muestra una página').toBe(10);
        expect(rows[0].nativeElement.textContent.trim(), 'La página 0 muestra el primer item').toBe('1');
        expect(component.pageItems(), 'Internamente es la página 1').toBe(1);
    });

    it('should emit changePage with previous and next', () => {
        const pages: number[] = [];
        component.changePage.subscribe(page => pages.push(page));
        fixture.detectChanges();

        const paginator: DdrPaginatorComponent = fixture.debugElement.query(By.directive(DdrPaginatorComponent)).componentInstance;
        paginator.nextPage();
        fixture.detectChanges();
        paginator.previousPage();
        fixture.detectChanges();

        expect(pages, 'Debe emitirse changePage al navegar').toEqual([2, 1]);
        expect(component.pageTable(), 'Vuelve a la página 1').toBe(1);
    });

    it('should select multiple items', () => {
        fixture.componentRef.setInput('multiple', true);
        fixture.detectChanges();


        vi.spyOn(component.selectMultipleItem, "emit");

        let checkbox = fixture.debugElement.query(By.css('tr.ddr-table__table--body-row:nth-child(1) td.ddr-table__table--body-row--checkbox ddr-checkbox-binary'));
        let checkboxComponent: DdrCheckboxBinaryComponent = checkbox.componentInstance;

        checkboxComponent.onClick([null]);
        fixture.detectChanges();

        expect(component.selectMultipleItem.emit, 'Debe lanzar el evento selectMultipleItem').toHaveBeenCalledWith([{ rowNumber: 1 }]);
        checkbox = fixture.debugElement.query(By.css('tr.ddr-table__table--body-row:nth-child(5) td.ddr-table__table--body-row--checkbox ddr-checkbox-binary'));
        checkboxComponent = checkbox.componentInstance;

        checkboxComponent.onClick([null]);
        fixture.detectChanges();

        expect(component.selectMultipleItem.emit, 'Debe lanzar el evento selectMultipleItem').toHaveBeenCalledWith([{ rowNumber: 1 }, { rowNumber: 5 }]);
        checkbox = fixture.debugElement.query(By.css('tr.ddr-table__table--body-row:nth-child(7) td.ddr-table__table--body-row--checkbox ddr-checkbox-binary'));
        checkboxComponent = checkbox.componentInstance;

        checkboxComponent.onClick([null]);
        fixture.detectChanges();

        expect(component.selectMultipleItem.emit, 'Debe lanzar el evento selectMultipleItem').toHaveBeenCalledWith([{ rowNumber: 1 }, { rowNumber: 5 }, { rowNumber: 7 }]);

    });

    it('should select all items', () => {
        fixture.componentRef.setInput('multiple', true);
        fixture.detectChanges();


        vi.spyOn(component.selectMultipleItem, "emit");

        let checkbox = fixture.debugElement.query(By.css('.ddr-table__table--header-row--checkbox ddr-checkbox-binary'));
        let checkboxComponent: DdrCheckboxBinaryComponent = checkbox.componentInstance;

        checkboxComponent.onClick([null]);
        fixture.detectChanges();

        expect(component.selectMultipleItem.emit, 'Debe lanzar el evento selectMultipleItem').toHaveBeenCalledWith([
            { rowNumber: 1 },
            { rowNumber: 2 },
            { rowNumber: 3 },
            { rowNumber: 4 },
            { rowNumber: 5 },
            { rowNumber: 6 },
            { rowNumber: 7 },
            { rowNumber: 8 },
            { rowNumber: 9 },
            { rowNumber: 10 },
            { rowNumber: 11 },
            { rowNumber: 12 },
            { rowNumber: 13 },
            { rowNumber: 14 },
            { rowNumber: 15 },
            { rowNumber: 16 },
            { rowNumber: 17 },
            { rowNumber: 18 },
            { rowNumber: 19 },
            { rowNumber: 20 },
        ]);

        checkboxComponent.onClick([]);
        fixture.detectChanges();

        expect(component.selectMultipleItem.emit, 'Debe lanzar el evento selectMultipleItem').toHaveBeenCalledWith([]);

    });

    it('should sort items', () => {
        fixture.componentRef.setInput('allowSort', true);
        fixture.componentRef.setInput('cols', [
            { label: '', property: 'rowNumber', sortable: true },
        ]);
        fixture.detectChanges();

        vi.spyOn(component.sort, "emit");

        let iconSort = fixture.debugElement.query(By.css('.ddr-table__table--header-cell:nth-child(1) .ddr-table__table--header-cell--sort'));
        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.ASCENDING }]);

        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.DESCENDING }]);

        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.NO_SORT }]);

    });

    it('should sort items (initial status)', () => {
        fixture.componentRef.setInput('allowSort', true);
        fixture.componentRef.setInput('cols', [
            { label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.ASCENDING },
        ]);
        fixture.detectChanges();

        vi.spyOn(component.sort, "emit");

        let iconSort = fixture.debugElement.query(By.css('.ddr-table__table--header-cell:nth-child(1) .ddr-table__table--header-cell--sort'));
        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.DESCENDING }]);

        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.NO_SORT }]);

        iconSort.triggerEventHandler("click");
        fixture.detectChanges();

        expect(component.sort.emit, 'Debe lanzar el evento sort').toHaveBeenCalledWith([{ label: '', property: 'rowNumber', sortable: true, modeSort: ddrConstantsService.MODE_SORT.ASCENDING }]);
    });

    it('should sort multiple items', () => {
        fixture.componentRef.setInput('allowSort', true);
        fixture.componentRef.setInput('multipleSort', true);
        fixture.componentRef.setInput('cols', [
            { label: 'Name', property: 'name', sortable: true },
            { label: 'Surname', property: 'surname', sortable: true },
        ]);
        fixture.detectChanges();

        vi.spyOn(component.sort, 'emit');

        const iconsSort = fixture.debugElement.queryAll(
            By.css('.ddr-table__table--header-cell--sort')
        );

        iconsSort[0].triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.sort.emit).toHaveBeenCalledWith([
            {
                label: 'Name',
                property: 'name',
                sortable: true,
                modeSort: ddrConstantsService.MODE_SORT.ASCENDING
            }
        ]);

        iconsSort[1].triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.sort.emit).toHaveBeenCalledWith([
            {
                label: 'Name',
                property: 'name',
                sortable: true,
                modeSort: ddrConstantsService.MODE_SORT.ASCENDING
            },
            {
                label: 'Surname',
                property: 'surname',
                sortable: true,
                modeSort: ddrConstantsService.MODE_SORT.ASCENDING
            }
        ]);
    });

});
