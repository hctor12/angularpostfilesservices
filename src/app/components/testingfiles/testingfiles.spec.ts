import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testingfiles } from './testingfiles';

describe('Testingfiles', () => {
  let component: Testingfiles;
  let fixture: ComponentFixture<Testingfiles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testingfiles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testingfiles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
