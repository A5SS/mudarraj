import { Component } from '@angular/core';

import { Logo } from '../brand/logo';
import { LogoMark } from '../brand/logo-mark';
import { Ornament } from '../brand/ornament';
import { Wordmark } from '../brand/wordmark';

@Component({
  selector: 'app-identity-page',
  imports: [Logo, LogoMark, Ornament, Wordmark],
  templateUrl: './identity-page.html',
  styleUrl: './identity-page.css',
})
export class IdentityPage {
  protected readonly colours = [
    { name: 'بحر حقل', hex: '#0B4A55', role: 'اللون الأساسي', share: 5 },
    { name: 'رمل حسمى', hex: '#D9793F', role: 'المتدرب والتنبيه', share: 1.6, light: true },
    { name: 'الساحل', hex: '#2C7A82', role: 'الدرجات والتفاعل', share: 2.2 },
    { name: 'الزبد', hex: '#DFECEC', role: 'المساحات الهادئة', share: 2.2, light: true },
  ];

  protected readonly weights = [
    { value: 700, name: 'العناوين' },
    { value: 600, name: 'الأزرار والحقول' },
    { value: 400, name: 'النصوص' },
  ];
}
