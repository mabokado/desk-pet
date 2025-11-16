import React from 'react';
import type { PetCustomization } from './pet-sprites';

type CustomizationOption = keyof PetCustomization;
type OptionValue<T extends CustomizationOption> = PetCustomization[T];

interface PanelProps {
  customization: PetCustomization;
  setCustomization: React.Dispatch<React.SetStateAction<PetCustomization>>;
  onClose: () => void;
}

const options: { [K in CustomizationOption]: { label: string; values: Record<OptionValue<K>, string> } } = {
  hair: {
    label: '털 길이',
    values: { short: '짧음', medium: '중간', long: '김' },
  },
  ears: {
    label: '귀 모양',
    values: { round: '둥근', pointy: '뾰족', floppy: '축 처짐' },
  },
  tail: {
    label: '꼬리 모양',
    values: { short: '짧음', long: '김', fluffy: '풍성' },
  },
};

const CustomizationPanel: React.FC<PanelProps> = ({ customization, setCustomization, onClose }) => {
  const handleOptionChange = <T extends CustomizationOption>(option: T, value: OptionValue<T>) => {
    setCustomization(prev => ({ ...prev, [option]: value }));
  };

  return (
    <div className="absolute inset-0 bg-black/20 z-10 flex items-center justify-center" onClick={onClose}>
      <div
        className="relative w-full max-w-sm p-6 bg-white/80 rounded-lg shadow-xl backdrop-blur-md"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-2 right-2 p-1 text-gray-500 hover:text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">반려동물 꾸미기</h2>
        <div className="space-y-4">
          {(Object.keys(options) as CustomizationOption[]).map(optionKey => (
            <div key={optionKey}>
              <h3 className="font-semibold text-gray-700 mb-2">{options[optionKey].label}</h3>
              <div className="flex space-x-2">
                {(Object.keys(options[optionKey].values) as OptionValue<typeof optionKey>[]).map(valueKey => (
                  <button
                    key={valueKey}
                    onClick={() => handleOptionChange(optionKey, valueKey)}
                    className={`flex-1 py-2 px-3 text-sm rounded-md transition-all duration-200
                      ${customization[optionKey] === valueKey
                        ? 'bg-gray-800 text-white shadow-md'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                  >
                    {options[optionKey].values[valueKey]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizationPanel;
