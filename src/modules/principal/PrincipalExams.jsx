import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { EXAM_CATEGORIES } from '../../constants/exams';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Award, Calendar, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

export const PrincipalExams = () => {
  const { schoolInfo, subjects, classes } = useSchool();
  const [selectedExam, setSelectedExam] = useState(EXAM_CATEGORIES[0]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">शालेय परीक्षा व्यवस्थापन</h2>
          <p className="text-xs text-slate-500 mt-1">
            शासकीय नियमांनुसार ४ अधिकृत परीक्षा: घटक चाचणी १, प्रथम सत्र, घटक चाचणी २ आणि द्वितीय सत्र.
          </p>
        </div>
      </div>

      {/* 4 Examination Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {EXAM_CATEGORIES.map((cat, idx) => (
          <div
            key={cat.id}
            onClick={() => setSelectedExam(cat)}
            className={`p-5 rounded-3xl border cursor-pointer transition space-y-3 ${
              selectedExam.id === cat.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/30 ring-2 ring-indigo-500/20'
                : 'bg-white border-slate-200/80 hover:border-indigo-300 text-slate-800 shadow-sm shadow-slate-200/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                selectedExam.id === cat.id ? 'bg-indigo-950/60 text-indigo-200' : 'bg-slate-100 text-slate-600'
              }`}>
                {cat.term}
              </span>
              <span className="text-xs font-bold opacity-60">भाग {idx + 1}</span>
            </div>

            <div>
              <h3 className="text-base font-black leading-snug">{cat.name}</h3>
              <p className={`text-xs mt-0.5 font-medium ${selectedExam.id === cat.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                {cat.marathiName}
              </p>
            </div>

            <div className={`pt-2 border-t flex justify-between text-xs font-semibold ${
              selectedExam.id === cat.id ? 'border-indigo-500/60 text-indigo-100' : 'border-slate-100 text-slate-600'
            }`}>
              <span>कमाल: {cat.defaultMaxMarks} गुण</span>
              <span>उत्तीर्ण: {cat.passingMarks} गुण</span>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Exam Detailed Overview */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm shadow-slate-200/60 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg inline-block mb-1">
              {selectedExam.term}
            </span>
            <h3 className="text-lg font-black text-slate-900">{selectedExam.name} ({selectedExam.marathiName})</h3>
            <p className="text-xs text-slate-500 mt-0.5">इयत्ता ५ वी ते १० वी मधील सर्व विषयांचे अधिकृत मूल्यमापन निकष</p>
          </div>
          <Badge variant="success">सक्रीय परीक्षा सत्र (Active)</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 uppercase text-[10px] block">गुणांकन पद्धत</span>
            <span className="text-base font-black text-slate-900 mt-1 block">प्रत्येक विषयास {selectedExam.defaultMaxMarks} गुण</span>
            <p className="text-slate-500 mt-1">उत्तीर्ण होण्यासाठी किमान {selectedExam.passingMarks} गुण आवश्यक आहेत.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 uppercase text-[10px] block">समाविष्ट इयत्ता</span>
            <span className="text-base font-black text-slate-900 mt-1 block">५ वी ते १० वी (सर्व तुकड्या)</span>
            <p className="text-slate-500 mt-1">५ वी (अ,ब), ६ वी (अ,ब), ७ वी (अ,ब), ८ वी (अ,ब), ९ वी (अ,ब), १० वी (अ,ब)</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 uppercase text-[10px] block">मूल्यांकन विषय</span>
            <span className="text-base font-black text-slate-900 mt-1 block">{subjects.length} अधिकृत विषय</span>
            <p className="text-slate-500 mt-1">मराठी, इंग्रजी, हिंदी, गणित, विज्ञान, सामाजिक शास्त्रे</p>
          </div>
        </div>

        {/* Subjects & Marks Grid for this Exam */}
        <div className="pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
            {selectedExam.name} - विषयनिहाय कमाल व उत्तीर्ण गुण तक्ता
          </h4>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="p-3">विषय कोड</th>
                  <th className="p-3">विषयाचे नाव (Subject Name)</th>
                  <th className="p-3 text-center">कमाल गुण (Max Marks)</th>
                  <th className="p-3 text-center">उत्तीर्ण गुण (Passing)</th>
                  <th className="p-3 text-center">कालावधी (Duration)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/70">
                    <td className="p-3 font-mono font-bold text-indigo-700">{sub.code}</td>
                    <td className="p-3 font-bold text-slate-900">{sub.name}</td>
                    <td className="p-3 text-center font-black text-slate-900">{selectedExam.defaultMaxMarks} गुण</td>
                    <td className="p-3 text-center font-bold text-emerald-700">{selectedExam.passingMarks} गुण</td>
                    <td className="p-3 text-center text-slate-500 font-medium">
                      {selectedExam.defaultMaxMarks <= 20 ? '४५ मिनिटे' : '२ तास ३० मिनिटे'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

