export const classifyBloodPressure = (systolic, diastolic) => {
  // Crisis
  if (systolic > 180 || diastolic > 120) {
    return {
      category: 'CRISIS HIPERTENSIVA',
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      icon: 'AlertOctagon',
      description: '¡URGENTE! Busca atención médica inmediatamente.',
      emergency: true
    };
  }

  // Alta Etapa 2
  if (systolic >= 140 || diastolic >= 90) {
    return {
      category: 'ALTA ETAPA 2',
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      icon: 'TrendingUp',
      description: 'Tu presión arterial es alta. Necesitas tomar acción. Consulta a tu médico.',
      emergency: false
    };
  }

  // Alta Etapa 1
  if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
    return {
      category: 'ALTA ETAPA 1',
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      icon: 'Zap',
      description: 'Tu presión arterial es alta. Necesitas tomar acción. Consulta a tu médico. Cambios en el estilo de vida son necesarios y posiblemente medicación.',
      emergency: false
    };
  }

  // Elevada
  if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
    return {
      category: 'ELEVADA',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-300',
      icon: 'Activity',
      description: 'Tu presión está ligeramente elevada. Considera mejorar tus hábitos.',
      emergency: false
    };
  }

  // Normal
  if (systolic < 120 && diastolic < 80 && systolic >= 90 && diastolic >= 60) {
    return {
      category: 'NORMAL',
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-300',
      icon: 'CheckCircle',
      description: '¡Excelente! Tu presión arterial está en el rango saludable.',
      emergency: false
    };
  }

  // Baja
  if (systolic < 90 || diastolic < 60) {
    return {
      category: 'BAJA',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      icon: 'TrendingDown',
      description: 'Tu presión está por debajo de lo normal. Si tienes síntomas como mareos, consulta a un médico.',
      emergency: false
    };
  }

  return {
    category: 'RANGO NO CLASIFICADO',
    color: 'text-gray-700',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-300',
    icon: 'Heart',
    description: 'Consulta con un profesional de la salud.',
    emergency: false
  };
};