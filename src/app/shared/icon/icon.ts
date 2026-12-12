import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconName } from './icon.types';
import { ICON_PATHS } from './icon.config';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly color = input('currentColor');
  readonly path = computed(() => ICON_PATHS[this.name()]);
}
