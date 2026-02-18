const BloodPressureForm = ({ 
  systolic, 
  diastolic, 
  setSystolic, 
  setDiastolic, 
  calculate, 
  error 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    calculate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Presión Sistólica (Alta)
        </label>
        <input
          type="number"
          value={systolic}
          onChange={(e) => setSystolic(e.target.value)}
          placeholder="Ej: 120"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
          min="30"
          max="300"
        />
        <p className="text-xs text-gray-500 mt-1">El número más alto en tu lectura</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Presión Diastólica (Baja)
        </label>
        <input
          type="number"
          value={diastolic}
          onChange={(e) => setDiastolic(e.target.value)}
          placeholder="Ej: 80"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
          min="20"
          max="200"
        />
        <p className="text-xs text-gray-500 mt-1">El número más bajo en tu lectura</p>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
      >
        Verificar Presión
      </button>
    </form>
  );
};

export default BloodPressureForm;