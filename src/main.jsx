import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import './style.css';
import './admin.css';

import mekLogo from '../1d03d52709b8a1b620118841afb67b9e.jpeg';

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);
const marks = ['CA', 'AL', 'MT', 'DK', 'GH', 'IS', 'NS', 'BS', 'FY', 'MN', 'AS', 'SH', 'QN', 'LX', 'AW'];

const DEFAULT_QUICK_LINKS = [
  { id: 1, sort_order: 1, title: 'التسجيل في التطوع', subtitle: 'استمارة انضمام المتطوعين الجدد', url: 'http://volunteer.frappe.cloud/mek_volunteer/new', icon_key: 'register' },
  { id: 2, sort_order: 2, title: 'أبلكيشن التطوع', subtitle: 'التطبيق الرسمي على Google Play', url: 'https://play.google.com/store/apps/details?id=volunteer.mekeg.org&pcampaignid=web_share', icon_key: 'app' },
  { id: 3, sort_order: 3, title: 'واتساب المتطوعين محافظات', subtitle: 'الجروب الرسمي للتواصل والمتابعة', url: 'https://chat.whatsapp.com/JZliqKCJebvA22V5cjA6Uq', icon_key: 'whatsapp' },
  { id: 4, sort_order: 4, title: 'فيسبوك التطوع محافظات', subtitle: 'الجروب الرسمي لمتطوعي المحافظات', url: 'https://www.facebook.com/groups/mekvolunteers', icon_key: 'facebook' },
  { id: 5, sort_order: 5, title: 'ترتيب المحافظات', subtitle: 'متابعة مؤشرات وأداء المحافظات', url: 'https://mek-excellence.vercel.app/', icon_key: 'ranking' }
];

const DEFAULT_OFFICES = [
  { id: 1, sort_order: 1, office_name: 'القاهرة', governorates: ['القاهرة', 'الجيزة', 'القليوبية'], address: '4 شارع الأهرام – ميدان النافورة – المقطم – القاهرة', coordinator_name: 'يوسف وجدي', coordinator_note: '', phone: '01287384102', email: 'Ywagdy@mekeg.org' },
  { id: 2, sort_order: 2, office_name: 'الغربية', governorates: ['الغربية', 'المنوفية', 'كفر الشيخ'], address: 'طنطا: ش النحاس سابقاً (الإمام الشافعي حالياً) – عمارة مستشفى الفيروز – الدور الثاني علوي', coordinator_name: 'يوسف جمال', coordinator_note: '', phone: '01212670996', email: 'Ygamal@mekeg.org' },
  { id: 3, sort_order: 3, office_name: 'الدقهلية', governorates: ['الدقهلية', 'دمياط'], address: 'المنصورة: شارع قناة السويس – أمام مساكن جديلة قبل المعسكر', coordinator_name: 'محمد رمضان محمد', coordinator_note: '', phone: '01212655506', email: 'MOHRamadan@mekeg.org' },
  { id: 4, sort_order: 4, office_name: 'الإسماعيلية', governorates: ['الإسماعيلية', 'بورسعيد', 'السويس', 'الشرقية'], address: '27 شارع خالد بن الوليد – ميدان عرابي – أعلى بنك الإسكندرية', coordinator_name: 'عبدالله زايد', coordinator_note: '', phone: '01205579332', email: 'AFawzy@mekeg.org' },
  { id: 5, sort_order: 5, office_name: 'الإسكندرية', governorates: ['الإسكندرية', 'البحيرة'], address: '20 شارع إبراهيم نصير – برج الوطنية 2 – لوران', coordinator_name: 'مصطفى أبو زيد', coordinator_note: '', phone: '01211333035', email: 'Mabozeid@mekeg.org' },
  { id: 6, sort_order: 6, office_name: 'مطروح', governorates: ['مطروح'], address: 'مرسى مطروح: تقاطع شارع علم الروم مع شارع السنترال – عقار رقم 28 شقة 2', coordinator_name: 'طارق محمود سيد', coordinator_note: '', phone: '01287384148', email: 'tmsayed@mekeg.org' },
  { id: 7, sort_order: 7, office_name: 'شمال سيناء', governorates: ['شمال سيناء'], address: 'العريش: شارع الفاتح – بجوار ميدان النافورة', coordinator_name: 'أروى زكري', coordinator_note: '', phone: '01211333622', email: 'AZekry@mekeg.org' },
  { id: 8, sort_order: 8, office_name: 'جنوب سيناء', governorates: ['جنوب سيناء'], address: 'غير مدرج بصفحة الفروع على الموقع', coordinator_name: 'فاطمة أحمد عبد العزيز', coordinator_note: '', phone: '01201661423', email: 'FAbdelaziz@mekeg.org' },
  { id: 9, sort_order: 9, office_name: 'الفيوم', governorates: ['الفيوم'], address: 'ش عباس العقاد متفرع من طريق منشأة عبد الله جورج – برج الزهور – الدور الأول علوي', coordinator_name: 'محمد عبد الجواد', coordinator_note: '', phone: '0121333754', email: 'mabdelgwad@mekeg.org' },
  { id: 10, sort_order: 10, office_name: 'بني سويف', governorates: ['بني سويف'], address: 'شارع كورنيش النيل – برج النور – بجوار بنك CIB', coordinator_name: 'علياء توفيق', coordinator_note: '', phone: '01285555729', email: 'atawfek@mekeg.org' },
  { id: 11, sort_order: 11, office_name: 'المنيا', governorates: ['المنيا'], address: '72 حي شلبي – ثالث المنيا – بجوار مدرسة الراعي الصالح', coordinator_name: 'هشام فهيم', coordinator_note: '', phone: '01285555718', email: 'hmfaheem@mekeg.org' },
  { id: 12, sort_order: 12, office_name: 'أسيوط', governorates: ['أسيوط', 'الوادي الجديد'], address: '139 شارع جامعة الأزهر – برج المصطفى – شقة 301 (الدور الثالث العلوي)', coordinator_name: 'محمد حسن عبد الكريم', coordinator_note: '', phone: '01287384089', email: 'Mhabdelkarem@mekeg.org' },
  { id: 13, sort_order: 13, office_name: 'سوهاج', governorates: ['سوهاج', 'قنا'], address: 'سوهاج: ش الجمهورية – عمارة المستشار جمال الدين فتحي – الدور الأول علوي بعد شركة أورانج | قنا: حوض 10 – أمام مسجد أبو بكر الصديق (عمارة م/ محمد البسيوني)', coordinator_name: 'أحمد حجازي', coordinator_note: '', phone: '01203111904', email: 'abdelradym@mekeg.org' },
  { id: 14, sort_order: 14, office_name: 'الأقصر', governorates: ['الأقصر', 'البحر الأحمر'], address: 'شارع التليفزيون – امتداد مستشفى الأقصر الدولي', coordinator_name: 'وفاء خليفة', coordinator_note: '', phone: '01285555359', email: 'wkhalifa@mekeg.org' },
  { id: 15, sort_order: 15, office_name: 'أسوان', governorates: ['أسوان'], address: '3 شارع أبطال التحرير المتفرع من كورنيش النيل', coordinator_name: 'أحمد حجازي', coordinator_note: 'تكليف مؤقت', phone: '01203111904', email: 'abdelradym@mekeg.org' }
];

