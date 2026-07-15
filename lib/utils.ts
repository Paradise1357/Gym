import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000) return (num / 1000).toFixed(1) + "k";
  return num.toString();
}

export function calculateBMI(weight: number, height: number): number {
  return weight / (height / 100) ** 2;
}

export function getBMICategory(bmi: number): {
  category: string;
  color: string;
  description: string;
} {
  if (bmi < 18.5)
    return {
      category: "Underweight",
      color: "#3b82f6",
      description: "Consider a nutrition plan to build healthy mass.",
    };
  if (bmi < 25)
    return {
      category: "Normal Weight",
      color: "#22c55e",
      description: "Great! Maintain your healthy lifestyle.",
    };
  if (bmi < 30)
    return {
      category: "Overweight",
      color: "#f59e0b",
      description: "Our trainers can help you reach your ideal weight.",
    };
  return {
    category: "Obese",
    color: "#F5A623",
    description: "Let us create a personalized program for you.",
  };
}
