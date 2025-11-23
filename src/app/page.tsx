'use client';

import { useEffect, useState } from 'react';

export default function StartupRiskEvaluation() {
  const termOrder = ['H', 'HC', 'C', 'BC', 'B'];

  const termConfig = {
    H: {
      label: 'Н',
      interval: [0, 20],
      description: 'Низький рівень ризику',
    },
    HC: {
      label: 'НС',
      interval: [20, 40],
      description: 'Рівень ризику нижче середнього',
    },
    C: {
      label: 'С',
      interval: [40, 60],
      description: 'Середній рівень ризику',
    },
    BC: {
      label: 'ВС',
      interval: [60, 80],
      description: 'Рівень ризику вище середнього',
    },
    B: {
      label: 'В',
      interval: [80, 100],
      description: 'Високий рівень ризику',
    },
  };

  const riskGroups = [
    {
      key: 'O',
      name: 'O — Операційні ризики',
      description: 'Ризики, пов’язані з операційною діяльністю підприємства',
      criteria: [
        { id: 'O1', label: 'K₁ᴼ — ризик втрати клієнтської бази' },
        { id: 'O2', label: 'K₂ᴼ — ризик втрати постачальника' },
        { id: 'O3', label: 'K₃ᴼ — ризик втрати ринкової долі' },
        { id: 'O4', label: 'K₄ᴼ — ризик зниження рівня управління' },
        { id: 'O5', label: 'K₅ᴼ — ризик виробничого конфлікту і мотивації' },
        { id: 'O6', label: 'K₆ᴼ — ризик зниження якості процесів' },
        { id: 'O7', label: 'K₇ᴼ — ризик зниження продуктивності праці' },
        { id: 'O8', label: 'K₈ᴼ — ризик незабезпеченості ресурсами' },
        { id: 'O9', label: 'K₉ᴼ — ризики персоналу' },
      ],
    },
    {
      key: 'I',
      name: 'I — Інвестиційні ризики',
      description: 'Ризики, пов’язані з інвестиційною частиною проєкту',
      criteria: [
        { id: 'I1', label: 'K₁ᴵ — ризик неефективності інвестицій' },
        { id: 'I2', label: 'K₂ᴵ — ризик недосягнення цілей віддачі' },
        { id: 'I3', label: 'K₃ᴵ — ризик зриву термінів створення фондів' },
        { id: 'I4', label: 'K₄ᴵ — ризик перевищення обсягу стартових інвестицій' },
        { id: 'I5', label: 'K₅ᴵ — ризик браку інвестиційного капіталу' },
      ],
    },
    {
      key: 'F',
      name: 'F — Фінансові ризики',
      description: 'Ризики фінансової стійкості та платоспроможності',
      criteria: [
        { id: 'F1', label: 'K₁ᶠ — ризик неефективного використання капіталу' },
        { id: 'F2', label: 'K₂ᶠ — ризик збитковості' },
        { id: 'F3', label: 'K₃ᶠ — ризик втрати інвестора' },
        { id: 'F4', label: 'K₄ᶠ — ризик втрати платоспроможності' },
        { id: 'F5', label: 'K₅ᶠ — ризик неоптимальної ціни капіталу' },
      ],
    },
    {
      key: 'S',
      name: 'S — Ризики інноваційної діяльності',
      description: 'Ризики, пов’язані з інноваційними проєктами',
      criteria: [
        { id: 'S1', label: 'K₁ˢ — ризик неефективних інноваційних інвестицій' },
        { id: 'S2', label: 'K₂ˢ — ризик неефективного просування інновацій' },
        { id: 'S3', label: 'K₃ˢ — ризик зриву термінів розробки інновацій' },
        { id: 'S4', label: 'K₄ˢ — ризик порушення технологій інновацій' },
        { id: 'S5', label: 'K₅ˢ — ризик ресурсної недостатності' },
      ],
    },
  ];

  // Початкові дані — приклад 7.1
  const [inputs, setInputs] = useState({
    O: [
      { term: 'H', mu: 0.8 },
      { term: 'H', mu: 0.7 },
      { term: 'HC', mu: 0.9 },
      { term: 'H', mu: 0.6 },
      { term: 'HC', mu: 0.7 },
      { term: 'C', mu: 0.5 },
      { term: 'H', mu: 0.7 },
      { term: 'H', mu: 0.8 },
      { term: 'H', mu: 0.9 },
    ],
    I: [
      { term: 'HC', mu: 0.7 },
      { term: 'H', mu: 0.5 },
      { term: 'C', mu: 0.6 },
      { term: 'HC', mu: 0.8 },
      { term: 'HC', mu: 0.9 },
    ],
    F: [
      { term: 'HC', mu: 0.3 },
      { term: 'HC', mu: 0.6 },
      { term: 'HC', mu: 0.2 },
      { term: 'H', mu: 0.7 },
      { term: 'H', mu: 0.6 },
    ],
    S: [
      { term: 'H', mu: 0.8 },
      { term: 'H', mu: 0.9 },
      { term: 'HC', mu: 0.1 },
      { term: 'HC', mu: 0.7 },
      { term: 'HC', mu: 0.6 },
    ],
  });
  const [projectName, setProjectName] = useState('');

  // Airbnb config
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProjectName('Airbnb');

    setInputs({
      O: [
        { term: 'HC', mu: 0.6 },
        { term: 'H',  mu: 0.7 },
        { term: 'HC', mu: 0.5 },
        { term: 'HC', mu: 0.6 },
        { term: 'H',  mu: 0.7 },
        { term: 'C',  mu: 0.4 },
        { term: 'H',  mu: 0.6 },
        { term: 'HC', mu: 0.5 },
        { term: 'H',  mu: 0.7 },
      ],

      I: [
        { term: 'HC', mu: 0.7 },
        { term: 'HC', mu: 0.6 },
        { term: 'C',  mu: 0.5 },
        { term: 'HC', mu: 0.7 },
        { term: 'HC', mu: 0.8 },
      ],

      F: [
        { term: 'HC', mu: 0.5 },
        { term: 'C',  mu: 0.4 },
        { term: 'HC', mu: 0.5 },
        { term: 'H',  mu: 0.7 },
        { term: 'HC', mu: 0.6 },
      ],

      S: [
        { term: 'HC', mu: 0.6 },
        { term: 'H',  mu: 0.7 },
        { term: 'HC', mu: 0.4 },
        { term: 'C',  mu: 0.5 },
        { term: 'HC', mu: 0.6 },
      ],
    });

  }, []);

  // Airbnb 2008 risk config
  /* useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProjectName('Airbnb (2008)');

    setInputs({
      O: [
        { term: 'BC', mu: 0.8 },
        { term: 'BC', mu: 0.7 },
        { term: 'B',  mu: 0.8 },
        { term: 'BC', mu: 0.6 },
        { term: 'C',  mu: 0.5 },
        { term: 'BC', mu: 0.7 },
        { term: 'BC', mu: 0.7 },
        { term: 'B',  mu: 0.9 },
        { term: 'C',  mu: 0.6 },
      ],
      I: [
        { term: 'B',  mu: 0.9 },
        { term: 'BC', mu: 0.8 },
        { term: 'BC', mu: 0.7 },
        { term: 'BC', mu: 0.8 },
        { term: 'B',  mu: 0.9 },
      ],
      F: [
        { term: 'B',  mu: 0.8 },
        { term: 'BC', mu: 0.7 },
        { term: 'B',  mu: 0.9 },
        { term: 'BC', mu: 0.7 },
        { term: 'C',  mu: 0.5 },
      ],
      S: [
        { term: 'BC', mu: 0.8 },
        { term: 'C',  mu: 0.5 },
        { term: 'BC', mu: 0.7 },
        { term: 'BC', mu: 0.8 },
        { term: 'BC', mu: 0.8 },
      ],
    });

  }, []); */



  const [results, setResults] = useState(null);

  // Обернена до S-функції: за μ і [a;b] знайти x
  const invertSSpline = (mu, a, b) => {
    if (mu <= 0) return a;
    if (mu >= 1) return b;
    const width = b - a;
    if (mu <= 0.5) {
      return a + width * Math.sqrt(mu / 2);
    } else {
      return b - width * Math.sqrt((1 - mu) / 2);
    }
  };

  const handleTermChange = (groupKey, idx, term) => {
    setInputs(prev => {
      const copy = { ...prev };
      const arr = [...copy[groupKey]];
      arr[idx] = { ...arr[idx], term };
      copy[groupKey] = arr;
      return copy;
    });
  };

  const handleMuChange = (groupKey, idx, mu) => {
    let value = parseFloat(mu);
    if (isNaN(value)) value = 0;
    value = Math.min(1, Math.max(0, value));
    setInputs(prev => {
      const copy = { ...prev };
      const arr = [...copy[groupKey]];
      arr[idx] = { ...arr[idx], mu: value };
      copy[groupKey] = arr;
      return copy;
    });
  };

  // Визначення результуючого терма за правилом 60% або за більшістю
  const determineResultTerm = crit => {
    const counts = {
      H: 0,
      HC: 0,
      C: 0,
      BC: 0,
      B: 0,
    };
    crit.forEach(c => {
      counts[c.term] += 1;
    });
    const total = crit.length || 1;

    let result = null;
    for (let i = termOrder.length - 1; i >= 0; i--) {
      const t = termOrder[i];
      if (counts[t] / total >= 0.6) {
        result = t;
        break;
      }
    }

    if (!result) {
      result = termOrder.reduce((best, t) =>
        counts[t] > counts[best] ? t : best
      );
    }
    return result;
  };

  const calculateResults = () => {
    const groupResults = {};
    ['O', 'I', 'F', 'S'].forEach(gKey => {
      const crit = inputs[gKey];
      const resultTerm = determineResultTerm(crit);

      const muList = crit
        .filter(c => c.term === resultTerm)
        .map(c => c.mu);

      const aggregatedMu =
        muList.length > 0
          ? muList.reduce((sum, v) => sum + v, 0) / muList.length
          : 0;

      const interval = termConfig[resultTerm].interval;
      const a = interval[0];
      const b = interval[1];

      const x = invertSSpline(aggregatedMu, a, b); // від 0 до 100
      const z = x / 100;

      groupResults[gKey] = {
        resultTerm,
        aggregatedMu,
        x,
        z,
      };
    });

    const zVals = Object.values(groupResults).map(gr => gr.z);
    const OR =
      zVals.length > 0
        ? zVals.reduce((sum, z) => sum + (1 - z), 0) / zVals.length
        : 0;

    let linguistic = '';
    if (OR > 0.87) linguistic = 'r₁: незначний ступінь ризику проєкту';
    else if (OR > 0.67) linguistic = 'r₂: низький ступінь ризику проєкту';
    else if (OR > 0.36) linguistic = 'r₃: середній ступінь ризику проєкту';
    else if (OR > 0.21) linguistic = 'r₄: високий ступінь ризику проєкту';
    else linguistic = 'r₅: граничний ступінь ризику проєкту';

    setResults({
      groups: groupResults,
      OR,
      linguistic,
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-50 p-8 text-black">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">
            Нечітка оцінка ризику фінансування стартап-проєкту
          </h1>
          <p className="text-gray-600 mb-4">
            Дворівнева нечітка модель оцінки ризику за чотирма групами критеріїв: операційні, інвестиційні,
            фінансові та ризики інноваційної діяльності.
          </p>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Назва проєкту
            </label>
            <input
              type="text"
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Введіть назву стартап-проєкту"
            />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">
              Лінгвістичні терми ризику (L)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs text-gray-700">
              {termOrder.map(t => (
                <div
                  key={t}
                  className="bg-white/70 rounded px-2 py-1 border border-blue-100"
                >
                  <span className="font-semibold">
                    {termConfig[t].label}
                  </span>{' '}
                  — {termConfig[t].description}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-600 mt-2">
              Кожен критерій оцінюється термом L ∈ {'{Н, НС, С, ВС, В}'}, а також числом достовірності μ(L) ∈ [0;1].
            </p>
          </div>

          {riskGroups.map(group => (
            <div
              key={group.key}
              className="mb-8 bg-gray-50 rounded-lg p-6 border-2 border-gray-200"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                {group.name}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                {group.description}
              </p>

              <div className="space-y-4">
                {group.criteria.map((crit, idx) => {
                  const value = inputs[group.key][idx];
                  return (
                    <div
                      key={crit.id}
                      className="bg-white rounded-lg p-4 border border-gray-300"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                        <h3 className="font-semibold text-gray-700">
                          {idx + 1}. {crit.label}
                        </h3>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 items-center">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Лінгвістична оцінка (терм)
                          </label>
                          <select
                            value={value.term}
                            onChange={e =>
                              handleTermChange(
                                group.key,
                                idx,
                                e.target.value
                              )
                            }
                            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                          >
                            {termOrder.map(t => (
                              <option key={t} value={t}>
                                {termConfig[t].label} —{' '}
                                {termConfig[t].description}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Достовірність міркувань μ ∈ [0;1]
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={value.mu}
                            onChange={e =>
                              handleMuChange(
                                group.key,
                                idx,
                                e.target.value
                              )
                            }
                            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                          />
                          <div className="text-[11px] text-gray-500 mt-1">
                            0 — повна невпевненість, 1 — максимальна впевненість експерта
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            μ (слайдер)
                          </label>
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={value.mu}
                            onChange={e =>
                              handleMuChange(
                                group.key,
                                idx,
                                e.target.value
                              )
                            }
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          />
                          <div className="text-xs text-indigo-600 mt-1">
                            Поточне значення: {value.mu.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            onClick={calculateResults}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors text-lg"
          >
            Розрахувати агреговану оцінку ризику
          </button>
        </div>

        {results && (
          <div className="space-y-6">
            {/* Рівень 1 */}
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">
                Рівень 1: Результуючі терм-оцінки за групами критеріїв
              </h2>
              <p className="text-gray-600 mb-4 text-sm">
                Для кожної групи визначається результуюча терм-оцінка Lᵅ, а також агрегована оцінка
                достовірності μ(Lᵅ).
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-indigo-100">
                    <tr>
                      <th className="p-2 text-left">Група критеріїв</th>
                      <th className="p-2 text-center">Результуючий терм Lᵅ</th>
                      <th className="p-2 text-center">Опис рівня ризику</th>
                      <th className="p-2 text-center">Агрегована μ(Lᵅ)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riskGroups.map(g => {
                      const gr = results.groups[g.key];
                      return (
                        <tr
                          key={g.key}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-2 font-medium">{g.name}</td>
                          <td className="p-2 text-center font-semibold text-indigo-700">
                            {termConfig[gr.resultTerm].label}
                          </td>
                          <td className="p-2 text-center">
                            {termConfig[gr.resultTerm].description}
                          </td>
                          <td className="p-2 text-center font-semibold text-green-700">
                            {gr.aggregatedMu.toFixed(3)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Рівень 2 */}
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">
                Рівень 2: Проекція на вісь ризику
              </h2>
              <p className="text-gray-600 mb-4 text-sm">
                Для кожної групи використовуються інтервали термів Lᵅ на відсотковій шкалі (0–100%) та S-подібна
                функція належності. За відомою μ(Lᵅ) обчислюємо xᵅ та нормовану оцінку ризику zᵅ = xᵅ / 100.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-green-100">
                    <tr>
                      <th className="p-2 text-left">Група</th>
                      <th className="p-2 text-center">Терм Lᵅ</th>
                      <th className="p-2 text-center">Інтервал [a;b], %</th>
                      <th className="p-2 text-center">μ(Lᵅ)</th>
                      <th className="p-2 text-center">xᵅ, %</th>
                      <th className="p-2 text-center">zᵅ = xᵅ / 100</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riskGroups.map(g => {
                      const gr = results.groups[g.key];
                      const interval = termConfig[gr.resultTerm].interval;
                      return (
                        <tr
                          key={g.key}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-2 font-medium">{g.name}</td>
                          <td className="p-2 text-center">
                            {termConfig[gr.resultTerm].label} —{' '}
                            {termConfig[gr.resultTerm].description}
                          </td>
                          <td className="p-2 text-center">
                            [{interval[0]}; {interval[1]}]
                          </td>
                          <td className="p-2 text-center">
                            {gr.aggregatedMu.toFixed(3)}
                          </td>
                          <td className="p-2 text-center font-semibold text-indigo-700">
                            {gr.x.toFixed(2)}
                          </td>
                          <td className="p-2 text-center font-semibold text-green-700">
                            {gr.z.toFixed(3)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Агрегована оцінка OR */}
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">
                Агрегована оцінка ризику за всіма групами
              </h2>
              <p className="text-gray-600 mb-3 text-sm">
                Агрегована нормована оцінка ризику OR обчислюється за формулою:
              </p>
              <p className="text-sm mb-4 font-mono bg-gray-50 p-3 rounded border">
                OR = ( (1 − zᴼ) + (1 − zᴵ) + (1 − zᶠ) + (1 − zˢ) ) / 4
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                  <div className="text-sm mb-2">Агрегована оцінка OR:</div>
                  <div className="text-3xl font-bold text-orange-700 mb-2">
                    {results.OR.toFixed(4)}
                  </div>
                  <div className="text-xs text-gray-600">
                    Чим більше OR, тим нижчий сумарний ризик проєкту.
                  </div>
                </div>

                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                  <div className="text-sm mb-2">
                    Лінгвістичне трактування:
                  </div>
                  <div className="text-xl font-bold text-purple-800">
                    {results.linguistic}
                  </div>
                </div>
              </div>

              <div className="mt-4 text-sm bg-white/70 rounded p-4 border">
                <div className="font-semibold mb-2">
                  Шкала інтерпретації OR:
                </div>
                <div>OR ∈ (0.87; 1] → r₁: незначний ступінь ризику</div>
                <div>OR ∈ (0.67; 0.87] → r₂: низький ступінь ризику</div>
                <div>OR ∈ (0.36; 0.67] → r₃: середній ступінь ризику</div>
                <div>OR ∈ (0.21; 0.36] → r₄: високий ступінь ризику</div>
                <div>OR ∈ [0; 0.21] → r₅: граничний ступінь ризику</div>
              </div>
            </div>

            {/* Фінальний блок */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">
                Підсумкова оцінка рівня безпеки фінансування
              </h2>
              {projectName && (
                <div className="text-lg mb-4 bg-white/20 rounded p-3">
                  Проєкт: <span className="font-bold">{projectName}</span>
                </div>
              )}
              <div className="bg-white/20 rounded-lg p-6">
                <div className="text-sm mb-2">Агрегована оцінка OR:</div>
                <div className="text-4xl font-bold mb-4">
                  {results.OR.toFixed(4)}
                </div>
                <div className="text-sm mb-2">Лінгвістична оцінка:</div>
                <div className="text-2xl font-bold">{results.linguistic}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
