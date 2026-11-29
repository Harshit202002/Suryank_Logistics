import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#063846', color: '#fff' }}>
        <div style={{ fontSize: 32, color: '#38BDF8', fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>Pan-India Truck Freight & Warehousing</div>
        <div style={{ fontSize: 28, color: '#B7D0D8', marginTop: 24 }}>Connecting city godowns for manufacturers, vendors & customers across India</div>
      </div>
    ),
    size
  );
}
