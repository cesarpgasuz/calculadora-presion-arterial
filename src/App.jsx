import React, { useState } from 'react';
import { 
  Heart, 
  Activity, 
  AlertCircle, 
  CheckCircle, 
  Info, 
  ArrowRight,
  Droplets,
  Zap,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  RotateCcw,
  AlertOctagon
} from 'lucide-react';
import { classifyBloodPressure } from './utils/bloodPressureClassifier';

function App() {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    setError('');
    
    if (!systolic || !diastolic) {
      setError('Por favor ingresa los valores de presión');
      return;
    }

    const sys = Number(systolic);
    const dias = Number(diastolic);

    if (isNaN(sys) || isNaN(dias)) {
      setError('Por favor ingresa valores numéricos válidos');
      return;
    }

    const classification = classifyBloodPressure(sys, dias);
    setResult({
      systolic: sys,
      diastolic: dias,
      pulse: pulse,
      ...classification
    });
  };

  const clearForm = () => {
    setSystolic('');
    setDiastolic('');
    setPulse('');
    setResult(null);
    setError('');
  };

  // Función para determinar qué categorías están checkeadas
  const getCheckedCategories = () => {
    if (!result) return {};
    
    const sys = result.systolic;
    const dias = result.diastolic;
    
    return {
      baja: sys < 90 || dias < 60,
      normal: sys <= 120 && dias <= 80 && sys >= 90 && dias >= 60,
      elevada: sys >= 120 && sys <= 129 && dias < 80,
      alta1: (sys >= 130 && sys <= 139) || (dias >= 80 && dias <= 89),
      alta2: sys >= 140 || dias >= 90,
      crisis: sys > 180 || dias > 120
    };
  };

  const checked = getCheckedCategories();

  // Obtener colores y estilos según la categoría
  const getCategoryStyles = () => {
    if (!result) return {
      bg: 'bg-white',
      border: 'border-gray-200',
      icon: <Heart className="w-8 h-8 text-gray-400" />,
      iconBg: 'bg-gray-100'
    };
    
    switch(result.category) {
      case 'CRISIS HIPERTENSIVA':
        return {
          bg: 'bg-red-50',
          border: 'border-red-300',
          text: 'text-red-800',
          icon: <AlertOctagon className="w-8 h-8 text-red-600" />,
          iconBg: 'bg-red-100'
        };
      case 'ALTA ETAPA 2':
        return {
          bg: 'bg-red-50',
          border: 'border-red-300',
          text: 'text-red-800',
          icon: <TrendingUp className="w-8 h-8 text-red-600" />,
          iconBg: 'bg-red-100'
        };
      case 'ALTA ETAPA 1':
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-300',
          text: 'text-orange-800',
          icon: <Zap className="w-8 h-8 text-orange-600" />,
          iconBg: 'bg-orange-100'
        };
      case 'ELEVADA':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-300',
          text: 'text-yellow-800',
          icon: <Activity className="w-8 h-8 text-yellow-600" />,
          iconBg: 'bg-yellow-100'
        };
      case 'NORMAL':
        return {
          bg: 'bg-green-50',
          border: 'border-green-300',
          text: 'text-green-800',
          icon: <CheckCircle className="w-8 h-8 text-green-600" />,
          iconBg: 'bg-green-100'
        };
      case 'BAJA':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-300',
          text: 'text-blue-800',
          icon: <TrendingDown className="w-8 h-8 text-blue-600" />,
          iconBg: 'bg-blue-100'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-300',
          text: 'text-gray-800',
          icon: <Heart className="w-8 h-8 text-gray-600" />,
          iconBg: 'bg-gray-100'
        };
    }
  };

  const styles = getCategoryStyles();

  // Texto descriptivo según la categoría
  const getCategoryDescription = () => {
    if (!result) return '';
    
    switch(result.category) {
      case 'CRISIS HIPERTENSIVA':
        return '¡URGENTE! Busca atención médica inmediatamente.';
      case 'ALTA ETAPA 2':
        return 'Tu presión arterial es alta. Necesitas tomar acción. Consulta a tu médico.';
      case 'ALTA ETAPA 1':
        return 'Tu presión arterial es alta. Necesitas tomar acción. Consulta a tu médico. Cambios en el estilo de vida son necesarios y posiblemente medicación.';
      case 'ELEVADA':
        return 'Tu presión está ligeramente elevada. Considera mejorar tus hábitos.';
      case 'NORMAL':
        return '¡Excelente! Tu presión arterial está en el rango saludable.';
      case 'BAJA':
        return 'Tu presión está por debajo de lo normal. Si tienes síntomas como mareos, consulta a un médico.';
      default:
        return 'Consulta con un profesional de la salud.';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header con icono */}
        <div className="mb-6 flex items-center gap-2">
          <Heart className="w-7 h-7 text-purple-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Monitor de Presión</h1>
            <p className="text-gray-600 text-sm">
              Ingresa los valores de tu aparato para saber si tu presión arterial es normal
            </p>
          </div>
        </div>

        {/* Grid principal - proporciones ajustadas */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Columna Izquierda - Formulario MÁS ANCHO (5 columnas) */}
          <div className="md:col-span-5">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-purple-600" />
                <h2 className="text-base font-semibold text-gray-700">Ingresa tus lecturas</h2>
              </div>

              <div className="space-y-4 flex-1 flex flex-col">
                {/* Sistólica */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sistólica (número de arriba)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={systolic}
                      onChange={(e) => setSystolic(e.target.value)}
                      placeholder="Ej: 137"
                      className="w-full px-3 py-3 pl-8 text-base rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-1 focus:ring-purple-200 transition-all"
                    />
                    <Heart className="w-4 h-4 text-gray-400 absolute left-2.5 top-3.5" />
                    <span className="absolute right-3 top-3 text-sm text-gray-400">mmHg</span>
                  </div>
                </div>

                {/* Diastólica */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Diastólica (número de abajo)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={diastolic}
                      onChange={(e) => setDiastolic(e.target.value)}
                      placeholder="Ej: 75"
                      className="w-full px-3 py-3 pl-8 text-base rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-1 focus:ring-purple-200 transition-all"
                    />
                    <Droplets className="w-4 h-4 text-gray-400 absolute left-2.5 top-3.5" />
                    <span className="absolute right-3 top-3 text-sm text-gray-400">mmHg</span>
                  </div>
                </div>

                {/* Pulso */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pulso <span className="text-gray-400 font-normal">(opcional)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={pulse}
                      onChange={(e) => setPulse(e.target.value)}
                      placeholder="Ej: 72"
                      className="w-full px-3 py-3 pl-8 text-base rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-1 focus:ring-purple-200 transition-all"
                    />
                    <Zap className="w-4 h-4 text-gray-400 absolute left-2.5 top-3.5" />
                    <span className="absolute right-3 top-3 text-sm text-gray-400">BPM</span>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <div className="flex gap-2 pt-4 mt-auto">
                  <button
                    onClick={calculate}
                    className="flex-1 bg-purple-600 text-white py-3 rounded-lg text-sm font-medium hover:bg-purple-700 transition-all duration-200 shadow-sm flex items-center justify-center gap-1"
                  >
                    Evaluar <ArrowRight className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={clearForm}
                    className="px-4 py-3 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-1 border border-gray-300"
                    title="Limpiar formulario"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Limpiar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Resultado + Tabla MÁS ESTRECHAS (7 columnas) */}
          <div className="md:col-span-7 space-y-5">
            {/* Resultado con colores dinámicos */}
            <div className={`rounded-xl shadow-sm border ${styles.border} ${styles.bg} p-5 transition-colors duration-300`}>
              {result ? (
                <div>
                  <div className="flex items-start gap-3">
                    <div className={`${styles.iconBg} p-2 rounded-lg`}>
                      {styles.icon}
                    </div>
                    <div className="flex-1">
                      <h2 className={`text-xl font-bold ${styles.text} mb-1`}>
                        {result.category}
                      </h2>
                      <p className={`text-sm ${styles.text} opacity-90 mb-3`}>
                        {getCategoryDescription()}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-3xl font-bold ${styles.text}`}>
                          {result.systolic}/{result.diastolic}
                        </span>
                        <span className={`text-sm ${styles.text} opacity-70`}>mmHg</span>
                        {result.pulse && (
                          <span className={`text-sm ${styles.text} opacity-70 ml-2 flex items-center gap-1`}>
                            <Zap className="w-3 h-3" />
                            Pulso: {result.pulse} BPM
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {result.emergency && (
                    <div className="mt-4 p-3 bg-red-200 border border-red-400 rounded-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-700" />
                      <p className="text-red-800 text-sm font-medium">
                        ¡Busca atención médica inmediata!
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 h-32">
                  <Heart className="w-8 h-8 text-gray-300" />
                  <p className="text-gray-400 text-sm">
                    Ingresa tus valores y presiona "Evaluar"
                  </p>
                </div>
              )}
            </div>

            {/* Tabla de referencia - UNA SOLA COLUMNA */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-purple-600" />
                <h3 className="text-base font-semibold text-gray-800">Tabla de referencia</h3>
              </div>
              
              <div className="space-y-2">
                {/* Baja */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.baja ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                  }`}>
                    {checked.baja && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <TrendingDown className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Baja</span>
                  <span className="ml-auto text-sm text-gray-500">{'< 90/60'}</span>
                </div>

                {/* Normal */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.normal ? 'bg-green-600 border-green-600' : 'border-gray-300'
                  }`}>
                    {checked.normal && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Normal</span>
                  <span className="ml-auto text-sm text-gray-500">{'< 120/80'}</span>
                </div>

                {/* Elevada */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.elevada ? 'bg-yellow-600 border-yellow-600' : 'border-gray-300'
                  }`}>
                    {checked.elevada && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <Activity className="w-4 h-4 text-yellow-600 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Elevada</span>
                  <span className="ml-auto text-sm text-gray-500">120-129 / {'< 80'}</span>
                </div>

                {/* Alta Etapa 1 */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.alta1 ? 'bg-orange-600 border-orange-600' : 'border-gray-300'
                  }`}>
                    {checked.alta1 && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <Zap className="w-4 h-4 text-orange-600 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Alta Etapa 1</span>
                  <span className="ml-auto text-sm text-gray-500">130-139 / 80-89</span>
                </div>

                {/* Alta Etapa 2 */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.alta2 ? 'bg-red-600 border-red-600' : 'border-gray-300'
                  }`}>
                    {checked.alta2 && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <TrendingUp className="w-4 h-4 text-red-600 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Alta Etapa 2</span>
                  <span className="ml-auto text-sm text-gray-500">{'≥ 140 / ≥ 90'}</span>
                </div>

                {/* Crisis */}
                <div className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                    checked.crisis ? 'bg-red-700 border-red-700' : 'border-gray-300'
                  }`}>
                    {checked.crisis && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <AlertOctagon className="w-4 h-4 text-red-700 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Crisis</span>
                  <span className="ml-auto text-sm text-gray-500">{'> 180 / > 120'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
            <Info className="w-3 h-3" />
            * Esta calculadora es solo para referencia. Siempre consulta con un profesional de la salud.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;