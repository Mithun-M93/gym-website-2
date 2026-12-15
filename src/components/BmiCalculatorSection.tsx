import { useState, useMemo } from 'react';
import { Calculator, Info } from 'lucide-react';

interface BmiResult {
  value: number;
  category: 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obesity';
  accentClass: string;
  barPercent: number;
  explanation: string;
}

function calculateBmi(heightCm: number, weightKg: number): BmiResult | null {
  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm <= 0 || weightKg <= 0) {
    return null;
  }
  const heightM = heightCm / 100;
  const raw = weightKg / (heightM * heightM);
  const value = Math.round(raw * 10) / 10;

  let category: BmiResult['category'] = 'Normal Weight';
  let accentClass = 'bg-[#40C42C] text-black';
  let explanation =
    'Falls within the standard adult Normal Weight range (18.5 – 24.9). Focus on progressive strength, cardiovascular stamina, and balanced nutrition.';

  if (value < 18.5) {
    category = 'Underweight';
    accentClass = 'bg-[#357DF9] text-white';
    explanation =
      'Falls within the standard adult Underweight range (below 18.5). Structured resistance training and adequate caloric/protein intake can help build healthy lean mass.';
  } else if (value >= 25 && value < 30) {
    category = 'Overweight';
    accentClass = 'bg-[#FEA419] text-black';
    explanation =
      'Falls within the standard adult Overweight range (25.0 – 29.9). Combining resistance work, daily movement, and structured conditioning supports body composition goals.';
  } else if (value >= 30) {
    category = 'Obesity';
    accentClass = 'bg-[#D63163] text-white';
    explanation =
      'Falls within the standard adult Obesity range (30.0 or higher). Low-impact cardio, progressive strength guidance, and medical consultation can support a safe starting plan.';
  }

  // Clamp progress indicator between 14 and 40 BMI
  const barPercent = Math.min(100, Math.max(4, ((value - 14) / (40 - 14)) * 100));

  return { value, category, accentClass, barPercent, explanation };
}

