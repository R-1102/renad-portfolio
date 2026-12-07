import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type NtsScreenKind = 'onboarding' | 'login' | 'home' | 'requests' | 'details' | 'notifications';

/**
 * NTS, as a rough illustrative interface: the app's blue (#3395D4), Cairo
 * typeface and Arabic, right-to-left layout. All copy here is generic and
 * illustrative; this is not the product's UI.
 */
const AR = {
  skip: 'تخطي',
  onbTitle: 'كل خدماتك في مكان واحد',
  onbBody: 'أنشئ حسابك الآن وابدأ في استخدام جميع خدماتك المتاحة بكل سهولة.',
  next: 'التالي',
  login: 'تسجيل الدخول',
  email: 'البريد الإلكتروني',
  password: 'كلمة المرور',
  remember: 'تذكرني',
  tabs: ['الرئيسية', 'طلباتي', 'حسابي'],
  hello: 'مرحباً بك',
  bill: 'طلبك الأخير',
  due: 'قيد المعالجة',
  usage: 'نشاط الطلبات',
  newRequest: 'طلب جديد',
  myBills: 'الإشعارات',
  requests: 'طلباتي',
  status: { progress: 'قيد المعالجة', done: 'مكتمل', review: 'قيد المراجعة' },
  loading: 'جارٍ تحميل المزيد',
  details: 'تفاصيل الطلب',
  timeline: ['تم استلام الطلب', 'قيد المراجعة', 'قيد المعالجة', 'مكتمل'],
  notifications: 'الإشعارات',
};

@Component({
  selector: 'app-nts-screen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { dir: 'rtl', lang: 'ar' },
  templateUrl: './nts-screen.component.html',
  styleUrl: './nts-screen.component.scss',
})
export class NtsScreenComponent {
  readonly screen = input.required<NtsScreenKind>();
  protected readonly s = AR;
  protected readonly bars = [46, 58, 52, 70, 64, 82, 60];
  protected readonly reqs = [
    { st: 'progress', w: 66 },
    { st: 'done', w: 52 },
    { st: 'review', w: 72 },
    { st: 'done', w: 48 },
    { st: 'done', w: 60 },
  ] as const;
  protected readonly notes = [
    { unread: true, w: 78 },
    { unread: true, w: 62 },
    { unread: false, w: 70 },
    { unread: false, w: 54 },
    { unread: false, w: 66 },
  ];
  protected tabFor(kind: NtsScreenKind): number {
    return kind === 'requests' || kind === 'details' ? 1 : kind === 'notifications' ? 0 : 0;
  }
}
