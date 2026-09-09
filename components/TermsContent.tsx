"use client";

import { FileText, AlertTriangle, Scale, Ban, RefreshCw } from "lucide-react";

const terms = [
  {
    icon: AlertTriangle,
    title: "1. Acceptance of Terms",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    content: `By accessing and using CONAN, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.

CONAN is intended for healthcare professionals and authorized users involved in lung cancer screening, risk assessment, research, or related clinical evaluation. By using the application, you agree to use its outputs only within the intended scope of the system.`,
  },
  {
    icon: AlertTriangle,
    title: "2. Medical Disclaimer",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    content: `IMPORTANT: CONAN is a clinical screening and risk assessment support tool and does NOT provide medical diagnoses.

• Risk estimates are intended to provide additional information for professional screening and clinical decision support
• Results do NOT establish the presence or absence of lung cancer
• Model outputs should be interpreted together with relevant patient information, clinical findings, and professional judgment
• Imaging results are AI-assisted assessments and do not replace qualified radiological interpretation
• CONAN does not replace professional diagnosis, treatment, or other clinical judgment
• Clinical decisions should not be based solely on CONAN outputs

The developers of CONAN do not assume responsibility for clinical decisions made solely on the basis of system-generated results.`,
  },
  {
    icon: Scale,
    title: "3. Limitation of Liability",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    content: `To the maximum extent permitted by applicable law:

• CONAN is provided as a research and decision-support application
• The developers make no guarantee regarding the accuracy, reliability, or completeness of individual risk estimates
• Model probabilities represent estimated outputs and do not constitute clinical certainty
• Risk estimates may not fully reflect the characteristics or circumstances of an individual patient
• The developers are not liable for clinical decisions, actions, or outcomes resulting from the use or interpretation of CONAN outputs`,
  },
  {
    icon: FileText,
    title: "4. Permitted Use",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    content: `CONAN may be used for:

• Lung cancer screening and risk assessment
• Professional review and clinical decision support
• Evaluation of clinical risk factors and chest X-ray information
• Educational and academic research purposes
• Assessment of integrated clinical and imaging risk estimates

CONAN must NOT be used:

• As a standalone diagnostic tool
• As the sole basis for diagnosis or treatment decisions
• To represent model outputs as confirmed medical diagnoses
• For purposes outside the intended screening, assessment, research, and decision-support scope
• To reverse-engineer, manipulate, or misuse the prediction models`,
  },
  {
    icon: Ban,
    title: "5. Prohibited Activities",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    content: `The following activities are prohibited:

• Misrepresenting CONAN risk estimates as medical diagnoses
• Making clinical decisions solely from CONAN outputs without appropriate professional evaluation
• Uploading or processing patient information or medical images without proper authorization
• Attempting to circumvent security measures or access controls
• Attempting to extract, reproduce, or manipulate the application's prediction models
• Using automated methods to scrape or extract data from the application
• Using CONAN outputs outside their intended screening, assessment, research, or decision-support purpose`,
  },
  {
    icon: RefreshCw,
    title: "6. Changes to Terms",
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
    content: `We reserve the right to modify these Terms & Conditions when necessary. Changes will become effective upon posting to the application.

Continued use of CONAN after changes are posted constitutes acceptance of the updated terms. Users are encouraged to review these Terms & Conditions periodically.`,
  },
];

export default function TermsContent() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            Terms & Conditions
          </h1>
          <p className="text-sm text-slate-500">
            Please review these terms before using CONAN
          </p>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
        <p className="text-sm text-slate-600">
          <strong>Last Updated:</strong> February 2026 &nbsp;|&nbsp;
          <strong>Version:</strong> 1.0 &nbsp;|&nbsp;
          <strong>Governing Law:</strong> Republic of the Philippines
        </p>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />

        <p className="text-sm text-red-800 font-medium">
          CONAN provides clinical screening and risk assessment support.
          Its outputs are <strong>NOT medical diagnoses</strong> and should
          be interpreted alongside relevant patient information and
          professional medical judgment.
        </p>
      </div>

      <div className="space-y-3">
        {terms.map(({ icon: Icon, title, color, bg, border, content }) => (
          <div
            key={title}
            className={`bg-white border ${border} rounded-2xl p-5`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}
              >
                <Icon className={`w-4 h-4 ${color}`} />
              </div>

              <h2 className="text-sm font-bold text-slate-800">
                {title}
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {content}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <h2 className="text-sm font-bold text-slate-800 mb-2">
          7. Governing Law & Jurisdiction
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          These Terms & Conditions are governed by the laws of the Republic
          of the Philippines. Any disputes arising from the use of CONAN
          shall be subject to the applicable jurisdiction of the courts of
          the Philippines. CONAN is developed as an academic and research
          project under Bulan High School and is not a commercial medical
          product.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
        <p className="text-xs text-blue-800">
          By using CONAN, you acknowledge that the system is intended to
          support professional lung cancer screening, risk assessment,
          and clinical decision-making. You agree to use patient
          information and medical images only when properly authorized
          and in accordance with applicable policies and regulations.
        </p>
      </div>
    </div>
  );
}