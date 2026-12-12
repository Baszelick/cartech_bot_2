import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-image-logo',
  imports: [],
  templateUrl: './image-logo.html',
  styleUrl: './image-logo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageLogo {
  readonly size = input<number | string>(48);

  readonly backgroundColor = input<string>('transparent');

  readonly imageColor = input<string>('#ffffff');

  readonly borderRadius = input<number | string>('0px');

  readonly imageSrc = '/images/logo.png';

  readonly containerStyle = computed(() => {
    const s = this.size();
    const sizePx = typeof s === 'number' ? `${s}px` : s;
    const br = this.borderRadius();
    const borderRadiusPx = typeof br === 'number' ? `${br}px` : br;

    return {
      width: sizePx,
      height: sizePx,
      'background-color': this.backgroundColor(),
      'border-radius': borderRadiusPx,
    };
  });

  readonly maskStyle = computed(() => ({
    'background-color': this.imageColor(),
    'mask-image': `url("${this.imageSrc}")`,
    '-webkit-mask-image': `url("${this.imageSrc}")`,
  }));
}
