import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
  let component: Icon;
  let fixture: ComponentFixture<Icon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Icon],
    }).compileComponents();

    fixture = TestBed.createComponent(Icon);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('name', 'home');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should resolve the icon path from the config', () => {
    expect(component.path()).toBe('/icons/home.svg');
  });

  it('should render the icon mask with size and path', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const el = (fixture.nativeElement as HTMLElement).querySelector('.app-icon') as HTMLElement;

    expect(el.style.width).toBe('20px');
    expect(el.style.height).toBe('20px');
    expect(el.style.getPropertyValue('--icon-path')).toContain('/icons/home.svg');
  });
});
