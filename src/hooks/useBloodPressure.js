import { useState } from 'react';
import { classifyBloodPressure } from '../utils/bloodPressureClassifier';

export const useBloodPressure = () => {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    setError('');
    
    if (!systolic || !diastolic) {
      setError('Por favor ingresa ambos valores');
      return;
    }

    const sys = Number(systolic);
    const dias = Number(diastolic);

    if (isNaN(sys) || isNaN(dias)) {
      setError('Por favor ingresa valores numéricos válidos');
      return;
    }

    if (sys < 30 || sys > 300 || dias < 20 || dias > 200) {
      setError('Los valores ingresados no son realistas para presión arterial');
      return;
    }

    const classification = classifyBloodPressure(sys, dias);
    setResult({
      systolic: sys,
      diastolic: dias,
      ...classification
    });
  };

  const reset = () => {
    setSystolic('');
    setDiastolic('');
    setResult(null);
    setError('');
  };

  return {
    systolic,
    diastolic,
    result,
    error,
    setSystolic,
    setDiastolic,
    calculate,
    reset
  };
};