//FUNCIONES COMUNES DE LOS COMPONENTES DE DIPLI (MISMO CRITERIO DE equipos-transportes.constantes.ts Y DEL FORMULARIO DE
//PROYECCIONES DE TÉCNICO-MECÁNICAS DE DINCO):

const dosDigitos = (valor: number): string => String(valor).padStart(2, '0');

function fechaLocalParaInput(fecha: Date): string {
  return `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}T${dosDigitos(fecha.getHours())}:${dosDigitos(fecha.getMinutes())}`;
}

//FECHA Y HORA LOCAL ACTUAL EN FORMATO YYYY-MM-DDTHH:mm DE <input type="datetime-local">. NO SE USA Date.toISOString() PORQUE
//DEVUELVE LA HORA EN UTC (5 HORAS ADELANTADA EN COLOMBIA):
export function fechaHoraActualParaInputDipli(): string {
  return fechaLocalParaInput(new Date());
}

//NORMALIZA LA FECHA DEL BACKEND AL FORMATO YYYY-MM-DDTHH:mm DE <input type="datetime-local">. COMO ES java.util.Date PUEDE LLEGAR
//COMO MILISEGUNDOS, COMO TEXTO ISO CON ZONA HORARIA O COMO TEXTO DE ORACLE:
export function fechaParaInputDipli(fecha: unknown): string {
  if (fecha === null || fecha === undefined || fecha === '') return '';
  if (typeof fecha === 'number' || /^\d+$/.test(String(fecha))) return fechaLocalParaInput(new Date(Number(fecha)));
  const texto = String(fecha);
  if (/([+-]\d{2}:?\d{2}|Z)$/.test(texto)) {
    const local = new Date(texto);
    if (!isNaN(local.getTime())) return fechaLocalParaInput(local);
  }
  const sinEspacio = texto.replace(' ', 'T');
  return sinEspacio.length > 16 ? sinEspacio.slice(0, 16) : sinEspacio;
}

//JACKSON EXIGE SEGUNDOS EN EL TEXTO ISO DE UN java.util.Date Y EL <input type="datetime-local"> SOLO ENVÍA MINUTOS:
export function fechaParaBackendDipli(fecha: unknown): string {
  const texto = String(fecha ?? '').trim();
  return texto.length === 16 ? `${texto}:00` : texto;
}

//FECHA PARA MOSTRAR EN TABLAS Y VISTAS: dd/MM/yyyy HH:mm.
export function formatearFechaDipli(fecha: unknown): string {
  const valor = fechaParaInputDipli(fecha);
  const partes = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(valor);
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]} ${partes[4]}:${partes[5]}` : (valor || '-');
}

//VALORES EN PESOS (LAS COLUMNAS SON TEXTO, EJ. "280000.00"):
export function formatearValorDipli(valor: unknown): string {
  const numero = Number(String(valor ?? '').replace(/,/g, ''));
  if (valor === null || valor === undefined || String(valor).trim() === '' || isNaN(numero)) return String(valor ?? '') || '-';
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(numero);
}

export function aMayusculasDipli(valor: unknown): string {
  return String(valor ?? '').trim().toUpperCase();
}
