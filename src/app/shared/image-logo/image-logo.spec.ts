import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageLogo } from './image-logo';

describe('ImageLogo', () => {
  let component: ImageLogo;
  let fixture: ComponentFixture<ImageLogo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageLogo],
    }).compileComponents();

    fixture = TestBed.createComponent(ImageLogo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply default size, colors and radius', () => {
    expect(component.containerStyle()).toEqual({
      width: '48px',
      height: '48px',
      'background-color': 'transparent',
      'border-radius': '0px',
    });
    expect(component.maskStyle()).toEqual({
      'background-color': '#ffffff',
      'mask-image': 'url("/images/logo.png")',
      '-webkit-mask-image': 'url("/images/logo.png")',
    });
  });

  it('should render the logo mask with the image from public', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const container = root.querySelector('.image-logo-container') as HTMLElement;
    const mask = root.querySelector('.image-logo-mask') as HTMLElement;

    expect(container.style.width).toBe('48px');
    expect(container.style.height).toBe('48px');
    expect(mask.style.getPropertyValue('mask-image')).toContain('/images/logo.png');
  });
});