export default function BmiCalculatorSection() {
  const [heightCm, setHeightCm] = useState<string>('175');
  const [weightKg, setWeightKg] = useState<string>('72');

  const parsedHeight = parseFloat(heightCm);
  const parsedWeight = parseFloat(weightKg);

  const result = useMemo(
    () => calculateBmi(parsedHeight, parsedWeight),
    [parsedHeight, parsedWeight]
  );

  return (
    <section id="bmi-calculator" className="bg-[#F0F0F0] text-[#0A1015] py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Intro + Educational Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
                Body Mass Index Tool
              </span>
            </div>

            <h2 className="font-display text-[36px] sm:text-[46px] leading-[1.12] tracking-[-0.02em] text-black uppercase">
              INTERACTIVE <span className="text-[#40C42C]">BMI CALCULATOR.</span>
            </h2>

            <p className="font-light-ui text-[16px] leading-[1.6] text-[#363636]">
              Enter your height in centimetres and weight in kilograms to calculate your Body Mass
              Index automatically using standard adult BMI categories.
            </p>

            {/* Standard Adult Categories Reference */}
            <div className="rounded-[12px] border border-[#DADCE0] bg-white p-5 space-y-2.5">
              <div className="font-display text-[13px] uppercase tracking-wider text-black">
                Standard Adult BMI Categories
              </div>
              <div className="grid grid-cols-2 gap-2 text-[13px]">
                <div className="flex justify-between rounded-[6px] bg-[#F3F3F3] px-3 py-2">
                  <span>Underweight</span>
                  <strong>&lt; 18.5</strong>
                </div>
                <div className="flex justify-between rounded-[6px] bg-[#40C42C]/15 px-3 py-2">
                  <span>Normal Weight</span>
                  <strong>18.5 – 24.9</strong>
                </div>
                <div className="flex justify-between rounded-[6px] bg-[#F3F3F3] px-3 py-2">
                  <span>Overweight</span>
                  <strong>25.0 – 29.9</strong>
                </div>
                <div className="flex justify-between rounded-[6px] bg-[#F3F3F3] px-3 py-2">
                  <span>Obesity</span>
                  <strong>&ge; 30.0</strong>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-[10px] border border-[#DADCE0] bg-white px-4 py-3 text-[13px] text-[#495867]">
              <Info className="h-4 w-4 shrink-0 text-[#40C42C] mt-0.5" />
              <p>
                <strong>Screening Disclaimer:</strong> BMI is only a general screening measure based
                on height and weight. It does not directly measure body fat percentage, muscle mass,
                bone density, or individual health. Consult a qualified physician or coach for a
                complete assessment.
              </p>
            </div>
          </div>

          {/* Right Interactive Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] bg-black p-6 sm:p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 pb-5 border-b border-white/12">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#40C42C] text-black">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-[20px] text-white">Calculate Your BMI</h3>
                  <p className="text-[13px] text-[#A3A3A3]">
                    Updates automatically as you adjust height & weight
                  </p>
                </div>
              </div>

              {/* Inputs */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="flex items-center justify-between text-[13px] font-medium-ui text-[#F2F2F2] mb-2"
                  >
                    <span>Height (cm)</span>
                    <span className="text-[#8CFA7B]">{heightCm || 0} cm</span>
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    min={100}
                    max={250}
                    step="0.5"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    placeholder="e.g. 175"
                    className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 font-display text-[18px] text-white focus:border-[#40C42C] focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Height slider in centimetres"
                    min={120}
                    max={220}
                    value={Number.isFinite(parsedHeight) ? Math.min(220, Math.max(120, parsedHeight)) : 175}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="mt-3 w-full accent-[#40C42C] cursor-pointer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="flex items-center justify-between text-[13px] font-medium-ui text-[#F2F2F2] mb-2"
                  >
                    <span>Weight (kg)</span>
                    <span className="text-[#8CFA7B]">{weightKg || 0} kg</span>
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    min={25}
                    max={250}
                    step="0.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    placeholder="e.g. 72"
                    className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 font-display text-[18px] text-white focus:border-[#40C42C] focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Weight slider in kilograms"
                    min={35}
                    max={160}
                    value={Number.isFinite(parsedWeight) ? Math.min(160, Math.max(35, parsedWeight)) : 72}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="mt-3 w-full accent-[#40C42C] cursor-pointer"
                  />
                </div>
              </div>

              {/* Result Output */}
              <div className="mt-8 rounded-[12px] border border-white/15 bg-[#141414] p-6">
                {result ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-[12px] font-display uppercase tracking-widest text-[#A3A3A3]">
                          Your Calculated BMI
                        </span>
                        <div className="mt-1 font-display text-[52px] leading-none text-white">
                          {result.value.toFixed(1)}
                        </div>
                      </div>
                      <span
                        className={`rounded-[8px] px-4 py-2 font-display text-[14px] uppercase tracking-wider ${result.accentClass}`}
                      >
                        {result.category}
                      </span>
                    </div>

                    {/* Visual Spectrum Bar */}
                    <div className="mt-5">
                      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/10 flex">
                        <div className="w-[17%] bg-[#357DF9]" />
                        <div className="w-[25%] bg-[#40C42C]" />
                        <div className="w-[19%] bg-[#FEA419]" />
                        <div className="w-[39%] bg-[#D63163]" />
                      </div>
                      <div className="relative h-4">
                        <div
                          className="absolute top-1 -translate-x-1/2 h-3 w-3 rounded-full border-2 border-black bg-white shadow transition-all duration-300"
                          style={{ left: `${result.barPercent}%` }}
                        />
                      </div>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.6] text-[#F2F2F2]">
                      {result.explanation}
                    </p>
                  </>
                ) : (
                  <p className="text-[15px] text-[#A3A3A3]">
                    Please enter valid positive height (cm) and weight (kg) values to see your BMI.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
