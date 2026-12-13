import {
  Component,
  ViewEncapsulation,
  inject,
  OnDestroy,
  OnInit,
  input,
  output,
  InputSignal,
  OutputEmitterRef,
  WritableSignal,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DdrDetailService } from './services/ddr-detail.service';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrOrientationDetail, DdrPositionDetail } from 'ddr-ng/types';

@Component({
  selector: 'ddr-detail',
  templateUrl: './ddr-detail.component.html',
  styleUrl: './ddr-detail.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet],
})
export class DdrDetailComponent implements OnInit, OnDestroy {
  
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  public readonly ddrDetailService: DdrDetailService = inject(DdrDetailService);

  readonly id: InputSignal<string> = input.required<string>();
  readonly position: InputSignal<DdrPositionDetail> =
    input<DdrPositionDetail>(this.constants.ORIENTATION.RIGHT);
  readonly orientation: InputSignal<DdrOrientationDetail> =
    input<DdrOrientationDetail>(this.constants.ORIENTATION.RIGHT);

  readonly close: OutputEmitterRef<boolean> = output<boolean>();

  public show: WritableSignal<boolean> = signal<boolean>(false);

  ngOnInit(): void {
    this.ddrDetailService.add(this);
  }

  closeDetail() {
    this.show.set(false);
    setTimeout(() => {
      this.close.emit(true);
    }, 600);
  }

  ngOnDestroy(): void {
    this.ddrDetailService.remove(this.id());
  }
}
