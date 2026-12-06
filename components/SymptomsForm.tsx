
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
  Loader2,
} from "lucide-react";

import { useApp } from "@/lib/context";
import type { PredictionResult, RiskLevel } from "@/lib/types";
import {
  CLINICAL_FEATURES,
  type ClinicalFeature,
  type ClinicalPatient,
  type ClinicalRiskResult,
} from "@/lib/clinicalRisk";
import { cn } from "@/lib/utils";

/* ============================================================
   FIELD CONFIGURATION
   ============================================================ */

type FieldConfig = {
  feature: ClinicalFeature;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  category: string;
};

const FIELD_CONFIG: FieldConfig[] = [
  // PERSONAL INFORMATION
  {
    feature: "Age",
    label: "Age",
    description: "Patient's age in years.",
    min: 14,
    max: 73,
    step: 1,
    category: "Personal Information",
  },
  {
    feature: "Gender",
    label: "Gender",
    description: "Select the patient's sex indicated in their birth certificate.",
    min: 1,
    max: 2,
    step: 1,
    category: "Personal Information",
  },

  // FAMILY & MEDICAL HISTORY
  {
    feature: "Genetic Risk",
    label: "Family History / Genetic Risk",
    description: "What is the extent of the patient’s family history or genetic predisposition to lung cancer? Select the option that best reflects the presence or level of inherited risk based on the patient’s family medical history.",
    min: 1,
    max: 7,
    step: 1,
    category: "Family & Medical History",
  },
  {
    feature: "chronic Lung Disease",
    label: "Chronic Lung Disease",
    description: "What is the patient’s history or current level of chronic lung disease, considering the presence, severity, or extent of any existing respiratory condition? Select the option that best reflects the patient’s medical history or current condition.",
    min: 1,
    max: 7,
    step: 1,
    category: "Family & Medical History",
  },

  // SMOKING HISTORY
  {
    feature: "Smoking",
    label: "Smoking History",
    description: "What is the patient’s history and extent of smoking exposure? Select the option that best represents their smoking habits, frequency, or duration of tobacco use.",
    min: 1,
    max: 8,
    step: 1,
    category: "Smoking History",
  },
  {
    feature: "Passive Smoker",
    label: "Secondhand Smoke Exposure",
    description: "What is the patient’s level of exposure to secondhand smoke? Select the option that best represents the frequency or extent of their exposure to tobacco smoke from other people.",
    min: 1,
    max: 8,
    step: 1,
    category: "Smoking History",
  },

  // LIFESTYLE FACTORS
  {
    feature: "Alcohol use",
    label: "Alcohol Consumption",
    description: "What is the patient’s level of alcohol consumption? Select the option that best represents the frequency and extent of their alcohol intake.",
    min: 1,
    max: 8,
    step: 1,
    category: "Lifestyle Factors",
  },
  {
    feature: "Balanced Diet",
    label: "Balanced Diet",
    description: "What is the patient’s level of adherence to a balanced diet? Select the option that best represents the regularity and variety of their food intake, including the consumption of nutritious and well-balanced meals.",
    min: 1,
    max: 7,
    step: 1,
    category: "Lifestyle Factors",
  },
  {
    feature: "Obesity",
    label: "Obesity",
    description: "What is the patient’s level of obesity based on their body weight and body composition? Select the option that best represents their weight status or degree of obesity.",
    min: 1,
    max: 7,
    step: 1,
    category: "Lifestyle Factors",
  },

  // ENVIRONMENTAL & OCCUPATIONAL EXPOSURE
  {
    feature: "Air Pollution",
    label: "Air Pollution Exposure",
    description: "What is the patient’s level of exposure to air pollution, including polluted air, smoke, vehicle emissions, and other airborne contaminants? Select the option that best represents the frequency, duration, and extent of their exposure.",
    min: 1,
    max: 8,
    step: 1,
    category: "Environmental & Occupational Exposure",
  },
  {
    feature: "Dust Allergy",
    label: "Dust Allergy",
    description: "What is the patient’s level of sensitivity or allergic reaction to dust? Select the option that best represents the severity or extent of their dust allergy based on their reported history or medical records.",
    min: 1,
    max: 8,
    step: 1,
    category: "Environmental & Occupational Exposure",
  },
  {
    feature: "OccuPational Hazards",
    label: "Occupational Hazards",
    description: "What is the patient’s level of occupational exposure to potentially harmful substances? Select the option that best represents the frequency and extent of their workplace exposure to dust, chemicals, fumes, or other hazardous materials.",
    min: 1,
    max: 8,
    step: 1,
    category: "Environmental & Occupational Exposure",
  },

  // MEDICAL SYMPTOMS
  {
    feature: "Chest Pain",
    label: "Chest Pain",
    description: "What is the patient’s level of chest pain? Select the option that best represents its severity, frequency, or extent based on the patient’s reported symptoms.",
    min: 1,
    max: 9,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Coughing of Blood",
    label: "Coughing Up Blood",
    description: "What is the extent of the patient’s coughing up blood (hemoptysis)? Select the option that best represents the frequency or severity of this symptom based on the patient’s reported experience.",
    min: 1,
    max: 9,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Fatigue",
    label: "Fatigue",
    description: "What is the patient’s level of fatigue or persistent tiredness? Select the option that best represents its severity, frequency, or impact on the patient’s daily activities.",
    min: 1,
    max: 9,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Weight Loss",
    label: "Weight Loss",
    description: "What is the extent of the patient’s weight loss? Select the option that best represents the amount, duration, or progression of weight loss, particularly if it occurred unintentionally.",
    min: 1,
    max: 8,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Shortness of Breath",
    label: "Shortness of Breath",
    description: "What is the patient’s level of shortness of breath (dyspnea)? Select the option that best represents its frequency, severity, and impact on the patient’s breathing during rest or physical activity.",
    min: 1,
    max: 9,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Wheezing",
    label: "Wheezing",
    description: "What is the patient’s level of wheezing? Select the option that best represents the frequency and severity of the whistling or rattling sound during breathing, based on the patient’s reported symptoms or clinical assessment.",
    min: 1,
    max: 8,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Swallowing Difficulty",
    label: "Difficulty Swallowing",
    description: "What is the patient’s level of difficulty swallowing (dysphagia)? Select the option that best represents the frequency and severity of difficulty or discomfort when swallowing food, liquids, or saliva.",
    min: 1,
    max: 8,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Clubbing of Finger Nails",
    label: "Clubbing of Fingernails",
    description: "What is the degree of fingernail clubbing observed in the patient? Select the option that best represents the extent of changes in the shape or curvature of the fingertips and nails based on clinical examination.",
    min: 1,
    max: 9,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Dry Cough",
    label: "Dry Cough",
    description: "What is the patient’s level of dry cough? Select the option that best represents its frequency, persistence, and severity, particularly when the cough occurs without producing mucus or phlegm.",
    min: 1,
    max: 7,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Frequent Cold",
    label: "Frequent Colds",
    description: "What is the frequency of the patient’s colds or recurring cold-like episodes? Select the option that best represents how often these episodes occur and how frequently the patient experiences them over a given period.",
    min: 1,
    max: 7,
    step: 1,
    category: "Medical Symptoms",
  },
  {
    feature: "Snoring",
    label: "Snoring",
    description: "What is the patient’s level of snoring? Select the option that best represents its frequency, regularity, and severity, based on the patient’s report or observations from someone who has heard them sleep.",
    min: 1,
    max: 7,
    step: 1,
    category: "Medical Symptoms",
  },
];

