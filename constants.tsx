
import React from 'react';
import { Book, Heart, Star, Moon, Sun, Shield, Mic } from 'lucide-react';
import { Task, VideoCourse, Article } from './types';

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'صلاة الفجر', icon: 'Sun' },
  { id: '2', title: 'أذكار الصباح', icon: 'Sun' },
  { id: '3', title: 'الصلوات الخمس', icon: 'Heart' },
  { id: '4', title: 'ورد القرآن اليومي', icon: 'Book' },
  { id: '5', title: 'أذكار المساء', icon: 'Moon' },
  { id: '6', title: 'قيام الليل', icon: 'Moon' },
];

const recitationTitles: Record<string, string> = {
  'BJfGLcUHiY0': 'سورة ق - تلاوة خاشعة',
  'Svtd5RepL5E': 'سورة الملك - ليلة هادئة',
  'ax6YSge2TQQ': 'سورة الرحمن - تلاوة ندية',
  '4wEnqGBksDg': 'سورة الواقعة - رزق وبركة',
  'JnEYrLmnLd8': 'سورة يس - قلب القرآن',
  'AQhj0ipn8tY': 'سورة الكهف - نور الجمعة',
  'abja10UephQ': 'سورة مريم - قصة الصبر',
  'lXKbXG-A8y4': 'سورة طه - سكينة القلب',
  'cMBN9uxqqss': 'سورة الأنبياء - عبر الأيام',
  'R6aNozfAZHA': 'سورة الحج - رحلة الأرواح',
  'grYgVw-p3DE': 'سورة المؤمنون - صفات الفلاح',
  'KP4BNLKCVTc': 'سورة النور - حراسة العفاف',
  'uamGpRiIDSI': 'سورة الفرقان - فرقان الحق',
  '3noVvN5DC6o': 'سورة الشعراء - تلاوة ختامية'
};

/**
 * تنظيف معرف الفيديو بشكل صارم جداً لحل مشكلة Error 153
 */
