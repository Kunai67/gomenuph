export function getOrCreateSessionId(): string {
  const SESSION_KEY = 'roastm3_session_id';
  const SESSION_DURATION = 30 * 60 * 1000;
  
  const stored = localStorage.getItem(SESSION_KEY);
  const storedTime = localStorage.getItem(`${SESSION_KEY}_time`);
  
  if (stored && storedTime) {
    const elapsed = Date.now() - parseInt(storedTime, 10);
    if (elapsed < SESSION_DURATION) {
      localStorage.setItem(`${SESSION_KEY}_time`, Date.now().toString());
      return stored;
    }
  }
  
  const newSessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  localStorage.setItem(SESSION_KEY, newSessionId);
  localStorage.setItem(`${SESSION_KEY}_time`, Date.now().toString());
  return newSessionId;
}

export function getDeviceType(): 'mobile' | 'desktop' | 'tablet' {
  if (typeof window === 'undefined') return 'desktop';
  
  const userAgent = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;
  
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(userAgent)) {
    return 'tablet';
  }
  
  if (/mobile|iphone|ipod|android|blackberry|opera mini|opera mobi|skyfire|maemo|windows phone|palm|iemobile|symbian|symbianos|fennec/i.test(userAgent)) {
    return 'mobile';
  }
  
  if (width < 768) {
    return 'mobile';
  } else if (width >= 768 && width < 1024) {
    return 'tablet';
  }
  
  return 'desktop';
}

export function formatDateForRange(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
}

export function exportToCSV(data: any[], filename: string) {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function hashIP(ip: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip + 'roastm3-salt');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex.substring(0, 16);
}

export function getClientIP(): string {
  return 'client-side';
}