/* ============================================================
   SCALE INTERPRETATIONS
   ============================================================ */

function getScaleLabels(
  feature: ClinicalFeature,
  max: number,
): string[] {
  const labelsByFeature: Partial<
    Record<ClinicalFeature, string[]>
  > = {
    "Air Pollution": [
      "No exposure",
      "Very low exposure",
      "Low exposure",
      "Mild exposure",
      "Moderate exposure",
      "High exposure",
      "Very high exposure",
      "Extremely high exposure",
    ],

    "Alcohol use": [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
      "Always / daily",
    ],

    "Dust Allergy": [
      "No symptoms",
      "Very mild",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately severe",
      "Severe",
      "Very severe",
    ],

    "OccuPational Hazards": [
      "No exposure",
      "Very low exposure",
      "Low exposure",
      "Mild exposure",
      "Moderate exposure",
      "High exposure",
      "Very high exposure",
      "Extremely high exposure",
    ],

    "Genetic Risk": [
      "No known family history",
      "Very low",
      "Low",
      "Somewhat elevated",
      "Moderate",
      "High",
      "Very high",
    ],

    "chronic Lung Disease": [
      "No known history",
      "Very limited history",
      "Low level",
      "Mild",
      "Moderate",
      "Severe",
      "Very severe",
    ],

    "Balanced Diet": [
      "Not balanced",
      "Slightly balanced",
      "Somewhat balanced",
      "Moderately balanced",
      "Mostly balanced",
      "Well balanced",
      "Very well balanced",
    ],

    Obesity: [
      "Lowest recorded level",
      "Very low level",
      "Low level",
      "Moderate level",
      "Elevated level",
      "High level",
      "Highest recorded level",
    ],

    Smoking: [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
      "Very frequently",
    ],

    "Passive Smoker": [
      "No secondhand exposure",
      "Very rare exposure",
      "Rare exposure",
      "Occasional exposure",
      "Sometimes exposed",
      "Frequent exposure",
      "Very frequent exposure",
      "Constant / near-constant exposure",
    ],

    "Frequent Cold": [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
    ],

    Snoring: [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
    ],

    "Chest Pain": [
      "Never",
      "Very mild / rare",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately severe",
      "Severe",
      "Very severe",
      "Extremely severe",
    ],

    "Coughing of Blood": [
      "Not present",
      "Very slight / rare",
      "Slight",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately severe",
      "Severe",
      "Very severe",
    ],

    Fatigue: [
      "Never",
      "Very mild / rare",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately severe",
      "Severe",
      "Very severe",
      "Extremely severe",
    ],

    "Weight Loss": [
      "None",
      "Very slight",
      "Slight",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Significant",
      "Very significant",
    ],

    "Shortness of Breath": [
      "Never",
      "Very mild / rare",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately severe",
      "Severe",
      "Very severe",
      "Extremely severe",
    ],

    Wheezing: [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
      "Almost always",
    ],

    "Swallowing Difficulty": [
      "No difficulty",
      "Very slight difficulty",
      "Slight difficulty",
      "Mild difficulty",
      "Mild to moderate difficulty",
      "Moderate difficulty",
      "Severe difficulty",
      "Very severe difficulty",
    ],

    "Clubbing of Finger Nails": [
      "Not present",
      "Very slight",
      "Slight",
      "Mild",
      "Mild to moderate",
      "Moderate",
      "Moderately pronounced",
      "Pronounced",
      "Very pronounced",
    ],

    "Dry Cough": [
      "Never",
      "Very rarely",
      "Rarely",
      "Occasionally",
      "Sometimes",
      "Often",
      "Very often",
    ],
  };

  const labels = labelsByFeature[feature];

  if (!labels) {
    return Array.from(
      { length: max },
      (_, index) => `Level ${index + 1}`,
    );
  }

  return Array.from(
    { length: max },
    (_, index) => labels[index] ?? `Level ${index + 1}`,
  );
}