const cleanYoutubeId = (id: string): string => {
  if (!id) return '';
  return id.replace(/['"\\s]/g, '').split(/[?&]/)[0];
};

const createPlaylist = (name: string, ids: string[]): VideoCourse[] => {
  return ids.map((rawId, index) => {
    const id = cleanYoutubeId(rawId);
    return {
      id: `${name.replace(/\s+/g, '')}-${id}-${index}`,
      title: name === 'تلاوات قرآنية للمهندس علاء حامد' 
             ? (recitationTitles[id] || `${name} - مقطع ${index + 1}`)
             : `${name} - الدرس ${index + 1}`,
      youtubeId: id,
      playlistName: name,
      duration: 'مقطع مرئي'
    };
  });
};

export const MY_VIDEO_COURSES: VideoCourse[] = [
  ...createPlaylist('تلاوات قرآنية للمهندس علاء حامد', [
    'BJfGLcUHiY0', 'Svtd5RepL5E', 'ax6YSge2TQQ', '4wEnqGBksDg', 
    'JnEYrLmnLd8', 'AQhj0ipn8tY', 'abja10UephQ', 'lXKbXG-A8y4', 
    'cMBN9uxqqss', 'R6aNozfAZHA', 'grYgVw-p3DE', 'KP4BNLKCVTc', 
    'uamGpRiIDSI', '3noVvN5DC6o'
  ]),
  ...createPlaylist('دورة سوبر مسلم', ['7hlXvCqaps0']),
  ...createPlaylist('دورة قد سمع', ['cYvaCL9q9PQ', 'gXUD9YHHooc', '_rjH4vI0Cyo', 'S0haNDn-NF0', 'PH7dShgWtLM', 'TDw0bUeFa0g', 'Tki1kueEPTY', 'vXowAKffZuM', 'WAjK6NGTTNQ']),
  ...createPlaylist('الاربعين النووية', ['I4uZxRTgJIY', '9u1MNMVn25o', '4ohLB6OiOJU', '5mG4qMJqqw4', 'TWJSgk8nE_4', 'PfQPoLU_OCU', 'tqq4zMdssAw', 'IwtgNvhVF-c', 'G3roLahMctM', 'ua6SUbmBojg', '0s8v8YOSxDs', 'h7p0Y_i671Y', '79agv_qQXHk', 'WEYS9PGaed4', '53gYyv_KHwc', 'LxtD-yNTFa4']),
  ...createPlaylist('تعلمت من يوسف عليه السلام', ['4b42YbHztDE', 'YkGA5qjVy9w', 'HUt1bJIwvhA', '_t7554RaraQ', 'mCnaFPiLkSc', 'b6zD3b8gXuA', 'PD77DsqE0tE', '0EDd1jYyl7U', 'niVQMDzNo9o', '2ejKrps0GoA', 'pEM_rYEHgQ0', 'cbmIJjIAilY', 'ggOfhscaJJY', 'cT5EhOAIK7A']),
  ...createPlaylist('جوامع الدعاء', ['SNVuN00Cbxg', '88JZFb2r4Tw', 'u5RsiIy3IjQ', 'nF3MnNOvK60', 'T1mQYGXURRk', 'ESfWYaFqvjo', 'wdH6g3M-Z30', '2GiAQUL_tz0', 'IuHD0Ej7Mwc', '4h3rz_Uz4zQ', 'gid_6r8RSu8', 'mvL-IB_hjcg', '6dLhXQUXpJ0']),
  ...createPlaylist('تصحيح تلاوة سورة الأحزاب', ['lKn7mTU5HZs', 'aVVR8oK5deA', '1SO5jTizMNc', 'uyxpCR3qv6k']),
  ...createPlaylist('مدرسة الأحزاب', ['1EOWvuIPtSc', 'u70T0wKEptk', '12oDKaxul_Y', 'VdGgX0zC3Oc', 'NxsCZEt6PGU', 'jkpRg4pc4zk', 'Xz6Q6-22_nY', 'lAx-D9gbDGY', '-xGJiwl8L2s']),
  ...createPlaylist('قصص الصحابة', ['sdIeEh0q5Jw', 'lyjIP-KtLbU', 'xnksSTslqGw', 'ohVu1PaDwdM', 'IL0CsVLYUWM', 'qhoN4I_flYw', '_jXTbYavBvc', '_r0--GEO-ZY', 'IbBR3jGnxFY', 'FM9CmJhoFII', 'Lesujm_xNDw', '1ZvoK0vPW6Q', 'rTP-F2IGA_I', 'c4ZYifJxmYI']),
  ...createPlaylist('العيادة النفسية', ['TCvWWx2jB6k', 'w_-1UDLHB64', 'pnQVcd_5aUE', 'rsd0MzKB08M', 'Yrp2WvqFDFg', 'rAfq1bWgT10', 'uAOl6co4C0E', 'lcSMKkVNO3k', 'lUm87adLucI', 'XK9slg5rNj8', '-IXRnyw6NB8', 'J_hfaaR8Xj0', 'TNwZMQabvYU', '6I2P10ufqN8', 'cClyylSy1-k', 'EMqOXvGNrhc', 'M-zFcbV7i3o', '21tIyexPd3U', 'xwV7YJ7_O0M', 'rI3YyHvcrsk', '8WA6UyP6SZI']),
  ...createPlaylist('قصص الأنبياء', ['fcZa7Kn0_dY', 'UaGKElk1EeE', '3XmmX9bKr0E', 'TEI9DqKAUp0', '7v6-mkpGyc8', 'EAovoSYD6aA', 'r53WxzsE4t0', 'Eck9AB6O8_M', 'T79VspTeWdE', 'UWtiLbzn0Lc']),
  ...createPlaylist('تعلم التجويد', ['exqxpd33s1Q', 'mgKuf7JMYQg', 'P9gOC0jKqpU', 'VKxwdOPBLt4', 'hp-GlZQhBEk', 'Th6uDpvHxrQ']),
  ...createPlaylist('أمهات المؤمنين', ['qP5YiVPmyVY', 'MGZIn5eM8Ac', 'N8Cl40ZmSkg', '8rv_AxFamRM', 'QQcHkQoMqnw', 'vFgh9XTSxAM', '_Ta6WSJMr74', 'SMIi3cs_Ows', 'IvIPZ7sxJHY', '4a48stW47wQ', '3NBIQRX5tnU', '8tSUs3UYBP4']),
  ...createPlaylist('لقاءات لايف', ['1dhunewq7C4', 'Dnclr_8QrQM', 'KmYcf8eMM6I', 'M1ed1yd6X7U', 'eQ3a1TbdZJE', '6PU_5xolF40', '6LShZ7fA-dg', 'GJC_ADrrm9w', '8ytdEcatNDM', 'EyGyzhEfg5E', 'jN8DQKhcc9Q', 'DhDId9uEyWc', 'DxvPeSf5sJk', 'Gaxl6lWXzdA', 'UFNeNIWxbYo', 'xwV7YJ7_O0M', 'rI3YyHvcrsk', '6ammFaokoEE', 'kZpeZ_jltUc', 'sv1k0DrpXBI', 'kqXzr4j2Qzw', 'cmV1ctZEd-A', 'KQN5q4IS-qc', 'kvortYSXcxM', '5tLhdtsRKPA', 'SZKDddDTYlM', 'U4odYYB5Zp4', 'qVJ8EngBp-E', 'oTYVchcPag0', '_oEiIHggjRk', 'aVEEuBZgM0k', 'AeRtAlXyqRM', '9yLYKxH9eSc', 'ad-3Z1fXHJk', '4tMJ14sVQsw', '0mI8VrGtUZk', '1XcLfUXi87Y', 'TWpFShXGRGk', 'NCVTQEY16V8', 'Zxlw4w9BPjM', 'UvaDLtO99ks', '-PZJ0mILTxo', 'IsUjMpLGAXw', 'Yrp2WvqFDFg', 'Mie-rZPB5vw', 'l25hz5wzg34', '_EE35LlgUg4', 'PfzN9VVGhQ4', 'pnQVcd_5aUE', 'rsd0MzKB08M', 'qDWlCthZB9E', '7nWh_sE5PeY', '3x3v50L3uXI', 'kN-kizk6g3o', '21tIyexPd3U', 'M-zFcbV7i3o', 'crsuV_eY8UA', 'Sls4rsrhs3Q', 'Ml2ScxJjZFk', '3NBIQRX5tnU', '_AU1pitJFUI', 'F0597_igDRk', 'OwbtUvGW_QA', 'X7D3HilBTKc', 'ZzFW7OE1K9Q', 'm-yv5r1wFrg', 'QPtG-6ngPAo', 'kSm5_EqTo-w', 'lMGbSKrGRik', 'tRLKWi2A72c', 'KU4H_zmU31U', '8xhSrxrSK5o', 'tB4xOZ0Ju2w', 'zHSqehHnqQM', '5pfGsoCBxlM', 'SMIi3cs_Ows', 'qx7mO-nErc0', 'qP5YiVPmyVY', 'AdfiGj3ifno', 'Ot2f-lOqklM', 'WJ0Q0CMm6Nc', '1QNgKNgUXSo']),
  ...createPlaylist('السيرة النبوية', ['DH0vF7DsiE8', 'Ys2W-xsyw2M', '0nCBMsZvxdw', '0ay8j32yS0U', 'KkMt_SM9gYY', 'giE6Mt-IYm4', 'HkX6Ppo9S6w', 'aFDR9wpUXXE', '9xt4XUgOzZ0', 'VN3y6HZp9Nc', '2eDmPFZbHSU', '_5VpSC-lM7g', 't0xXsBy2jaM', 'IwenOooQzEA', 'gLriOZ-UILE', '-eXPo4U4bG4', 'swLse-J5YD0', 'E5Ay-oD-h88', '4A_rvW2bU-4', 'Pgmcs5YTh4o', 'BQ8HnykBMP0', '78MJ1J5WZWw', 'bXjF-AXdjhc', 'vLoKkhc-xLM', '7cbMkMC2alA', 'YG2Z_-0724M', 'xtOBq8kI3dA', 'mrxgVkvN210', 'xHWZ6YDCxJo', 'S6bklCmgQ0M', 'aNoTrnYOyH8', 'zj7n0kg2Cg0', 'S2gVTGxUJLk', 'ChmackiZy3k', 'h4pA45MU2gU', 'nLFx5D4A6Lw', 'KB1-8r-mX34', '0z8Uq4n4vuo', 'zLBlXuxZtvo', 'oindBIOIR1w', 'h3357d3bsis', '6EzMZYpxJAs', 'uz4YPgwQZ9M', '-rZF4cI2Ob4', 'GIzC5upfxco', 'FEemgQccTJg', 'ZyXN3ql0_wo', 'fLZtbhm5k7M', 'xGQ9aPYLswE', 'DN426_mw8ag', 'jO0KQ_1_UmU']),
  ...createPlaylist('دروس منوعة', ['lKkrC-aAq1M', 'LqUjHsv_dFo', '73GteiDnSQA', 'vEW8lun6DRg', 'Zt0lYTWhcFM', 'PnshH8RPVp8', 'vBEp_biqx94', '4nP3WVeUoKg', '8B4aF7emppg', 'rAfq1bWgT10', '-IXRnyw6NB8', 'O3X5ZR4zZxM', 'BVCCcSUTUJ0', 'gCjEmm4ePB8', 'UIm3KCAo-Dk', 'rtxmTZnij4E', 'ypAfGTqf7Y0', 'IFFz3TADJQE', 'vvpLOZ9TawE', 'pIYb3Mjw5KE', 'PbgShTq2CFo', 'H9p8hq24iFE', 'X_giZr2QBLM', 'iVw6i_llqHY', 'P6quAlK1a9I', 'HSgPDcxUAUo', 'fdVFKoB0Tl8', 'lBLSpZQ51vc', 'QE5QeAz7PIk', 'pd8pugk4AK0', 'cClyylSy1-k', 'ZrSfTjiaeA0', 'sEnofuBLvBE', 'x8LQMmDrP3k', 'AdfiGj3ifno', 'pMKtS_nk-ek', 'fHbo1BwZjsw', 'Ot2f-lOqklM', 'x8aF8hGV_TQ', 'ff7ao2sL8T4', 'XgM9Gyg-7qc', '2i9ts4ylf5I', 'nH8OFmeQTcQ', '1QNgKNgUXSo']),
  ...createPlaylist('خطة رمضان', ['Kk9wdFNyrQo', 'xAJgg00C12g', 'I1xfKDoOucM', 'NZXSEYdDZRo', 'XlOVLmen334', 'XPI7CF1p3lw', 'ZPsPoo84Tn0', 'GZyUV8EX-GQ', '-6uc_6fkMH4', 'pIYb3Mjw5KE', 'iVw6i_llqHY', 'qx7mO-nErc0', 'fHbo1BwZjsw']),
  ...createPlaylist('الفقه الميسر', ['FdXl6jjCxP4', 'QjNxtAGUJio', 'Y1-fpaSZl54', 'DM_SWIiDD4E', 'Y_ZsDrHmves', 'lYR2bs_60pY', 'heMSVcPu9-A', 'M_4SBZodQ_o', 'dH6iAWN7xzE', 'W1VflF7YyKU', 'K4IS3T6U9sQ', 'wj8PzrDjaCQ', 'WfKibTjH0fk', 'ljj6NZA_iUw', 'njiYrAcV-90', 'FIz-3mKLAj8', 'H8mlg7wTd5Y', 'yq_6e7tjgww', '3rCqkOCSmss', 'E-edxN9jpJI', 'tOEL8jgV70', 'MJAz8ZEYIYM', 'W_P2WBrYoYg', '_GTZB3vFP2o', 'Si_2QZVkUPM', 'lXc64p86hgk', 'crqUshUklhI', 'ZI8Q2cxozzw', 'nJUkjE1KXi0', 'L417QIwdBDQ', 'aJNopBvAzs0', 'aXP5Jgiu6io', 'xF4HoTwVvlM', 'WbLRfmgPuUQ', 'Bp9QomOKtSk', 'mh6YqAuZp8Y', 'KxL8xpFNSRg', 'jPdcGDlkpMs', 'UuTMmAkJfDI', 'XVpZLmsJ_WE', 'NgawaKud3aU', 'yScbvZMkISM', '6PAlMj_Y86M', 'BSmaqZhAQiY', 'tRSA9Foh7F0', 'GrOSV9GBvBg', 'CmKUGg7baEI', '23e1iXLTC6Q', 'OSS9veuXxIU', 'ii1jcPkc0JU', 'BWb1xHa3Se8', 'eXK6rUKNFc4', '2fq3XyAyEeM', '0D_mwdGBYwk', 'LKgXOmanR-c', 'ImDNZubzkNM', 'qILb6B9iaBA', 'Bm5Pv2ETJg8', 'szz2RcFtUfw', 'm-NkDgEbvM4', '5reTXLq2vBc', 'WTaoZsgNqj8', 'dG6Y6T2-kYs', 'CJqfTFOd4yw', 'CJqfTFOd4yw', 'C0xi8-rZ6GA', '6oart4gHWBE', 'ag-LwwMV_SA', 'iSsDzSOo-_8', '6W7_DmpJvrU', 'gpDAmCkRhe4', 'ELUrTQTg69c', 'S3ob3czMgO0', 'y_sAbJdK5oc', 'Gt53m32_gH4', 'Vo6vMhKyBKg', 'dex0M5IzTN4', 'eJl2ucW-LG8']),
  ...createPlaylist('مدرسة الذاريات', ['S5xfAW09g9A', 'bhBWYF2vwN4', 'VMZxErF7se4', 'RvqCAcPjDc0', 'NlBKqk1PEnM', 'V20xhGzKSbg', 'lcSMKkVNO3k', 'S2doGv606bs', 'Pmc5tlLOiV4', 'PiQjTTihuzM', '4B6Zy8eGLjA', 'WJfjwPgCua0', 'GJaBxNMQzbM', 'oTBtUxpn7cs', 'IUV3aXzUfGk', 'tD7JPRW15Ts', 'h1LR21XPrjg', '4fZaPx9ntWY', 'WOQ-oTdoKjs']),
  ...createPlaylist('شرح كتاب الداء و الدواء', ['4WknYA9zcNY', 'TpgokChqa8Y', 'Tcm6r_RwdSE', 'Tf2Qkt8LxxY', 'T6fq_FnfufA', 'lUm87adLucI', '4oKWzrlP_lk', 'awLoljImWxM', 'XtAQ91yq5cA', '1QkDJjVz2Jw', 'G7tYFiN8mc4', 'sKADbvo7WuE', 'EK9_-0Cdfwk', 'OEW400fgTac', 'ztt5JMzfDFA', 'JDVGTFc2vPQ', 'EWSiNOfxlUE']),
  ...createPlaylist('دورة علمني رسول الله', ['X6mN5uMVJEg', '_bHhNdokZF0', '_OS9Djf4nuc', 'WOb68y5rhVs', 's_F4febZRUY', 'NqwaFjlIrYk', 'L-YYHdEjVGc', 'iO-hb6jrEto', 'vO-fgAHbBAE', 'VYGvYheC3-M', 'CPAbN0q9dt4', 'd5OJK1AoQHk', 'LAK3_Pu4ikM', '9D_F_eOy84Y']),
  ...createPlaylist('تفسير جزء عم', ['5ylsZmGHtSU', 'v5jkapf066I', 'FxoryCD8wOI', '7aEKZ3JSJ3s', 'DVfPA-rD0ng', 'uTbA4FaLfFg', 'yrXLq21D8DU', 'vWsK0uis7bk', 'NR2sHYW8vmg', 'mS144nlLMN4', 'ohpacpqMS8c', 'gSYuwR7XWu4', 'rlCnXjbM4AQ', 'vegUu1qmDfA', 'OSy0rBKM5Sc', '3UXEcYTmTuw', 'o-8PO8C52Mc', 'oMI0IELSNO0', 'owulXxLk2vc', 'jxXpWm0DXAU', 'YC3AzNTKHgQ', 'aZM_XhwLG_c', 'icbyM5eOhAw', '9HWA5VIhy_s', 'qxnIhaEpu-o', 'gVWIA9alXxA']),
  ...createPlaylist('قصص القرآن', ['CdWHjaaKyE8', 'ZAVJoA9bM6w', 'wDKYALFH31A', 'GJxoWNcGHd4', '-h3VZAjNcII', 'hd4sOxH6AQo', 'VClw285FX1c', 'ysb-a2zAqEQ', 'q8BJX9V5VXY', 'q7QVSD_HFuc', 'AgPwOjimQSI', 'GHncjD-acVw', 'q1cGYaWdykc', 'PlO3WoT7J8Q', 'gyCgxA9KWmo', 'el8q2POW_MA', 'ylU_Q4xhGyw', 'B7KnUUnUDB0', 'aSSOn_lkc08', 'VYbJe3BLKZk', 'BYcsW8rSnFc', '4c6wwDluGlY', 'JoqoQwzgg9c', 'x9sY-zXwm9g', 'WpMdcsLhlVs', 'OWhq5O5X9kg', 'tIyw82fvXac', 'Z1JiYS3rdkQ', 'qRbs6Otzy4g', 'Hfh8eFC4szI']),
  ...createPlaylist('برنامج نص ساعة لقلبك', ['d-CTnjKBHvw', '-YhPaS0c65o', 'Y9K4o3RhtSM', 'J_hfaaR8Xj0', 'O6GrQnJztoI', 'tutEFwqr60w', '7Xq8v2PyvtU', 'hEWd7bV93zc', 'gmdY3OfpfSE', 'JSVVecI2PLk']),
  ...createPlaylist('أساسيات الطريق إلى الله', ['Mq84UmqumaM', 'MuYX5tf-MnY', 'F2N_o4P5_WM', 'k3FGy3TmAso', 'm1GhMAkHvgs', '-WP4lK-H5yg', 'aHyrD41WK9w', 'p-UP1TQemdE', 'ji-KyeA4SBE', 'FlYdIpY5Ri0', 'BGeZ4uYkAp0', '2kArUDG6LAY', '5ny1-YsRszs', 'jny08M5QiB4', 'g6menehRdB4', 'Qmgl1unmuX4', 'D3YtVPAVqXo', '2hW0wPKGQAk', 'hf8Tsw_hedc', 'IFFz3TADJQE', '9OpVBA3nJx8']),
  ...createPlaylist('شرح كتاب أصول الإيمان(عقيدة)', ['VR1xbVL2Pnw', 'TH_1ruHG15s', '1UFm01zaYyg', '2e9g16KOT-I', '2i370FWNVZM', '_pRxEx3NyC4', 'DeK1rOhYA54', '9BbflE2CWIQ', 'Pg509qUbfRU', 'yfLAMcpYSOc', 'CoAU8fq3vss', 'lwKWWGk98PA', 'AatBs1hu14o', '9QZx6VY70W4', 'Pxe72o53Fgg', 'FHyEdGIGWhg', 'wNy5bQ2Y26o', 'GyMAeoscjFg', 'VWBvD2trYYk', 'ZOvvg3TwZDE', '2VYM7c9oemI', 'xzCIj5Bb-eo', 'TEAeN8N0tUs', 'mjq5rtPBINM', 'xr6SJWvf2PI', 'M_Hv4ULs-fA', 'zF3AN_S6278']),
  ...createPlaylist('معوقات الطريق إلى الله', ['aX6z-mH3gPg', 'opAiBQgJt8g', 'sTZhjGGx1Zg', 'GI02MRtbLKg', 'qFQvzOSe3jw', 'o4oLeohqkbI', 'Eh50ogoG2z0', 'TNwZMQabvYU', 'MFwTQFNxz8U', 'sIcUCGw9UTk', 'vQjbQvrDhFQ', 'XK9slg5rNj8', 'gco72aPzhdc', '53CUkmcqjTo']),
  ...createPlaylist('كيف نتدبر القرآن؟', ['7wxffksVx4w', 'ysqVenB7kEA', 'muYW-rpl1yw', 'BGeZ4uYkAp0', 'Vp-GHha5OQg', 'o1I3PhSeryo', '5G2uzCGTGUo', 'WGmWW-GnJ30', 'TEvKiF09GO8', 'tqGKuT00gFI', '7LvgLLBXnH8', 'GBTa7myZ5Qo']),
  ...createPlaylist('روائع سورة النور', ['iygYsUsMjH8', 'QsI40UYHU6E', 'GEsm2_Wv9B8', 'qTUaCHdxjQ0', 'BYbcwTc2U1M', 'ny358SBko9I', 'gbbd5mUq8ys', 'o3RT9QhKqSg', '3c0d-rfloTs', 'EEi51o8cnqs', '99k_vKYgZmA', 'RRRJ6gVaQhQ', 'Ceu7Dnj1bis', 'o3mAYQEWOBs', 'K9E0XJRPdb4', 'qigmAL3_UR0', 'oBQ7A_6bUx4', 'gLTpwh5qJgY', 'Mk7I04vGjHU', 'LfBraoWFzSw', 'x5yBLjaQFxo', 'uKC6q6O4cGA', 'oA5A6cVDkdI']),
  ...createPlaylist('سلسلة أنوار الكهف', ['jRKo4gmqDRQ', 'bnhnV7Mp-eE', '7XYs4aMTMas', 'Jp_8LFwbp7g', 'nZkMbO6J7sY', 'yijI82b_K20', 'IWyKyLPyeC8', 'vI3iC5fgBkQ', 'V3yUAGcKxtY', 'uDX9mLEZvD4', 'nZXk4q5zk9Q', 'YTrR2S9A8dU', 'JXsmr9Rp2lg', 'eGlZu0CcEh8']),
  ...createPlaylist('سلسلة بناء النفس المطمئنة🌸', ['HVNcSAD8xKs', 'mLnor1Sg5OE', 'hVtOQAexmAU', 'GlI685S0F6I', 'MgVhwzrlQOo', 'iFzM2ABk1YM', 'PXia6ts1jSs', 'mtF4Fq1TkPc', 's-rJyuLiucw', 'X2DGkjgiwOM', '6I2P10ufqN8', 'vBEp_biqx94', 'rNa9mGJQtqw']),
  ...createPlaylist('سلسلة تدبر سورة الحجرات🌹', ['TGOIOuEUGCk', 'MQKTvprIx7g', 'v60OSlKq5i8', 'WPvWWoIDixc', '-1YAXavBz9o', 'wDNUzi22UAQ', 'wP2WMxVy65I', 'Vgcf0g3DJF4', 'KehPO8W6-pY', '53A1RDV8ccc', '-5Ye1VStguA']),
  ...createPlaylist('سلسلة الناجون من عصر التفاهة', ['ZzFW7OE1K9Q', 'm-yv5r1wFrg', 'QPtG-6ngPAo', 'kSm5_EqTo-w', 'tB4xOZ0Ju2w', 'zHSqehHnqQM', '5pfGsoCBxlM']),
  ...createPlaylist('برنامج المصير', ['unKyr4yVSsY', 'HKQToLmzWsw', 'YyASsE8ngw8', 'A2-t47iohDc', '8I2R5BqHYOk', 'Ngl8OIH6Oq4', 'YhJg-_qWef0', 'NdvqpOE8KwA', 'rRYArRIX7VI', 'yt3HyUtBVog', 'cqUIX8VTNZQ', 'wLmeiPtzzTQ', '8HZoBHsjw_U', '9ywk4ktQJ1w', '-VrhqGdGb-8', 'EZygbCJxREs', 'BkCPvss9dWM', 'MsVx8zaOYy8', '6OOJbLhZX78', 'qRyfbjz67u8', 'mbegQU42edA', 'ddh_KCIM4Uw', '6mcCMBnwJhk', '94BlrR-nMwM', 'KF5_4PQblDI', 'o-jr6QvFY4k', 'UfOd6HgaviE', 'Mf9if9TpFn4', 'EnlmRmeEM8U', 'EnlmRmeEM8U', 'FdM7xSq7twQ']),
  ...createPlaylist('باسمك نحيا', ['Ajs0ukspDVM', 'YiHuvyITiCc', 'sTU_GJyf_zE', 'WFhN6W8CNE4', 'rO4LRdnZPvU', 'Lc88d90pZtM', 'yhn591vlewI', 'KnPDX9Bu4Xg', 'S-hl0l89D1g', 'e4fWekCCBSg', 'V113ct8TTwI', 'vpVEhQolc5s', 'fhOQ0dWCOM4', 'q92pb9s_klo', '8ugOSUAG7Hs', 'g_QVMjRB3kQ', 'QOqimOFIbR4', 'adUk_VHZxxE', 'l8MPokjLIL8', 'MLnxlrmWLBU', 'r4UU9dp25rg', '8OINwu2s2T8', 'oUzh7eg8qQw', 'Vp5yD09X21k', 'xINxHWoqOf8', 'HuPL4C-XlN4', 'nkydrxpSLsU', 'sS0CRhYd4aY', '9GwsTxUs77I']),
  ...createPlaylist('برنامج تعلمت من يوسف عليه السلام', ['8Qr2fvU-jYs', '681feaCYU9g', 'ZJJX1IZzHI4', 'L6_MSJpTmyU', 'h_yRAy1veaE', 'QRRpkba5F_U', 'Q_hvH39Y34E', 'WWJr1o-eLyU', 'YbvZnO4q5Dw', '3IbIcSg2IrY', 'Ug9YWiOunaq', 'Pzk4chSYYXc', 'IQGIGIwL84IRg', 'dxWHXhISTro', 'RE2HY-zdxMA', 'eaAYKaWdlGI', 'wHXBHcAwNnA', 'L_hGeeNKiCM', 'DBGG6hUdXq4', 'dW-cNXrG06A', '1BvnbceONhM', 'mE9ffsUDNMk', 'cdqX3U_y-gA', 'F-Muk2lGWUs', 'qdelMix81Sg']),
  ...createPlaylist('برنامج 3 دقائق مع علاء حامد', ['KWPZQzHAdik', 'oE4oOi9LdoU', 'HaCeYs3rVAI', 'eF-qHq6KkUo', '7E0q_JlmZUo', 'clAHe0OmvoY', 'iK6x-iZ3ZTM', 'AxKhJY8SPNo', 'mtvtVw8PGh0', 'aamJOai3Lew', '0pzudUr6NUE', '9mBoZJ3YXuw', 'ychj5vpmraI', 'MFNaogB9S5w', '3r4_XaHtXPs', 'K6YT8EKTdB0', 'LdemKso1YbY', 'UkJNMaZnFvA', 'ktiLQ-TYl7E', 'IAKt_08OtOg', 'f9zYTsIeXOI', 'mLp94LybVow', '6dWCNQFM_1c', 'uphUkExvD0c', 'POsro12zbaw', 'RWH2wymjzwY', 'YLuvCGIc06I', 'BwVitL8WLKw', 'lbnrbjVIl9U']),
  ...createPlaylist('مقاطع دعوية مؤثرة', ['JRHR_vCalVM', 'QIvIvvjSc4I', 'Hr-yQ3KENrE', '5_aCr6rMW3Q', 'U2AkwzcE4To', 'rDVg0o4AD5w', 'AIom9g5Gs5c', 'WBUapQnH4LY', '0V6WhzssZ4U', 'd5rVPXfMVcw', '5klQbDfaj9k', 'VuCDORlNh9Q', 'NCnzLjLEXCA', 'Om0SRmiMX9s', 'yutuR4U_Xfg', 'Y2KzUUl1rzI', '1kY0u8UTY4Q', 'LBuyxMKYbCg', 'g-Su74c_Cuo', 'vbTw_5dURSA', 'Krzobs88cXQ', 'mvpBGMTFZo8', '-bwwqTEL0Ug', '6V12fy-YIVc', 'hx91aKC8XlQ', 'mABA5nsFldw', 'EAsGllWQm9E', 'um64-U7L2hg', 'YKu_VQZzybM', 'ih90yasUb60', 'qTfzGhd7O0Y', 'lodmSPFFsaw', 'bBnhTdQnETc', 'fy87nKdf074', 'LmXKjXzDkyQ', '9Nxy8-Qcvn0', 'pTcaMjqgx7I', 'C2_IKDM_Uig', 'TlRyq7Qo3QY', 'nY5f8wcevx8', 'jrSfRPZIbws', 'dS4UaVNObAk', '3VA2PB4ktww', 'ap8sLEruKt4', 'cWtmxpAjGZw', 'f2XJHedMROs', 'KxTLYfCoa4s', 'vQiSoWBv8uk', 'KsVje-SFMh0', 'lY2WAJm-Oe4', 'bHB4JWEqWvM', '5DRgRz-JoLE', 'Vyuun_4khJY', '6ro_kl6YSKc', 'JVymTxLhenE', '6NmojmmpUww', 'rNzFCWUMmto', 'JZiq5OVSlJc', 'aqzoonYya_0', 'R7QSqI803i8', 'iOH5GJt-_eE', 'hIq4bTjPRH0', '56F-tGlLwZE', 'g3I3-r-DJZE', 'CSjIxFW_eAY', 'h5C6EwUNv2g', 'VeyYoxQi5BY', 'yP9QbqJlg4A', 'zH-xu21Igyo', 'T2W0bDcjj4A', 'XD8yezHUTHM', 'pGgHeZTEGeM', 'V4cdHXUuujs', 'OvvnHJ7CuGI', 'eetN2GDbCQk', '8kX0bR4giZs', 'Bpk7GRCE7dg', 'zzUjuRMuWro', '-AWomDbepBE', 'x63mKtq9_00', '006aqOy1sWk', 'VznjvFAI07E', 'rSKbvARyvrs', 'xvvTgaIJEcg', 'T8oxg5UCOac', 'EMqOXvGNrhc', '0s70zD5Z_70', 'ERsSU6aHwLo', '7_pcrZJYuIc', 'TANOxuafQTs', 'bL2UroxGdRk', 'Da6E63hdR4s', 'K9wKJekdA6w', 'e59Vj4m3cOw', 'hnm4W-LwppI', 'QIOPFm-VkyA', 'Mz6pIIYu4U8', 'XfOXRgzJazY', 'X1a80gPL8MI', 'Vn8tTlfadME', 'VDeiShQyRKQ', '6luIxjgOKoo', 't5OTqaf1qG0', 'bWGPUo-BriY', 'CwWxQGXtEmI', 'Gdo4wAhqRpo', 'VcQCFoP28oI', 'n3uyfFdA_Jk', '9HogLv82iPo', 'vZ-VICmHecQ', 'jsmfSwmbBh8', 'o1aYcvAGB-4', 'RtMIamMJHxI', '-xCyRRvmpTM', 'Jblw3NuNuoY', 'PCV_4-lvpw8', 'KVdkghhHDTM', 'IysLesGwelY', '8vMG-_HxPXo', 'Jp2KjThecxE', '9vdqWFyoF34', 'enKEdlwnhKE', 'gOooV8vq8m4', 'Lz_ydT8VPAo', 'jxoQ4SV4mbk', 'UDfZ8Wr-aGc', 'JKOEfID_Mjo', 'MXOGq3dbRpk', 'X3nQvf9aftQ', 'pcNqueZoyLU', 'xlGqRIPzAg4', 'ntwaA5ef_Yo', 'BMhFFdzYztk', 'xSJGUWE9d8A', 'VVNniSg9SBQ', 'hipQIIc4Ed4', '_mouKzqCysg', 'bH7QEMlK9ag', 'u6pF_SPNMBs', 'oCaqxkPVFPg', 'mIV0aS3cC8o', 'IEQYqgPvdF0', 'c0YtIFlYTOQ', '_jeizEnKOKg', 'OqOdkKoRHyU', '45NHPawuNeM', 'leCL7eaNszs', '7pBgtbUe32s', 'CyPE3F04UYA', 'kWXIFY2G10w', 'nOwZcnc-Xbs', 'H9gNthShyGg', 'uF9waQGA2B4', 'sihfk4K76rc', '8DMLIJaB4kI', 'bcrpf98HxVU', 'NTdI4byNkTY', 'G7xZlmDerGc', 'CfXjuJu1O_Q', 'V113ct8TTwI', 'jflTNC19XEA', 'S12ya-80O5E', 'C3AY0zyMUc4', 'hPl_JhzSH5Y', 'eiLUWb1ukj8', 'vgxN4GhlaiY', 'x-BZe5g8TIw', '8UfT3NGOTtk', 'bnb4TBTIJZE', 'XaRfxWmbYdU', 'zdmZyhS7gJ0', 'YapLUxfy88E', '5JRt_hjLu7U', 'RSflfsohZkg', 'mkALZBnUWc4', 'M-wsNFpL8XE', 'WmA8eCoZkbc', 'hLGN1AUpx2s', '6MtvskMMlXY', 'fkbz5ZI20ss', 'T0RVgVQRLso', '8slN6LgbQsY', 'V4NMnzYN-TY', 'qZie7Q_uBDs', 'mouULCN4GZs', 'C1cu900VWms', '8PIQxN79Ojw', 'BhHA95KLMnU', 'TYx9Exra_lg', 'GTOBHfmZWN4', 'laWeke0OGn4', '3TmuViTQVRM', '80jpisYWHmc', 'eCf_LNSRFwM', 'Yrc8HgNhaZ0', 'FlcANug_4cQ', '-g2X_fhiOGo', 'ooQM3UuxXJ8', 'PRVv3sUtxyY', 'mpSbXk791hA', 'ZoH9i-WDdsg', 'LEHPygHYmjU', 'E1ASvf0P5KQ', 'uSlhA67lyWU', 'COM7Drgkhtk', '-9VveaXkaIo', 'lSOQfbRz0KU', 'k81zzBqAe-I', 'OIFx4b05ASQ', 'qCASjcDWfnI', 'efS7XVrPEZ0', 'qJ4LSiRF8qU', 'XI9TKzObZWs', 'Eh_fXY4psy4', 'OjyuyaY-IOw', 'c3K4Gj0mUf8', 'aAv7vJif6DU', '2WX56-ezXoY', 'R1mtzF6EAng', 'd7x89T6oO2s', 'U5xN5mSl4v4', 'oWlaT5ztfHU', 'tzefSjIibDE', 'nBYF2-eL_qU', 'Zc4Ynf2WOtY', 'ToyukgPApdc', 'LUmajd-3tyc', 'iXY0knnrMB8', 'pzylYO5F7Xs', 'Y6u0eMm0cZg', 'nSfK2GmUZZM', 'SfVIlENoHH8', 'gkEWN3QxmUY', 'ITCsvlCiKRk', 'k-t_BLrzJA0', '6G23ddH95qA', 'KDjJXFWv7Eo', 'Q6WYzElk8vk', 'Htm7Phc5J78', 'w9sSyvXN30s', '7VuWdpY5Wdk', 'qQV6WPILLKk', '8QxD0nhJoDM', '6CKH5fuWKOs', 'SlToGuRlVh8', 'Z5SwIGwt3XI', 'NsuvQWekgYY', 'DJo0Pzgr90E', 'BxmIEhldah8', 'AWtvi0_HIOM', 'C-7Ap1ztyOs', 'RcT_7uuIt20', 'N0YXFsd1Ex4', 'tHA4ET65qBs', 'RjKtucr7Aco', 'sSFBBoVXXc0', 'XEy2iwybppw', '5jII6FgEkKw', 'TNKk9BgLbkk', 'e2RLHkQOTq8', '9DpODvUB7UY']),
  ...createPlaylist('برنامج " 3 دقائق مع علاء حامد " (الموسم الثاني )', ['tdOCkSvoH8k', 'QLjrsTUSq0w', 'No3NPP8y2yk', 'S30e5FkUCh8', '2b3wVdUk_GM', '_3cIuSt3c9Y', 'Q3i0wwfZI4w', 'ThPg_zlk6n0', 'Fpqlmu14kmM', 'xEuCJ6ozVcc', '3jO6V9xuBns', 'uc9bWBEm8fY', 'XljM6F_Jgg4', '3too4875LHg', 'qAusR_RUXyY', '78ayVMihah8', 'p9a4f2GdJGI', 'z52v2-GII5s', 'xig88Ahsk28', 'oTio2kNIS2U', 'Hz9pEuAnXMk', 'BUEq6g4HtDM', 'bFrYYwrUhEs', 'tuPv1hL5Pkc', 'XHsUHyHU3xw', 'xrAEPFmG7WI', 'CSiBCt1MQcI', 'tDBKQ4rXR4A', 'bfi0Q4kiik8', 'XpwdeI1IXq8', 'p46d5HWe2xI']),
  ...createPlaylist('كيف نحيا بالقرآن ؟', ['7wxffksVx4w', 'ysqVenB7kEA', 'muYW-rpl1yw', 'BGeZ4uYkAp0', 's-rJyuLiucw', 'X2DGkjgiwOM', 'D3YtVPAVqXo', 'FlYdIpY5Ri0']),
  ...createPlaylist('برنامج أيام الجامعة 🌹💞', ['QwFJAp4Wc5U', 'cJMoEkjtM40', 'qrH8U1zdvfY', 'K4-gJ38nKh0', '959eEngfax4', '0-oq_JENRTM', 'AatdsRtrToE', '45XLP34EXlo', 'yRsxVm53l3w', 'htK0L5SQt9o', 'mpjVW7JMPLA', '7sqAyhf9Cmo', 'qr2w_zRS9iE', 'GAfxEXONEyA', 'armExzr4s0c', '-sGY8UIdI7k', 'C-DiBM-VPyI', 'egUAIzwbP-0', 'X2vhSurVzrw', 'wK8hRgllXwE']),
  ...createPlaylist('فن التعامل مع النفس 💞', ['w_-1UDLHB64', '46lvczwUwHs', 'BF2aIUq6xE0', 'XSPn8FnUhrg', 'CqYYfqYFkEo', 'UA3dppclKlk', 'ugk55tlDWLI', 'PGznwsf-G6o']),
  ...createPlaylist('سلسلة فن الحياة 🌺', ['sYbw6PEubQ4', '7h_LaQujrL4', 'TCvWWx2jB6k', 'uAOl6co4C0E', 'd9WR2luglP8', 'kzas_rXZQxU', 'XlOVLmen334', 'gCjEmm4ePB8', 'UIm3KCAo-Dk', 'P6quAlK1a9I', 'qigmAL3_UR0']),
  ...createPlaylist('سلسلة داء القلوب و دواؤها💕', ['uT0a15oRKsc', 'i5EDUgKYHpw', 'Yfe6zP9ZMVw', 'Ri9ypKDzj6Y', '8WA6UyP6SZI', 'p4CfwV2dW7g']),
  ...createPlaylist('قضايا المسلمين ☝', ['vEW8lun6DRg', 'MgWEyuY9kvc', 'xbdiLjg7yb0', 'VRtjJp0OjbY', 'RkOLEL0Lyk4', 'mvpBGMTFZo8', 'uKC6q6O4cGA', 'H9p8hq24iFE', 'cClyylSy1-k', 'x8LQMmDrP3k', 'AdfiGj3ifno']),
  ...createPlaylist('برنامج بداية الهداية 💖', ['GLP9vDydbao', 'O2S6aq_6L3M', 'LL0loR3uRBs', 'iSER9dECHKA', 'EYjOH9rg-KI', 'TP3vrSJITl0', 'WIKXIoDbB7o', 'HZgEA3McTQM', 'WRl1uKO0gfs', 'jn-BGYWYycQ', 'Ug8MzpJuRQU', '2Jjs6PAV_kI', '3AcV2bqJic', 'JUg4lBlPovY', 'rQUFxS7theo', 'sJbH_kZ1oRI', 'K2yq0tg-yow', '-C2ETXononY', 'QhWaMjKgZy8', 'uKUfzKPyISc', 'xALmImIumNc', 'vSYS0XQiAEU', 's5DWydPvMjA', 'Agl9Rve5ivw', 'cycYn96Qx9I', 'sTrIPEtZWqg', 'WVT1BOg7k1I', '17d-igIGlKo', '9cTFN1UEJlY', '8pkTiB4cexo']),
  ...createPlaylist('تأملات إيمانية في الأدعية النبوية', ['XPI7CF1p3lw', 'rAfq1bWgT10']),
  ...createPlaylist('برنامج ثابت البطل 💪', ['MG3mvP4ScHM', 'AGaONGFY9A0', '29z1we0z3Bw', 'ZyHYfQ13-Us', 'LXOSvmCiIQs', 'IL9a8IS_AOo', 'bn3et26atiQ', '6fyIR7zQxJA', 'TLBYFXhNQ4k', 'oyyDNSzTX-8', '0HOGNOkO8sU', 'A5Rb_Pvn220', 'D2TieX8s8o4', 'tY_G3RjxAKc', 'Yd7R9rrHm88', 'l-ftVl29ZmM', '-cVWHUjU-38', '8GBAWglBzbU', 'B3MR4ZLHAWQ', 'f-GTs4ohSjQ', 'xMbeQMC7-SI', 'urS6GWuOzOA', 'C3u-spiwUfU', 'Mw7s1__pnPY', 'MWKsVqAJxaI', 'Oz7_1A6WNLA', '17GB0ExyLdk', '80ijqAUkpDI', 'zv6O8x_KeqM']),
  ...createPlaylist('أسرار فهم القرآن', ['Vp-GHha5OQg', 'o1I3PhSeryo', '5G2uzCGTGUo', 'WGmWW-GnJ30', 'TEvKiF09GO8', 'tqGKuT00gFI', '7LvgLLBXnH8', 'GBTa7myZ5Qo']),
  ...createPlaylist('برنامج شخابيط 😉', ['8f0WFZo3Bdo', '-YhPaS0c65o', 'viXi7ameSlM', 'dX4Mx2xK2Ug', 'R48Ll8b9hKA', '_oI70EaZyIk', 'g1fw6inOwnI', 'lj5HlIf56Fg', 'zRx-Js9mK9k', '1GBKFfTDeOY', 'r_Mc_rca_qg', 'uJYZyCYutug', 'w12wU-WKkmM', '0cXyNy72-7c', 'Kqe17nNgut0', 'wJqDiWer1K8', 'vAm4fYbxq_I', 'oZ4g6w1QF0g']),
  ...createPlaylist('دورة تيسير فقه المواريث', ['Gt53m32_gH4', 'Vo6vMhKyBKg', 'dex0M5IzTN4', 'eJl2ucW-LG8']),
  ...createPlaylist('برنامج مدرس دين', ['ejBcVx7h_0g', '50mU9sckFrY', '94JJiLrmepM', 'OdVi-qll9sQ', '_98ecnbRKx8', 'Ctv67Bx6-oA', 'eO9Jki60DHw', '6XEANIu1LNA']),
  ...createPlaylist('تدبر سورة طه', ['xoAuL-fCPqM', 'V-KlCVLCePA', 'c2p75NMurPg', 'ZOyk3_WojZ0', 'f3bTnbdRuaI', 'UhN9b1zLrTE', 'FMqcMOZNXWw', 'vkGWQczg4kY', 'l1Z4YGfOKdA', 'sCGQ-ra2KYk']),
  ...createPlaylist('تدبر سورة مريم', ['Wungx18tyhk', 'RP0VnEwWRZI', 'gG2ymeIwOaE', 'u4M-rMiOe0A', 'fc_dEpUxRks', 'wOvmX4ltLlI', 'K6p3K44GNvI', '16cS9sE7C-c', 'IysLesGwelY']),
  ...createPlaylist('برنامج قلبك أبيض 💖', ['zhknYyK0pnA', 'dEvFe-z8xuo', '3znl5vCfaoU', 'YHynOVEn7Tc', 'mEbahdreOk8', 'hV6sX9fYU_8', 'tuTIkDRajY8', 'rJYU9s_No-Y', '-7_9uXrffMI', 'KitSWWhN_uk', '0zq-ipvb1cE', 'BXbhJc_MNmA', 'JUaTLpK_nYA', 'dc9Jd4SIqt0', 'xYq3K7N1rAk', 'uu9JyA1LT70', '7Tg5afiQHmg', 'wSXv6NMXS-M', '_xK5vmRE2io', 'kjES7ThX6tg', 'AJZVqUcogLk', 'Lk9Fp21rU0o', 'KkLPxtPW-EU', 'Dj5f3ofpYyk', 'XKVYuZBo7ok', 'RBPJQ5jWfvc', '58HgNS-7z8E', 'g6UPAefjBsg', '0syOWHPMmmo', 'Z1EPIu6q1Bg']),
  ...createPlaylist('فلسطين في القلب', ['jTL0fu8XmdQ', 'VRtjJp0OjbY', 'RkOLEL0Lyk4', 'MgWEyuY9kvc', 'lMGbSKrGRik', '3fr78DTEYN4', 'tRLKWi2A72c', 'KU4H_zmU31U', '8xhSrxrSK5o', 'cClyylSy1-k', 'x8LQMmDrP3k']),
  ...createPlaylist('برنامج السر', ['E8d3VPAfJiY', 'ksEn-pPE400', 'OtKf9Wo6AiI', '6juNHGXZOqY', 'AOQm2hZM7e0', 'lx2vpfFPF4g', 'Gt53m32_gH4', 'AvNxQt6KMb8', 'xqN0o8DpmnE', 'JuAuTfiVX84', '5rOsRIKEnzM', 't6fVd1Bx41o', 'T1yDTZDvgAM', '7YC-SXFCTwM', '_JCH7gUpqkA', 'o8rVxTgaP-s', 'eaDAVsEU4y4', 'SU3VxF54T3I', 'jE7SCgTmSs8', 'H2fsnBRjAvM', 'rN8cHe3lto4', 'mlJJprpFVuA', 'ZzoTuGbNHRs', 'l13HuGo4Sww', 'TaMBi892xqk', '-exnZljxnKg']),
  ...createPlaylist('دورة حراسة العفاف 🌹_ تدبر سورة النور', ['Gzyg615_Tbc', 'xFnHUoX_HEI', 'gFgW3P87794', 'pImwxuJJzNI', 'dGzeNxiAOF8', 'ynnypAPoiOc', 'kuM4XbhJal8', 'aNkedFpD2fg', 'hbM6W1URIsg', 'amjBlVvQTu4', 'BPvIvuOGVQ4', '66FZ6D0LNrU'])
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'أثر القرآن في تزكية النفوس',
    excerpt: 'كيف يغير القرآن كيان الإنسان من الداخل؟',
    content: 'إن هذا القرآن يهدِي للتي هي أقوم... القرآن ليس مجرد كلمات تقرأ، بل هو منهج حياة يغسل القلب ويطهر الروح...',
    date: '١٥ مايو ٢٠٢٤',
    image: 'https://images.unsplash.com/photo-1584281729155-3c9933058042?auto=format&fit=crop&w=800&q=80'
  }
];

export const getIcon = (name: string, className?: string) => {
  switch (name) {
    case 'Book': return <Book className={className} />;
    case 'Heart': return <Heart className={className} />;
    case 'Star': return <Star className={className} />;
    case 'Sun': return <Sun className={className} />;
    case 'Moon': return <Moon className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Mic': return <Mic className={className} />;
    default: return <Book className={className} />;
  }
};

export const extractYoutubeId = (url: string) => {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length === 11) ? cleanYoutubeId(match[7]) : null;
};

export const getYoutubeThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