function normalizeAr(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCardBanner(key) {
  if (key === 'register') {
    return (
      <svg viewBox="0 0 240 84" className="dalil-card-svg">
        <defs>
          <linearGradient id="gReg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#006838" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <rect width="240" height="84" fill="url(#gReg)" />
        <circle cx="205" cy="18" r="38" fill="#ffffff" fillOpacity="0.08" />
        <rect x="86" y="16" width="68" height="52" rx="10" fill="#ffffff" fillOpacity="0.16" />
        <path d="M106 34h28M106 44h20M106 54h14" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="144" cy="52" r="11" fill="#d4af37" />
        <path d="M140 52l3 3 5-6" stroke="#004d29" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (key === 'app') {
    return (
      <svg viewBox="0 0 240 84" className="dalil-card-svg">
        <defs>
          <linearGradient id="gApp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <rect width="240" height="84" fill="url(#gApp)" />
        <circle cx="35" cy="70" r="36" fill="#ffffff" fillOpacity="0.08" />
        <rect x="98" y="12" width="44" height="60" rx="9" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeWidth="2" />
        <polygon points="115,34 115,50 129,42" fill="#fde047" />
      </svg>
    );
  }
  if (key === 'whatsapp') {
    return (
      <svg viewBox="0 0 240 84" className="dalil-card-svg">
        <defs>
          <linearGradient id="gWa" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <rect width="240" height="84" fill="url(#gWa)" />
        <circle cx="120" cy="42" r="24" fill="#ffffff" fillOpacity="0.2" />
        <path d="M120 26a15 15 0 0 0-13 22.5L105 56l7.8-2A15 15 0 1 0 120 26z" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        <path d="M115 36c1.5 3.5 4.5 6.5 8 8" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (key === 'facebook') {
    return (
      <svg viewBox="0 0 240 84" className="dalil-card-svg">
        <defs>
          <linearGradient id="gFb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <rect width="240" height="84" fill="url(#gFb)" />
        <circle cx="120" cy="42" r="24" fill="#ffffff" fillOpacity="0.18" />
        <path d="M124 31h-4a5 5 0 0 0-5 5v4h-4v5h4v11h5V45h4l1-5h-5v-3.5c0-.8.7-1.5 1.5-1.5H124v-4z" fill="#ffffff" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 84" className="dalil-card-svg">
      <defs>
        <linearGradient id="gRank" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect width="240" height="84" fill="url(#gRank)" />
      <rect x="92" y="42" width="16" height="24" rx="3" fill="#ffffff" fillOpacity="0.3" />
      <rect x="112" y="28" width="16" height="38" rx="3" fill="#fde047" />
      <rect x="132" y="36" width="16" height="30" rx="3" fill="#ffffff" fillOpacity="0.3" />
      <circle cx="120" cy="19" r="5" fill="#ffffff" />
    </svg>
  );
}

function VolunteersDirectory({ onSwitchToRanking }) {
  const [dalilOffices, setDalilOffices] = useState(DEFAULT_OFFICES);
  const [quickLinks, setQuickLinks] = useState(DEFAULT_QUICK_LINKS);
  const [query, setQuery] = useState('');
  const [selectedGov, setSelectedGov] = useState('');
  const [selectedOfficeFilter, setSelectedOfficeFilter] = useState('');
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    async function fetchDirectoryFromSupabase() {
      try {
        const [offRes, linkRes] = await Promise.all([
          supabase.from('volunteer_offices').select('*').order('sort_order', { ascending: true }),
          supabase.from('volunteer_quick_links').select('*').order('sort_order', { ascending: true })
        ]);
        if (!offRes.error && offRes.data && offRes.data.length > 0) {
          setDalilOffices(offRes.data);
        }
        if (!linkRes.error && linkRes.data && linkRes.data.length > 0) {
          setQuickLinks(linkRes.data);
        }
      } catch (err) {
        console.error('Fallback to built-in directory data:', err);
      }
    }
    fetchDirectoryFromSupabase();
  }, []);

  function handleCopy(text, key) {
    navigator.clipboard?.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(''), 1800);
  }

  const allGovernorates = useMemo(() => {
    const set = new Set();
    dalilOffices.forEach(o => (o.governorates || []).forEach(g => set.add(g)));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ar'));
  }, [dalilOffices]);

  const filteredOffices = useMemo(() => {
    const q = normalizeAr(query);
    return dalilOffices.filter(o => {
      if (selectedGov && !(o.governorates || []).includes(selectedGov)) return false;
      if (selectedOfficeFilter && o.office_name !== selectedOfficeFilter) return false;
      if (!q) return true;
      const haystack = normalizeAr([
        o.office_name,
        ...(o.governorates || []),
        o.address,
        o.coordinator_name,
        o.coordinator_note,
        o.phone,
        o.email
      ].join(' '));
      return haystack.includes(q);
    });
  }, [dalilOffices, query, selectedGov, selectedOfficeFilter]);

  function formatWaLink(phone, officeName) {
    const digits = String(phone || '').replace(/\D/g, '');
    const intl = digits.startsWith('0') ? '20' + digits.slice(1) : digits;
    const msg = encodeURIComponent(`السلام عليكم، أتواصل مع حضرتك بخصوص التطوع في مؤسسة مصر الخير - مكتب ${officeName}`);
    return `https://wa.me/${intl}?text=${msg}`;
  }

  function formatFullOfficeText(o) {
    return [
      `مؤسسة مصر الخير - قطاع التطوع`,
      `المكتب الإقليمي: ${o.office_name}`,
      `المحافظات التابعة: ${(o.governorates || []).join('، ')}`,
      `مسؤول التطوع: ${o.coordinator_name}${o.coordinator_note ? ` (${o.coordinator_note})` : ''}`,
      `رقم التواصل: ${o.phone}`,
      `البريد الإلكتروني: ${o.email}`,
      `العنوان: ${o.address}`
    ].join('\n');
  }

  return (
    <div className="dalil-wrapper">
      <style>{`
        .dalil-wrapper { direction: rtl; text-align: right; margin-top: 8px; }
        .dalil-cards-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }
        @media (max-width: 1100px) {
          .dalil-cards-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .dalil-cards-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        }
        .dalil-qcard {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .dalil-qcard:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 104, 56, 0.10);
        }
        .dalil-card-svg { width: 100%; height: 74px; display: block; }
        .dalil-qcard-body { padding: 12px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
        .dalil-qcard-title { font-size: 14px; font-weight: 800; color: #0f172a; margin: 0 0 4px; }
        .dalil-qcard-sub { font-size: 11.5px; color: #64748b; margin: 0 0 12px; line-height: 1.45; }
        .dalil-qcard-actions { display: flex; gap: 6px; }
        .dalil-btn-open {
          flex: 1;
          background: #006838;
          color: #ffffff;
          border: none;
          border-radius: 9px;
          padding: 7px 10px;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          font-family: inherit;
        }
        .dalil-btn-open:hover { background: #004d29; }
        .dalil-btn-copy {
          background: #f1f5f9;
          color: #334155;
          border: 1px solid #cbd5e1;
          border-radius: 9px;
          padding: 7px 10px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          white-space: nowrap;
        }
        .dalil-btn-copy:hover { background: #e2e8f0; }
        .dalil-filter-bar {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 14px 16px;
          margin-bottom: 16px;
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr auto;
          gap: 10px;
          align-items: center;
        }
        @media (max-width: 920px) {
          .dalil-filter-bar { grid-template-columns: 1fr; }
        }
        .dalil-input, .dalil-select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          font-size: 13.5px;
          font-family: inherit;
          background: #f8fafc;
          color: #0f172a;
          box-sizing: border-box;
        }
        .dalil-input:focus, .dalil-select:focus {
          outline: none;
          border-color: #006838;
          background: #ffffff;
        }
        .dalil-toolbar-actions { display: flex; gap: 8px; }
        .dalil-btn-ghost {
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          color: #334155;
          border-radius: 10px;
          padding: 10px 12px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          white-space: nowrap;
        }
        .dalil-btn-ghost:hover { background: #e2e8f0; }
        .dalil-meta-strip {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
          font-size: 13px;
          color: #475569;
        }
        .dalil-table-wrap {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          overflow-x: auto;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
        }
        .dalil-table {
          width: 100%;
          min-width: 920px;
          border-collapse: collapse;
          table-layout: fixed;
        }
        .dalil-table th {
          background: #006838;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          padding: 13px 14px;
          text-align: right;
          border-bottom: 2px solid #004d29;
        }
        .dalil-table td {
          padding: 14px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: top;
          font-size: 13.5px;
          color: #1e293b;
          line-height: 1.55;
        }
        .dalil-table tr:nth-child(even) td { background: #f8fafc; }
        .dalil-table tr:hover td { background: #f0fdf4; }
        .dalil-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #ecfdf5;
          color: #006838;
          font-weight: 800;
          font-size: 12.5px;
        }
        .dalil-office-title { font-size: 15px; font-weight: 800; color: #006838; margin-bottom: 8px; display: block; }
        .dalil-gov-list { display: flex; flex-wrap: wrap; gap: 6px; }
        .dalil-gov-pill {
          background: #eef2ff;
          color: #1e3a8a;
          border: 1px solid #c7d2fe;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }
        .dalil-gov-pill.highlight {
          background: #fef3c7;
          color: #92400e;
          border-color: #f59e0b;
        }
        .dalil-coord-name { font-size: 14.5px; font-weight: 800; color: #0f172a; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .dalil-temp-badge {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fcd34d;
          font-size: 11px;
          padding: 2px 7px;
          border-radius: 6px;
          font-weight: 700;
        }
        .dalil-contact-stack { display: flex; flex-direction: column; gap: 6px; }
        .dalil-contact-row { display: flex; gap: 6px; align-items: center; }
        .dalil-wa-link {
          flex: 1;
          background: #16a34a;
          color: #ffffff;
          text-decoration: none;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          text-align: center;
        }
        .dalil-wa-link:hover { background: #15803d; }
        .dalil-tel-link, .dalil-mail-link {
          flex: 1;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #0f172a;
          text-decoration: none;
          padding: 5px 9px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          direction: ltr;
          text-align: center;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .dalil-mini-copy {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #334155;
          border-radius: 8px;
          padding: 5px 8px;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          white-space: nowrap;
        }
        @media print {
          .topbar, .stats-grid, .tabs, .dalil-cards-grid, .dalil-filter-bar, .quote-band, footer, .dalil-mini-copy, .dalil-wa-link { display: none !important; }
          .dalil-table { min-width: 100% !important; }
        }
      `}</style>

      {/* الكروت الخمسة للروابط السريعة */}
      <div className="dalil-cards-grid">
        {quickLinks.map(item => {
          const isRankingCard = item.icon_key === 'ranking';
          return (
            <div className="dalil-qcard" key={item.id}>
              {getCardBanner(item.icon_key)}
              <div className="dalil-qcard-body">
                <div>
                  <h3 className="dalil-qcard-title">{item.title}</h3>
                  <p className="dalil-qcard-sub">{item.subtitle}</p>
                </div>
                <div className="dalil-qcard-actions">
                  {isRankingCard && onSwitchToRanking ? (
                    <button type="button" className="dalil-btn-open" onClick={onSwitchToRanking}>
                      عرض الترتيب
                    </button>
                  ) : (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="dalil-btn-open">
                      فتح الرابط ↗
                    </a>
                  )}
                  <button
                    type="button"
                    className="dalil-btn-copy"
                    onClick={() => handleCopy(item.url, `link-${item.id}`)}
                  >
                    {copiedId === `link-${item.id}` ? 'تم ✓' : 'نسخ'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* شريط البحث والتصفية */}
      <div className="dalil-filter-bar">
        <input
          type="text"
          className="dalil-input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="ابحث باسم المحافظة، المكتب، اسم المسؤول، الرقم، أو العنوان..."
        />
        <select className="dalil-select" value={selectedGov} onChange={e => setSelectedGov(e.target.value)}>
          <option value="">كل المحافظات (27 محافظة)</option>
          {allGovernorates.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select className="dalil-select" value={selectedOfficeFilter} onChange={e => setSelectedOfficeFilter(e.target.value)}>
          <option value="">كل المكاتب الإقليمية (15 مكتب)</option>
          {dalilOffices.map(o => (
            <option key={o.id} value={o.office_name}>مكتب {o.office_name}</option>
          ))}
        </select>
        <div className="dalil-toolbar-actions">
          {(query || selectedGov || selectedOfficeFilter) && (
            <button
              type="button"
              className="dalil-btn-ghost"
              onClick={() => { setQuery(''); setSelectedGov(''); setSelectedOfficeFilter(''); }}
            >
              إعادة ضبط
            </button>
          )}
          <button type="button" className="dalil-btn-ghost" onClick={() => window.print()}>
            طباعة الدليل
          </button>
        </div>
      </div>

      <div className="dalil-meta-strip">
        <span>
          المعروض حالياً: <strong>{filteredOffices.length}</strong> من إجمالي <strong>{dalilOffices.length}</strong> مكاتب إقليمية تغطي <strong>27</strong> محافظة
        </span>
        {selectedGov && filteredOffices[0] && (
          <span style={{ color: '#006838', fontWeight: 700 }}>
            محافظة {selectedGov} تتبع مكتب: {filteredOffices[0].office_name} ({filteredOffices[0].coordinator_name})
          </span>
        )}
      </div>

      {/* الجدول الشامل المتوازن */}
      <div className="dalil-table-wrap">
        <table className="dalil-table">
          <thead>
            <tr>
              <th style={{ width: '54px' }}>#</th>
              <th style={{ width: '16%' }}>المكتب الإقليمي</th>
              <th style={{ width: '21%' }}>المحافظات التابعة</th>
              <th style={{ width: '29%' }}>العنوان الرسمي للمقر</th>
              <th style={{ width: '34%' }}>مسؤول التطوع وقنوات التواصل</th>
            </tr>
          </thead>
          <tbody>
            {filteredOffices.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '28px', color: '#64748b' }}>
                  لا توجد نتائج مطابقة لبحثك الحالي. جرّب مسح الفلاتر أو البحث بكلمة أخرى.
                </td>
              </tr>
            ) : (
              filteredOffices.map((o, idx) => (
                <tr key={o.id}>
                  <td><span className="dalil-num">{String(o.sort_order || idx + 1).padStart(2, '0')}</span></td>
                  <td>
                    <span className="dalil-office-title">مكتب {o.office_name}</span>
                    <button
                      type="button"
                      className="dalil-mini-copy"
                      onClick={() => handleCopy(formatFullOfficeText(o), `full-${o.id}`)}
                    >
                      {copiedId === `full-${o.id}` ? 'تم نسخ بيانات المكتب ✓' : 'نسخ بيانات المكتب'}
                    </button>
                  </td>
                  <td>
                    <div className="dalil-gov-list">
                      {(o.governorates || []).map(gov => {
                        const isMatch =
                          (selectedGov && gov === selectedGov) ||
                          (query && normalizeAr(gov).includes(normalizeAr(query)));
                        return (
                          <span key={gov} className={`dalil-gov-pill ${isMatch ? 'highlight' : ''}`}>
                            {gov}
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td>
                    <div style={{ marginBottom: '8px' }}>{o.address}</div>
                    <button
                      type="button"
                      className="dalil-mini-copy"
                      onClick={() => handleCopy(o.address, `addr-${o.id}`)}
                    >
                      {copiedId === `addr-${o.id}` ? 'تم نسخ العنوان ✓' : 'نسخ العنوان'}
                    </button>
                  </td>
                  <td>
                    <div className="dalil-coord-name">
                      <span>{o.coordinator_name}</span>
                      {o.coordinator_note && <span className="dalil-temp-badge">{o.coordinator_note}</span>}
                    </div>
                    <div className="dalil-contact-stack">
                      <div className="dalil-contact-row">
                        <a
                          href={formatWaLink(o.phone, o.office_name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="dalil-wa-link"
                        >
                          واتساب مباشر
                        </a>
                        <a href={`tel:${o.phone}`} className="dalil-tel-link">{o.phone}</a>
                        <button
                          type="button"
                          className="dalil-mini-copy"
                          onClick={() => handleCopy(o.phone, `ph-${o.id}`)}
                        >
                          {copiedId === `ph-${o.id}` ? 'تم ✓' : 'نسخ'}
                        </button>
                      </div>
                      <div className="dalil-contact-row">
                        <a href={`mailto:${o.email}`} className="dalil-mail-link">{o.email}</a>
                        <button
                          type="button"
                          className="dalil-mini-copy"
                          onClick={() => handleCopy(o.email, `em-${o.id}`)}
                        >
                          {copiedId === `em-${o.id}` ? 'تم ✓' : 'نسخ'}
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const initialTab = new URLSearchParams(window.location.search).get('tab') === 'dalil' ? 'dalil' : 'ranking';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [selectedOffice, setSelectedOffice] = useState(null);
  const [offices, setOffices] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [approvedCount, setApprovedCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState('');

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminTab, setAdminTab] = useState('new');
  const [adminOffices, setAdminOffices] = useState([]);
  const [activityTypes, setActivityTypes] = useState([]);
  const [pending, setPending] = useState([]);
  const [adminBusy, setAdminBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({
    office_id: '',
    activity_type_id: '',
    title: '',
    description: '',
    event_date: new Date().toISOString().slice(0, 10)
  });
  const [award, setAward] = useState({});
  const [manageList, setManageList] = useState([]);
  const [manageFilter, setManageFilter] = useState('all');
  const [manageSearch, setManageSearch] = useState('');
  const [manageBusy, setManageBusy] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState(null);

  async function loadDashboard() {
    setLoading(true);
    setConnectionError('');
    const [o, g, b, c, a] = await Promise.all([
      supabase.from('offices').select('id,name,sort_order,is_active').eq('is_active', true).order('sort_order'),
      supabase.from('office_governorates').select('office_id,governorates(name)'),
      supabase.from('leaderboard').select('office_id,office_name,total_points'),
      supabase.from('achievements').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
      supabase.from('achievements').select('id,office_id,title,event_date,reviewed_at,activity_types(name),offices(name)').eq('status', 'approved').order('reviewed_at', { ascending: false }).limit(8)
    ]);
    const errors = [o.error, g.error, b.error, c.error, a.error].filter(Boolean);
    if (errors.length) {
      console.error(errors);
      setConnectionError('تعذر تحميل بعض البيانات. راجع صلاحيات القراءة في Supabase.');
    }
    const gm = {};
    (g.data || []).forEach(x => {
      const n = x.governorates?.name;
      if (n) {
        gm[x.office_id] ||= [];
        gm[x.office_id].push(n);
      }
    });
    const bm = new Map((b.data || []).map(x => [x.office_id, Number(x.total_points || 0)]));
    const os = (o.data || [])
      .map((x, i) => ({
        ...x,
        governorates: (gm[x.id] || []).join(' • '),
        mark: marks[i] || x.name.slice(0, 2),
        points: bm.get(x.id) || 0
      }))
      .sort((x, y) => y.points - x.points || x.sort_order - y.sort_order);
    const latest = a.data || [];
    let pm = {};
    if (latest.length) {
      const p = await supabase.from('point_entries').select('achievement_id,points').in('achievement_id', latest.map(x => x.id));
      if (!p.error) (p.data || []).forEach(x => (pm[x.achievement_id] = (pm[x.achievement_id] || 0) + Number(x.points || 0)));
    }
    setOffices(os);
    setAchievements(
      latest.map(x => ({
        ...x,
        officeName: x.offices?.name || os.find(y => y.id === x.office_id)?.name || 'مكتب غير محدد',
        activityName: x.activity_types?.name || 'إنجاز تطوعي',
        points: pm[x.id] || 0
      }))
    );
    setApprovedCount(c.count || 0);
    setTotalPoints(os.reduce((s, x) => s + x.points, 0));
    setLoading(false);
  }

  async function verifyAdmin(user) {
    const { data, error } = await supabase.rpc('is_admin');
    if (error || data !== true) {
      await supabase.auth.signOut();
      setAdminUser(null);
      setAdminError('الحساب ده مش مضاف ضمن مسؤولي لوحة الإدارة.');
      return false;
    }
    setAdminUser(user);
    setAdminError('');
    await loadAdminData();
    return true;
  }

  async function loadAdminData() {
    setAdminBusy(true);
    const [o, t, p] = await Promise.all([
      supabase.from('offices').select('id,name').eq('is_active', true).order('sort_order'),
      supabase.from('activity_types').select('id,name,default_points,is_active').eq('is_active', true).order('name'),
      supabase.from('achievements').select('id,office_id,title,description,event_date,submitted_at,activity_types(name),offices(name)').eq('status', 'pending').order('submitted_at', { ascending: true })
    ]);
    if (o.error || t.error || p.error) setAdminError('تعذر تحميل بعض بيانات الإدارة. ' + (o.error?.message || t.error?.message || p.error?.message || ''));
    setAdminOffices(o.data || []);
    setActivityTypes(t.data || []);
    setPending(p.data || []);
    setAdminBusy(false);
  }

  useEffect(() => {
    loadDashboard();
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) verifyAdmin(data.session.user);
    });
  }, []);

  const filtered = useMemo(() => offices.filter(x => (x.name + x.governorates).includes(search.trim())), [offices, search]);
  const governorateCount = useMemo(() => new Set(offices.flatMap(x => x.governorates.split(' • ').filter(Boolean))).size, [offices]);

  async function login(e) {
    e.preventDefault();
    setLoginBusy(true);
    setAdminError('');
    const { data, error } = await supabase.auth.signInWithPassword({ email: loginEmail.trim(), password: loginPassword });
    if (error) {
      setAdminError('تعذر تسجيل الدخول: ' + error.message);
      setLoginBusy(false);
      return;
    }
    await verifyAdmin(data.user);
    setLoginBusy(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    setAdminUser(null);
    setAdminOpen(false);
    setNotice('');
  }

  async function submitAchievement(e) {
    e.preventDefault();
    setAdminBusy(true);
    setAdminError('');
    setNotice('');
    const payload = {
      office_id: Number(form.office_id),
      title: form.title.trim(),
      description: form.description.trim() || null,
      event_date: form.event_date || null,
      status: 'pending'
    };
    if (form.activity_type_id) payload.activity_type_id = Number(form.activity_type_id);
    const { error } = await supabase.from('achievements').insert(payload);
    if (error) setAdminError('لم يتم حفظ الإنجاز: ' + error.message);
    else {
      setNotice('تم إرسال الإنجاز للمراجعة بنجاح.');
      setForm({ ...form, title: '', description: '' });
      await loadAdminData();
    }
    setAdminBusy(false);
  }

  async function approveAchievement(item) {
    const points = Number(award[item.id] || 0);
    if (!Number.isFinite(points) || points < 0) {
      setAdminError('اكتب عدد نقاط صحيح.');
      return;
    }
    setAdminBusy(true);
    setAdminError('');
    setNotice('');
    const { error } = await supabase
      .from('achievements')
      .update({ status: 'approved', reviewed_by: adminUser.id, reviewed_at: new Date().toISOString() })
      .eq('id', item.id);
    if (error) {
      setAdminError('تعذر اعتماد الإنجاز: ' + error.message);
      setAdminBusy(false);
      return;
    }
    if (points > 0) {
      const p = await supabase.from('point_entries').insert({ achievement_id: item.id, points, reason: 'نقاط اعتماد الإنجاز' });
      if (p.error) {
        setAdminError('تم اعتماد الإنجاز، لكن تعذر تسجيل النقاط: ' + p.error.message);
        setAdminBusy(false);
        await loadAdminData();
        return;
      }
    }
    setNotice('تم اعتماد الإنجاز وتسجيل ' + points + ' نقطة.');
    await loadAdminData();
    await loadDashboard();
    setAdminBusy(false);
  }

  async function rejectAchievement(item) {
    if (!confirm('هل تريد رفض هذا الإنجاز؟')) return;
    setAdminBusy(true);
    const { error } = await supabase
      .from('achievements')
      .update({ status: 'rejected', reviewed_by: adminUser.id, reviewed_at: new Date().toISOString() })
      .eq('id', item.id);
    if (error) setAdminError('تعذر رفض الإنجاز: ' + error.message);
    else {
      setNotice('تم رفض الإنجاز.');
      await loadAdminData();
    }
    setAdminBusy(false);
  }

  async function loadManageList() {
    setManageBusy(true);
    const { data, error } = await supabase
      .from('achievements')
      .select('id,office_id,activity_type_id,title,description,event_date,status,submitted_at,offices(name),activity_types(name),point_entries(points)')
      .order('event_date', { ascending: false })
      .order('id', { ascending: false })
      .limit(1000);
    if (error) setAdminError('تعذر تحميل قائمة الإنجازات: ' + error.message);
    setManageList(
      (data || []).map(x => ({
        ...x,
        totalPoints: (x.point_entries || []).reduce((s, p) => s + Number(p.points || 0), 0)
      }))
    );
    setManageBusy(false);
  }

  async function logAudit(action, recordId, details) {
    const { error } = await supabase
      .from('audit_logs')
      .insert({ admin_id: adminUser?.id || null, action, table_name: 'achievements', record_id: String(recordId), details });
    if (error) console.warn('audit log failed', error);
  }

  function startEdit(x) {
    setAdminError('');
    setNotice('');
    setEditing(x);
    setEditForm({
      office_id: String(x.office_id ?? ''),
      activity_type_id: x.activity_type_id ? String(x.activity_type_id) : '',
      title: x.title || '',
      description: x.description || '',
      event_date: x.event_date || '',
      status: x.status,
      points: String(x.totalPoints)
    });
  }

  function cancelEdit() {
    setEditing(null);
    setEditForm(null);
  }

  async function saveEdit(e) {
    e.preventDefault();
    const item = editing;
    const points = Number(editForm.points || 0);
    if (!editForm.title.trim()) {
      setAdminError('عنوان الإنجاز مطلوب.');
      return;
    }
    if (!Number.isFinite(points) || points < 0) {
      setAdminError('اكتب عدد نقاط صحيح.');
      return;
    }
    setManageBusy(true);
    setAdminError('');
    setNotice('');
    const changes = {
      office_id: Number(editForm.office_id),
      activity_type_id: editForm.activity_type_id ? Number(editForm.activity_type_id) : null,
      title: editForm.title.trim(),
      description: editForm.description.trim() || null,
      event_date: editForm.event_date || item.event_date,
      status: editForm.status
    };
    if (editForm.status !== item.status) {
      changes.reviewed_by = editForm.status === 'pending' ? null : adminUser.id;
      changes.reviewed_at = editForm.status === 'pending' ? null : new Date().toISOString();
    }
    const { data, error } = await supabase.from('achievements').update(changes).eq('id', item.id).select('id');
    if (error || !data?.length) {
      setAdminError('تعذر حفظ التعديل: ' + (error?.message || 'الإنجاز غير موجود أو لا توجد صلاحية.'));
      setManageBusy(false);
      return;
    }
    const delta = Math.round((points - item.totalPoints) * 100) / 100;
    if (delta !== 0) {
      const p = await supabase.from('point_entries').insert({
        achievement_id: item.id,
        points: delta,
        entry_type: 'manual',
        reason: 'تعديل النقاط من لوحة الإدارة',
        created_by: adminUser.id
      });
      if (p.error) {
        setAdminError('تم حفظ بيانات الإنجاز، لكن تعذر تعديل النقاط: ' + p.error.message);
        setManageBusy(false);
        await loadManageList();
        return;
      }
    }
    await logAudit('update', item.id, {
      before: { office_id: item.office_id, activity_type_id: item.activity_type_id, title: item.title, description: item.description, event_date: item.event_date, status: item.status, points: item.totalPoints },
      after: { ...changes, points }
    });
    setNotice('تم حفظ تعديلات الإنجاز بنجاح.');
    cancelEdit();
    await Promise.all([loadManageList(), loadAdminData(), loadDashboard()]);
    setManageBusy(false);
  }

  async function deleteAchievement(x) {
    if (!confirm(`هل أنت متأكد من حذف الإنجاز «${x.title}»؟\nسيتم حذف نقاطه (${x.totalPoints}) نهائيًا، ولا يمكن التراجع عن الحذف.`)) return;
    setManageBusy(true);
    setAdminError('');
    setNotice('');
    const { data, error } = await supabase.from('achievements').delete().eq('id', x.id).select('id');
    if (error || !data?.length) {
      setAdminError('تعذر حذف الإنجاز: ' + (error?.message || 'الإنجاز غير موجود أو لا توجد صلاحية.'));
      setManageBusy(false);
      return;
    }
    await logAudit('delete', x.id, {
      office_id: x.office_id, office_name: x.offices?.name, activity_type_id: x.activity_type_id, title: x.title,
      description: x.description, event_date: x.event_date, status: x.status, points: x.totalPoints
    });
    if (editing?.id === x.id) cancelEdit();
    setNotice('تم حذف الإنجاز «' + x.title + '».');
    await Promise.all([loadManageList(), loadAdminData(), loadDashboard()]);
    setManageBusy(false);
  }

  const manageFiltered = useMemo(() => {
    const q = manageSearch.trim();
    return manageList.filter(
      x =>
        (manageFilter === 'all' || x.status === manageFilter) &&
        (!q || (x.title + ' ' + (x.description || '') + ' ' + (x.offices?.name || '')).includes(q))
    );
  }, [manageList, manageFilter, manageSearch]);

  function openDirectoryTab() {
    setActiveTab('dalil');
    document.getElementById('main-tabs-anchor')?.scrollIntoView({ behavior: 'smooth' });
  }

  const podium = offices.slice(0, 3);
  const remaining = filtered.filter(x => offices.indexOf(x) >= 3);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img
            src={mekLogo}
            alt="مصر الخير - إدارة التطوع"
            className="brand-mark"
            style={{ width: 68, height: 68, objectFit: 'contain', background: 'transparent', borderRadius: 0 }}
          />
          <div>
            <strong>مصر الخير</strong>
            <small>إدارة التطوع</small>
          </div>
        </div>
        <div className="top-actions" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="admin-btn"
            style={{ background: activeTab === 'dalil' ? '#006838' : '#ecfdf5', color: activeTab === 'dalil' ? '#ffffff' : '#006838', borderColor: '#006838' }}
            onClick={() => (activeTab === 'dalil' ? setActiveTab('ranking') : openDirectoryTab())}
          >
            {activeTab === 'dalil' ? '🏆 ترتيب المحافظات' : '📋 دليل مسؤولي التطوع'}
          </button>
          <span className="season">موسم التميز 2026</span>
          <button className="admin-btn" onClick={() => { setAdminOpen(true); setAdminError(''); }}>
            {adminUser ? 'لوحة الإدارة' : 'دخول الإدارة'} <b>↗</b>
          </button>
        </div>
      </header>

      <main>
        <section className="stats-grid">
          <div className="stat-card"><span className="stat-icon green">▦</span><div><small>المكاتب المشاركة</small><strong>{loading ? '…' : offices.length}</strong></div></div>
          <div className="stat-card"><span className="stat-icon gold">✦</span><div><small>الإنجازات المعتمدة</small><strong>{loading ? '…' : approvedCount}</strong></div></div>
          <div className="stat-card"><span className="stat-icon mint">◎</span><div><small>إجمالي نقاط المنافسة</small><strong>{loading ? '…' : totalPoints.toLocaleString('en-US')}</strong></div></div>
          <div className="stat-card"><span className="stat-icon region">⌖</span><div><small>المحافظات المغطاة</small><strong>{loading ? '…' : governorateCount}</strong></div></div>
        </section>

        <section className="content-section" id="main-tabs-anchor">
          <div className="section-heading">
            <div>
              <div className="section-kicker">{activeTab === 'dalil' ? 'دليل التواصل الرسمي' : 'لوحة المنافسة'}</div>
              <h2>{activeTab === 'dalil' ? 'دليل مكاتب ومسؤولي التطوع بالجمهورية' : 'رحلة التميز تبدأ من هنا'}</h2>
              <p>{activeTab === 'dalil' ? 'ابحث بمحافظتك للوصول المباشر لمسؤول التطوع وعنوان المكتب وروابط المتطوعين.' : 'تابع ترتيب المكاتب وأحدث الإنجازات أولًا بأول.'}</p>
            </div>
            <div className="live-pill"><span></span> {activeTab === 'dalil' ? '15 مكتب • 27 محافظة' : 'لوحة النتائج'}</div>
          </div>

          <div className="tabs">
            <button className={activeTab === 'ranking' ? 'active' : ''} onClick={() => setActiveTab('ranking')}>
              ترتيب المكاتب <span>{offices.length}</span>
            </button>
            <button className={activeTab === 'activities' ? 'active' : ''} onClick={() => setActiveTab('activities')}>
              آخر الإنجازات
            </button>
            <button className={activeTab === 'dalil' ? 'active' : ''} onClick={() => setActiveTab('dalil')}>
              دليل مسؤولي التطوع <span>15</span>
            </button>
          </div>

          {activeTab === 'dalil' ? (
            <VolunteersDirectory onSwitchToRanking={() => setActiveTab('ranking')} />
          ) : activeTab === 'ranking' ? (
            <div className="ranking-panel">
              <div className="podium-section">
                <div className="podium-heading"><span>🏆</span><div><strong>منصة التتويج</strong><small>أصحاب المراكز الأولى في المنافسة</small></div></div>
                {loading ? (
                  <div className="empty-state">جارٍ تحميل بيانات المكاتب...</div>
                ) : podium.length ? (
                  <div className="podium-grid">
                    {podium.map((x, i) => (
                      <button className={`podium-card podium-${i + 1}`} key={x.id} onClick={() => setSelectedOffice(x)}>
                        <span className="podium-medal">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                        <span className="podium-rank">المركز {i + 1}</span>
                        <span className="podium-avatar">{x.mark}</span>
                        <strong>{x.name}</strong>
                        <small>{x.governorates}</small>
                        <b className="podium-points">{x.points.toLocaleString('en-US')} <small>نقطة</small></b>
                        <span className="podium-base">{i === 0 ? 'الأول' : i === 1 ? 'الثاني' : 'الثالث'}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">لا توجد مكاتب لعرضها حاليًا.</div>
                )}
              </div>

              <div className="panel-toolbar">
                <div><strong>ترتيب جميع المكاتب</strong><small>من المركز الرابع حتى الخامس عشر — حسب النقاط المعتمدة</small></div>
                <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث عن مكتب..." /></label>
              </div>
              <div className="ranking-list">
                {loading && <div className="empty-state">جارٍ تحميل بيانات المكاتب...</div>}
                {!loading &&
                  remaining.map(x => (
                    <button className="office-row" key={x.id} onClick={() => setSelectedOffice(x)}>
                      <span className="rank-number">{String(offices.indexOf(x) + 1).padStart(2, '0')}</span>
                      <span className="office-avatar">{x.mark}</span>
                      <span className="office-info"><strong>{x.name}</strong><small>{x.governorates}</small></span>
                      <span className="points"><b>{x.points.toLocaleString('en-US')}</b><small>نقطة</small></span>
                      <span className="row-arrow">‹</span>
                    </button>
                  ))}
                {!loading && remaining.length === 0 && (
                  <div className="empty-state">{search ? 'لا توجد نتائج مطابقة بعد المراكز الثلاثة الأولى.' : 'لا توجد مكاتب إضافية حاليًا.'}</div>
                )}
              </div>
              <div className="panel-foot"><span>إجمالي المكاتب: {offices.length}</span><span>الترتيب يتحدث وفق النقاط المعتمدة</span></div>
            </div>
          ) : (
            <div className="activity-panel">
              {loading ? (
                <div className="activity-empty">جارٍ تحميل الإنجازات...</div>
              ) : achievements.length ? (
                achievements.map(x => (
                  <div className="activity-item" key={x.id}>
                    <div className="activity-mark">✦</div>
                    <div className="activity-info">
                      <strong>{x.title}</strong>
                      <small>{x.officeName} • {x.activityName}{x.event_date ? ' • ' + new Date(x.event_date).toLocaleDateString('ar-EG') : ''}</small>
                    </div>
                    <div className="activity-points">+{x.points.toLocaleString('en-US')}<small>نقطة</small></div>
                  </div>
                ))
              ) : (
                <div className="activity-empty">
                  <div className="empty-icon">✦</div>
                  <h3>لسه بنجهّز أول إنجاز!</h3>
                  <p>{connectionError || 'هتظهر هنا أحدث الإنجازات اللي تم اعتمادها وإضافة نقاط لها.'}</p>
                  <span className="muted-tag">بانتظار أول إنجاز حاصل على نقاط</span>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="quote-band"><span>“</span><div><strong>التميز مش مجرد ترتيب… التميز أثر بنسيبه.</strong><small>معًا نصنع فرقًا حقيقيًا في حياة الناس</small></div><b>مصر الخير</b></section>
      </main>

      <footer><span>© 2026 مصر الخير — كأس التميز</span><span>منصة المنافسة بين مكاتب المؤسسة</span></footer>

      {selectedOffice && (
        <div className="modal-backdrop" onClick={() => setSelectedOffice(null)}>
          <div className="office-modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelectedOffice(null)}>×</button>
            <div className="office-avatar large">{selectedOffice.mark}</div>
            <div className="section-kicker">ملف المكتب</div>
            <h2>{selectedOffice.name}</h2>
            <p>{selectedOffice.governorates}</p>
            <div className="modal-score"><strong>{selectedOffice.points.toLocaleString('en-US')}</strong><small>إجمالي النقاط المعتمدة</small></div>
          </div>
        </div>
      )}

      {adminOpen && (
        <div className="admin-overlay">
          <section className="admin-window">
            <button className="admin-close" onClick={() => setAdminOpen(false)}>×</button>
            {!adminUser ? (
              <div className="admin-login">
                <div className="section-kicker">مساحة محمية</div><h2>دخول الإدارة</h2><p>سجّل الدخول بحساب الإدارة المسجل في Supabase.</p>
                <form onSubmit={login}>
                  <label>البريد الإلكتروني<input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required autoComplete="username" /></label>
                  <label>كلمة المرور<input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required autoComplete="current-password" /></label>
                  <button className="admin-primary" disabled={loginBusy}>{loginBusy ? 'جارٍ التحقق...' : 'تسجيل الدخول'}</button>
                </form>
                {adminError && <div className="admin-error">{adminError}</div>}
              </div>
            ) : (
              <div className="admin-dashboard">
                <div className="admin-head"><div><div className="section-kicker">لوحة التحكم</div><h2>إدارة كأس التميز</h2><small>{adminUser.email}</small></div><button className="admin-logout" onClick={logout}>تسجيل الخروج</button></div>
                <div className="admin-tabs">
                  <button className={adminTab === 'new' ? 'selected' : ''} onClick={() => setAdminTab('new')}>إضافة إنجاز</button>
                  <button className={adminTab === 'review' ? 'selected' : ''} onClick={() => { setAdminTab('review'); loadAdminData(); }}>مراجعة الإنجازات ({pending.length})</button>
                  <button className={adminTab === 'manage' ? 'selected' : ''} onClick={() => { setAdminTab('manage'); cancelEdit(); loadManageList(); }}>تعديل / حذف الإنجازات</button>
                </div>
                {notice && <div className="admin-success">{notice}</div>}
                {adminError && <div className="admin-error">{adminError}</div>}
                {adminTab === 'new' ? (
                  <form className="achievement-form" onSubmit={submitAchievement}>
                    <h3>تسجيل إنجاز جديد</h3><p>سيتم حفظ الإنجاز بحالة «قيد المراجعة» ولن يدخل ترتيب المكاتب إلا بعد اعتماده.</p>
                    <label>المكتب<select required value={form.office_id} onChange={e => setForm({ ...form, office_id: e.target.value })}><option value="">اختر المكتب</option>{adminOffices.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
                    <label>نوع النشاط (اختياري)<select value={form.activity_type_id} onChange={e => setForm({ ...form, activity_type_id: e.target.value })}><option value="">غير محدد</option>{activityTypes.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
                    <label>عنوان الإنجاز<input required maxLength="180" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="مثال: زيارة دار مسنين" /></label>
                    <label>تفاصيل الإنجاز<textarea rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="اكتب ملخصًا للإنجاز..." /></label>
                    <label>تاريخ التنفيذ<input type="date" value={form.event_date} onChange={e => setForm({ ...form, event_date: e.target.value })} /></label>
                    <button className="admin-primary" disabled={adminBusy || !adminOffices.length}>{adminBusy ? 'جارٍ الحفظ...' : 'إرسال للمراجعة'}</button>
                    {!activityTypes.length && <small className="admin-hint">ملاحظة: لم تتم إضافة أنواع أنشطة في جدول activity_types حتى الآن؛ يمكنك تسجيل الإنجاز بدون تحديد النوع.</small>}
                  </form>
                ) : adminTab === 'manage' ? (
                  <div className="pending-list">
                    <h3>كل الإنجازات</h3>
                    <div className="manage-toolbar">
                      <input value={manageSearch} onChange={e => setManageSearch(e.target.value)} placeholder="ابحث بالعنوان أو المكتب..." />
                      <select value={manageFilter} onChange={e => setManageFilter(e.target.value)}>
                        <option value="all">كل الحالات</option>
                        <option value="approved">معتمد</option>
                        <option value="pending">قيد المراجعة</option>
                        <option value="rejected">مرفوض</option>
                      </select>
                    </div>
                    {manageBusy && !manageList.length ? (
                      <p>جارٍ تحميل البيانات...</p>
                    ) : !manageFiltered.length ? (
                      <div className="admin-empty">لا توجد إنجازات مطابقة.</div>
                    ) : (
                      manageFiltered.map(x =>
                        editing?.id === x.id && editForm ? (
                          <form className="pending-card edit-card" key={x.id} onSubmit={saveEdit}>
                            <div className="pending-title"><strong>تعديل الإنجاز</strong><small>رقم {x.id}</small></div>
                            <label>المكتب<select required value={editForm.office_id} onChange={e => setEditForm({ ...editForm, office_id: e.target.value })}><option value="">اختر المكتب</option>{adminOffices.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
                            <label>نوع النشاط<select value={editForm.activity_type_id} onChange={e => setEditForm({ ...editForm, activity_type_id: e.target.value })}><option value="">غير محدد</option>{activityTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
                            <label>عنوان الإنجاز<input required maxLength="180" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} /></label>
                            <label>تفاصيل الإنجاز<textarea rows="3" value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} /></label>
                            <div className="edit-row">
                              <label>تاريخ التنفيذ<input type="date" value={editForm.event_date} onChange={e => setEditForm({ ...editForm, event_date: e.target.value })} /></label>
                              <label>الحالة<select value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value })}><option value="approved">معتمد</option><option value="pending">قيد المراجعة</option><option value="rejected">مرفوض</option></select></label>
                              <label>إجمالي النقاط<input type="number" min="0" step="0.5" value={editForm.points} onChange={e => setEditForm({ ...editForm, points: e.target.value })} /></label>
                            </div>
                            {editForm.status !== 'approved' && Number(editForm.points) > 0 && <small className="admin-hint">النقاط لا تُحتسب في الترتيب إلا إذا كانت حالة الإنجاز «معتمد».</small>}
                            <div className="pending-actions">
                              <button className="admin-primary" disabled={manageBusy}>{manageBusy ? 'جارٍ الحفظ...' : 'حفظ التعديلات'}</button>
                              <button type="button" className="admin-logout" disabled={manageBusy} onClick={cancelEdit}>إلغاء</button>
                            </div>
                          </form>
                        ) : (
                          <article className="pending-card" key={x.id}>
                            <div className="pending-title">
                              <strong>{x.title} <span className={'status-badge status-' + x.status}>{x.status === 'approved' ? 'معتمد' : x.status === 'pending' ? 'قيد المراجعة' : 'مرفوض'}</span></strong>
                              <small>{x.offices?.name || 'مكتب غير محدد'} • {x.activity_types?.name || 'إنجاز تطوعي'} • {x.event_date || 'بدون تاريخ'} • {x.totalPoints.toLocaleString('en-US')} نقطة</small>
                            </div>
                            {x.description && <p>{x.description}</p>}
                            <div className="pending-actions">
                              <button className="admin-edit" disabled={manageBusy} onClick={() => startEdit(x)}>تعديل</button>
                              <button className="admin-reject" disabled={manageBusy} onClick={() => deleteAchievement(x)}>حذف</button>
                            </div>
                          </article>
                        )
                      )
                    )}
                  </div>
                ) : (
                  <div className="pending-list">
                    <h3>الإنجازات قيد المراجعة</h3>
                    {adminBusy ? (
                      <p>جارٍ تحميل البيانات...</p>
                    ) : !pending.length ? (
                      <div className="admin-empty">لا توجد إنجازات تنتظر المراجعة حاليًا.</div>
                    ) : (
                      pending.map(x => (
                        <article className="pending-card" key={x.id}>
                          <div className="pending-title"><strong>{x.title}</strong><small>{x.offices?.name || 'مكتب غير محدد'} • {x.event_date || 'بدون تاريخ'}</small></div>
                          {x.description && <p>{x.description}</p>}
                          <label>النقاط بعد الاعتماد<input type="number" min="0" step="0.5" value={award[x.id] ?? ''} onChange={e => setAward({ ...award, [x.id]: e.target.value })} placeholder="اكتب النقاط" /></label>
                          <div className="pending-actions"><button className="admin-primary" disabled={adminBusy} onClick={() => approveAchievement(x)}>اعتماد وتسجيل النقاط</button><button className="admin-reject" disabled={adminBusy} onClick={() => rejectAchievement(x)}>رفض</button></div>
                        </article>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
