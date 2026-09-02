import { Request } from 'express';
import { UAParser } from 'ua-parser-js';

export function getDetailedDeviceInfo(req: Request) {
  const userAgent = req.headers['user-agent'] || '';
  
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  const device = result.device;
  const os = result.os;
  const browser = result.browser;

  // === Основная логика ===
  
  // Мобильные устройства
  if (device.type === 'mobile') {
    if (device.vendor) {
      return `${device.vendor} ${device.model || ''}`.trim();
    }
    if (os.name?.includes('Android')) return 'Android Phone';
    if (os.name?.includes('iOS')) return 'iPhone';
    return 'Mobile Device';
  }

  // Планшеты
  if (device.type === 'tablet') {
    if (device.vendor === 'Apple') return 'iPad';
    return 'Tablet';
  }

  // Десктопы
  if (os.name) {
    if (os.name.includes('Windows')) {
      return os.version ? `Windows ${os.version}` : 'Windows PC';
    }
    if (os.name.includes('macOS') || os.name.includes('Mac OS')) {
      return os.version ? `macOS ${os.version}` : 'Mac';
    }
    if (os.name.includes('Linux')) {
      if (os.version?.toLowerCase().includes('ubuntu')) return 'Ubuntu';
      if (os.version?.toLowerCase().includes('fedora')) return 'Fedora';
      return 'Linux';
    }
    if (os.name.includes('Chrome OS')) return 'Chromebook';
  }

  // Fallback
  if (browser.name) {
    return `${browser.name} Browser`;
  }

  return 'Unknown Device';
}