interface ProcessStripProps {
  steps: string[];
}

export function ProcessStrip({ steps }: ProcessStripProps) {
  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-8 sm:gap-12">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-lg mb-3 mx-auto">
                  {index + 1}
                </div>
                <p className="text-[#0F172A] font-semibold">{step}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden sm:block w-12 h-0.5 bg-gray-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