/* ============================================================
   CATEGORIES
   ============================================================ */

const CATEGORIES = [
  "Personal Information",
  "Family & Medical History",
  "Smoking History",
  "Lifestyle Factors",
  "Environmental & Occupational Exposure",
  "Medical Symptoms",
];

/* ============================================================
   DEFAULT VALUES
   ============================================================ */

const DEFAULT_VALUES: ClinicalPatient = {
  Age: 25,
  Gender: 1,

  "Air Pollution": 1,
  "Alcohol use": 1,
  "Dust Allergy": 1,
  "OccuPational Hazards": 1,
  "Genetic Risk": 1,
  "chronic Lung Disease": 1,

  "Balanced Diet": 1,
  Obesity: 1,
  Smoking: 1,
  "Passive Smoker": 1,
  "Frequent Cold": 1,
  Snoring: 1,

  "Chest Pain": 1,
  "Coughing of Blood": 1,
  Fatigue: 1,
  "Weight Loss": 1,
  "Shortness of Breath": 1,
  Wheezing: 1,
  "Swallowing Difficulty": 1,
  "Clubbing of Finger Nails": 1,
  "Dry Cough": 1,
};

/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */

function convertRiskLevel(
  risk: ClinicalRiskResult["risk"],
): RiskLevel {
  switch (risk) {
    case "LOW":
      return "low";
    case "MODERATE":
      return "moderate";
    case "HIGH":
      return "high";
  }
}

