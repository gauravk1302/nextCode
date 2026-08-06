import React from "react";
import { Loader2, Check } from "lucide-react";

interface LoadingStepProps {
  currentStep: number;
  step: number;
  label: string;
}

const LoadingStep: React.FC<LoadingStepProps> = ({
  currentStep,
  step,
  label,
}) => (
  <div className="flex items-center gap-3 py-1.5 px-2">
    <div
      className={`flex items-center justify-center rounded-full p-1.5 transition-colors duration-200 ${
        currentStep === step
          ? "bg-red-100"
          : currentStep > step
          ? "bg-green-100"
          : "bg-gray-100"
      }`}
    >
      {currentStep > step ? (
        <Check className="h-4 w-4 text-green-600 stroke-[2.5]" />
      ) : currentStep === step ? (
        <Loader2 className="h-4 w-4 text-red-500 animate-spin" />
      ) : (
        <div className="h-4 w-4 rounded-full bg-gray-300" />
      )}
    </div>

    <span
      className={`text-sm transition-colors duration-200 ${
        currentStep === step
          ? "text-red-600 font-medium"
          : currentStep > step
          ? "text-green-600"
          : "text-gray-500"
      }`}
    >
      {label}
    </span>
  </div>
);

export default LoadingStep;