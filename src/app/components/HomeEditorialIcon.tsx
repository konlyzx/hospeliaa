const paths = {
  district: 'M3 21h18M5 21V10l5-3v14m0-9 4-3 5 3v9m-11-6v1m0 2v1m5-5v1m0 2v1m3-4v1m0 2v1M18 7a2 2 0 1 0-4 0c0 1.4 2 3 2 3s2-1.6 2-3Z',
  guide: 'M6 4h11a2 2 0 0 1 2 2v13H7a2 2 0 0 0 0 4h12m-13-4V6a2 2 0 0 1 2-2m2 5h5m-5 4h5',
  key: 'M15.5 13a4.5 4.5 0 1 0-4.3-5.8L4 14.5V19h4v-3h3v-3l1.2-1.2a4.5 4.5 0 0 0 3.3 1.2Zm1-5h.01',
  company: 'M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1M9 14h1m4 0h1m-4 7v-3h2v3',
  search: 'M3 10.5 10 5l7 5.5M5 10v9h7m1-5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm6 2.5 3 3',
  shield: 'M12 3c2.4 1.8 5 2.9 8 3.2v5.2c0 4.8-3.5 8.2-8 10.6-4.5-2.4-8-5.8-8-10.6V6.2A17 17 0 0 0 12 3Zm-3.5 9 2.4 2.5 4.8-5',
  clock: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0Zm8-4v4l3 2m-9-10L3 7m15-3 3 3',
  chat: 'M6 18H4l1-3a7 7 0 0 1-1.4-4.3C3.6 6.4 7.4 3 12 3s8.4 3.4 8.4 7.7-3.8 7.8-8.4 7.8c-1 0-2-.2-3-.5l-3 1v-1Zm2.5-7h.01m3.49 0h.01m3.49 0h.01',
  phone: 'M6 4h3l2 4-2.5 2a13 13 0 0 0 5.5 5.5L16 13l4 2v3c0 1-1 2-2 2A16 16 0 0 1 4 6c0-1 1-2 2-2Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
}

export default function HomeEditorialIcon({ name, className }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
