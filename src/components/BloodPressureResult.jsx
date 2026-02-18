const BloodPressureResult = ({ result, onReset }) => {
  if (!result) return null;

  return (
    <div className={`mt-8 p-6 rounded-xl ${result.bgColor} border-2 ${result.emergency ? 'border-red-500 animate-pulse' : 'border-transparent'}`}>
      <h2 className="text-2xl font-bold text-center mb-4">Resultado</h2>
      
      <div className="text-center mb-6">
        <p className="text-4xl font-bold mb-2">
          {result.systolic}/{result.diastolic}
        </p>
        <p className="text-sm text-gray-600">mmHg</p>
      </div>

      <div className={`text-center p-4 rounded-lg ${result.bgColor}`}>
        <p className={`text-xl font-bold ${result.color} mb-2`}>
          {result.category}
        </p>
        <p className="text-gray-700">
          {result.description}
        </p>
      </div>

      {result.emergency && (
        <div className="mt-4 p-4 bg-red-600 text-white rounded-lg text-center">
          <p className="font-bold text-lg">⚠️ ATENCIÓN MÉDICA URGENTE ⚠️</p>
          <p className="text-sm mt-2">Llama a emergencias o acude al hospital más cercano</p>
        </div>
      )}

      <button
        onClick={onReset}
        className="w-full mt-6 bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors"
      >
        Nueva Medición
      </button>
    </div>
  );
};

export default BloodPressureResult;