function makeSummary(
  risk: ClinicalRiskResult["risk"],
  probability: number,
): string {
  const percentage = Math.round(probability * 100);

  if (risk === "HIGH") {
    return (
      `The clinical model estimated a high-risk category with ` +
      `${percentage}% model probability for the predicted class. ` +
      `This result supports professional screening and clinical ` +
      `decision-making and is not a diagnosis.`
    );
  }

  if (risk === "MODERATE") {
    return (
      `The clinical model estimated a moderate-risk category with ` +
      `${percentage}% model probability for the predicted class. ` +
      `This result supports professional screening and clinical ` +
      `decision-making and is not a diagnosis.`
    );
  }

  return (
    `The clinical model estimated a low-risk category with ` +
    `${percentage}% model probability for the predicted class. ` +
    `This result supports professional screening and clinical ` +
    `decision-making and is not a diagnosis.`
  );
}

function buildFactors(
  patient: ClinicalPatient,
): PredictionResult["factors"] {
  const configs = FIELD_CONFIG.filter(
    (field) => field.category !== "Personal Information",
  );

  return configs
    .map((field) => {
      const value = patient[field.feature];

      const normalized =
        (value - field.min) /
        (field.max - field.min);

      let impact: "high" | "medium" | "low";

      if (normalized >= 0.67) {
        impact = "high";
      } else if (normalized >= 0.34) {
        impact = "medium";
      } else {
        impact = "low";
      }

      return {
        name: field.label,
        impact,
        present: normalized >= 0.34,
      };
    })
    .filter((factor) => factor.present)
    .sort((a, b) => {
      const order = {
        high: 0,
        medium: 1,
        low: 2,
      };

      return order[a.impact] - order[b.impact];
    })
    .slice(0, 8);
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

export default function SymptomsForm() {
  const router = useRouter();
  const { saveResult, user } = useApp();

  const [form, setForm] =
    useState<ClinicalPatient>(DEFAULT_VALUES);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* UPDATE FIELD */

  const updateField = (
    feature: ClinicalFeature,
    value: number,
  ) => {
    setForm((previous) => ({
      ...previous,
      [feature]: value,
    }));

    setError("");
  };

  /* RESET FORM */

  const handleReset = () => {
    setForm({ ...DEFAULT_VALUES });
    setError("");
  };

  /* VALIDATION */

  const validateForm = (): string | null => {
    for (const feature of CLINICAL_FEATURES) {
      const value = form[feature];

      if (
        value === undefined ||
        value === null ||
        !Number.isFinite(value)
      ) {
        return `${feature} is required.`;
      }

      const config = FIELD_CONFIG.find(
        (field) => field.feature === feature,
      );

      if (!config) {
        return `Configuration missing for ${feature}.`;
      }

      if (
        value < config.min ||
        value > config.max
      ) {
        return (
          `${config.label} must be between ` +
          `${config.min} and ${config.max}.`
        );
      }

      if (!Number.isInteger(value)) {
        return `${config.label} must be a whole number.`;
      }
    }

    if (form.Gender !== 1 && form.Gender !== 2) {
      return "Please select a valid gender.";
    }

    return null;
  };

  /* SUBMIT PREDICTION */

  const handleSubmit = async () => {
    if (loading) return;

    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/clinical-risk",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      let data: unknown;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "The clinical risk API returned an invalid response.",
        );
      }

      if (!response.ok) {
        const apiError =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Clinical risk prediction failed.";

        throw new Error(apiError);
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("success" in data) ||
        data.success !== true
      ) {
        const apiError =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Clinical risk prediction failed.";

        throw new Error(apiError);
      }

      const clinicalResult =
        data as ClinicalRiskResult & {
          success: boolean;
          model: string;
        };

      const riskLevel = convertRiskLevel(
        clinicalResult.risk,
      );

      const result: PredictionResult = {
        riskLevel,

        confidence: Math.round(
          clinicalResult.probability * 100,
        ),

        factors: buildFactors(form),

        summary: makeSummary(
          clinicalResult.risk,
          clinicalResult.probability,
        ),

        timestamp: new Date(),

        type: "symptoms",
      };

      if (user) {
        saveResult(result);
      }

      sessionStorage.setItem(
        "conan_result",
        JSON.stringify(result),
      );

      sessionStorage.setItem(
        "conan_clinical_result",
        JSON.stringify({
          patient: form,
          prediction: clinicalResult,
        }),
      );

      router.push("/results");

    } catch (err) {
      console.error(
        "Clinical risk prediction error:",
        err,
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate clinical risk.",
      );

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     USER INTERFACE
     ============================================================ */

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* HEADER */}

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
          <Activity className="w-5 h-5 text-white" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            Clinical Data Risk Assessment
          </h1>

          <p className="text-sm text-slate-500">
            Complete the patient's clinical information
            to calculate the estimated lung cancer risk.
          </p>
        </div>
      </div>

      {/* DISCLAIMER */}

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />

        <p className="text-xs text-amber-800">
          This assessment is intended to support
          professional screening and clinical decision-making.
          It is not a medical diagnosis and should not replace
          professional medical judgment.
        </p>
      </div>

      {/* MODEL INFORMATION */}

      <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
        <p className="text-xs text-blue-800">
          <strong>CONAN Clinical Model:</strong>{" "}
          This assessment uses 23 clinical variables to
          estimate a Low, Moderate, or High risk category.
        </p>
      </div>

      {/* INSTRUCTIONS */}

      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
        <p className="text-xs text-slate-600">
          <strong className="text-slate-700">
            Instructions:
          </strong>{" "}
          Select the checkbox that best represents the
          patient's reported history or condition for each
          variable. Only one option can be selected per
          variable. Age should be entered in years.
        </p>
      </div>

      {/* CATEGORIZED FORM */}

      {CATEGORIES.map((category) => {
        const fields = FIELD_CONFIG.filter(
          (field) => field.category === category,
        );

        return (
          <section
            key={category}
            className="bg-white border border-slate-200 rounded-2xl p-5"
          >

            {/* CATEGORY TITLE */}

            <h2 className="text-sm font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">
              {category}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {fields.map((field) => {
                const value = form[field.feature];

                return (
                  <div
                    key={field.feature}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >

                    {/* FIELD LABEL */}

                    <div className="mb-3">
                      <label
                        htmlFor={`clinical-${field.feature}`}
                        className="block text-sm font-semibold text-slate-700"
                      >
                        {field.label}
                      </label>

                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {field.description}
                      </p>
                    </div>

                    {/* GENDER */}

                    {field.feature === "Gender" ? (
                      <select
                        id={`clinical-${field.feature}`}
                        value={value}
                        onChange={(event) =>
                          updateField(
                            field.feature,
                            Number(event.target.value),
                          )
                        }
                        className="w-full px-3 py-2 text-sm text-slate-700 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value={1}>Male</option>
                        <option value={2}>Female</option>
                      </select>
                    ) : field.feature === "Age" ? (
                      <input
                        id={`clinical-${field.feature}`}
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={value}
                        onChange={(event) => {
                          const inputValue = event.target.value;

                          if (inputValue === "") {
                            updateField("Age", 0);
                            return;
                          }

                          const cleanedValue =
                            inputValue.replace(/^0+(?=\d)/, "");

                          updateField(
                            "Age",
                            Number(cleanedValue),
                          );
                        }}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Age in years"
                      />
                    ) : (

                      /* VERTICAL CHECKBOX LIST */

                      <div className="flex flex-col gap-2">
                        {getScaleLabels(
                          field.feature,
                          field.max,
                        ).map((interpretation, index) => {
                          const optionValue =
                            field.min + index;

                          const selected =
                            value === optionValue;

                          return (
                            <label
                              key={optionValue}
                              className={cn(
                                "flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                                selected
                                  ? "border-blue-500 bg-blue-50"
                                  : "border-slate-200 bg-white hover:bg-slate-50",
                              )}
                            >
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() =>
                                  updateField(
                                    field.feature,
                                    optionValue,
                                  )
                                }
                                className="h-5 w-5 shrink-0 accent-blue-600 cursor-pointer"
                              />

                              <span
                                className={cn(
                                  "text-sm",
                                  selected
                                    ? "font-semibold text-blue-700"
                                    : "text-slate-700",
                                )}
                              >
                                {interpretation}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          </section>
        );
      })}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <p className="text-sm text-red-700">
            <strong>Error:</strong> {error}
          </p>
        </div>
      )}

      {/* SUBMISSION SECTION */}

      <div className="bg-white border border-slate-200 rounded-2xl p-5">

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-slate-700">
              Clinical Assessment
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Review the information before proceeding.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 disabled:opacity-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {!user && (
          <p className="text-xs text-slate-500 mb-3">
            Sign in to save and track your results over time.
          </p>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className={cn(
            "w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl transition-colors text-sm",
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700",
          )}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing Clinical Risk...
            </>
          ) : (
            <>
              Analyze Clinical Risk
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

    </div>
  );
}
