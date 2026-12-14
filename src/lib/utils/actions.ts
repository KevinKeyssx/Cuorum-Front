import { MAPS_URL } from '../data/tripticoData';

function getNextSunday(): Date {
  const now = new Date();
  const daysUntilSunday = (7 - now.getDay()) % 7;
  const target = new Date(now);
  if (daysUntilSunday === 0 && now.getHours() >= 10) {
    target.setDate(now.getDate() + 7);
  } else {
    target.setDate(now.getDate() + daysUntilSunday);
  }
  target.setHours(10, 0, 0, 0);
  return target;
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function formatLocalICSDate(date: Date): string {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}T${pad2(date.getHours())}${pad2(date.getMinutes())}00`;
}

function formatUTCStamp(date: Date): string {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`;
}

function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates and downloads a recurring Sunday 10:00 AM .ics calendar invitation.
 */
export function downloadSundayCalendarEvent(): void {
  const start = getNextSunday();
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const stamp = formatUTCStamp(new Date());

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Quorum de Elderes Barrio La Cisterna//Triptico Digital//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:reunion-dominical-la-cisterna-${start.getTime()}@barriolacisterna.cl`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${formatLocalICSDate(start)}`,
    `DTEND:${formatLocalICSDate(end)}`,
    'RRULE:FREQ=WEEKLY;BYDAY=SU',
    'SUMMARY:Reunión Dominical — Barrio La Cisterna',
    'DESCRIPTION:Te invitamos cordialmente a acompañarnos cada domingo a las 10:00 hrs (Reunión Sacramental y Clases) en el Barrio La Cisterna. ¡Todos son bienvenidos! Entrada libre y gratuita.',
    'LOCATION:Capilla Barrio La Cisterna, Fernández Albano 095, La Cisterna, Chile',
    `URL:${MAPS_URL}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  triggerFileDownload(
    icsLines.join('\r\n'),
    'reunion-dominical-barrio-la-cisterna.ics',
    'text/calendar;charset=utf-8'
  );
}

/**
 * Generates and downloads a digital business card (.vcf vCard) for the Elders Quorum.
 */
export function downloadQuorumVCard(): void {
  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Quórum de Élderes — Barrio La Cisterna',
    'ORG:La Iglesia de Jesucristo de los Santos de los Últimos Días;Quórum de Élderes Barrio La Cisterna',
    'TITLE:Fe en Acción, Hermandad y Servicio',
    'ADR;TYPE=WORK:;;Fernández Albano 095;La Cisterna;Región Metropolitana;;Chile',
    `URL:${typeof window !== 'undefined' ? window.location.href : MAPS_URL}`,
    'NOTE:Reuniones Dominicales todos los domingos a las 10:00 hrs (Reunión Sacramental y Clases). Capilla Barrio La Cisterna. ¡Todos son bienvenidos!',
    'END:VCARD',
  ];

  triggerFileDownload(
    vcardLines.join('\r\n'),
    'quorum-de-elderes-barrio-la-cisterna.vcf',
    'text/vcard;charset=utf-8'
  );
}

/**
 * Uses the Web Share API when available, otherwise copies the current link to clipboard.
 */
export async function shareDigitalTriptych(): Promise<'shared' | 'copied' | 'cancelled'> {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareData = {
    title: 'Quórum de Élderes — Barrio La Cisterna',
    text: 'Descubre el tríptico digital interactivo del Quórum de Élderes del Barrio La Cisterna: Fe en Acción, Hermandad y Servicio.',
    url: shareUrl,
  };

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(shareData);
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(shareUrl);
    return 'copied';
  }

  // Fallback copy
  const textarea = document.createElement('textarea');
  textarea.value = shareUrl;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  return 'copied';
}
