import React from 'react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Printer, X, Award, CheckCircle2 } from 'lucide-react';
import { calculateGrade } from '../../constants/exams';

export const PrintableMarksheet = ({ student, exam, marksList, subjects, schoolInfo, onClose }) => {
  if (!student || !exam) return null;

  // Calculate totals
  const studentMarks = subjects.map(sub => {
    const markRecord = marksList.find(
      m => m.studentId === student.id && m.examId === exam.id && m.subjectId === sub.id
    );
    const max = exam.defaultMaxMarks || 100;
    const obtained = markRecord ? Number(markRecord.marksObtained) : 0;
    const pass = obtained >= (exam.passingMarks || (max * 0.35));
    return {
      subject: sub.name,
      code: sub.code,
      maxMarks: max,
      obtainedMarks: obtained,
      isPassed: pass,
      grade: calculateGrade((obtained / max) * 100)
    };
  });

  const totalMax = studentMarks.reduce((acc, c) => acc + c.maxMarks, 0);
  const totalObtained = studentMarks.reduce((acc, c) => acc + c.obtainedMarks, 0);
  const percentage = totalMax > 0 ? Number(((totalObtained / totalMax) * 100).toFixed(1)) : 0;
  const overallGrade = calculateGrade(percentage);
  const isOverallPassed = studentMarks.every(m => m.isPassed);

  return (
    <div className="space-y-6 p-4 bg-white rounded-3xl">
      {/* Printable Area */}
      <div className="border-4 border-double border-slate-800 p-6 sm:p-8 rounded-2xl bg-white space-y-6">
        {/* School Header */}
        <div className="text-center pb-4 border-b-2 border-slate-900">
          <div className="text-3xl mb-1">🏫</div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight">
            {schoolInfo?.name || "आदर्श माध्यमिक व उच्च माध्यमिक विद्यालय"}
          </h2>
          <p className="text-xs text-slate-600 font-semibold mt-0.5">
            {schoolInfo?.englishName} • {schoolInfo?.affiliation}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {schoolInfo?.address} • फोन: {schoolInfo?.phone}
          </p>
          <div className="inline-block mt-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-900 text-white">
            अधिकृत गुणपत्रिका (Official Marksheet) • {exam.marathiName || exam.name}
          </div>
        </div>

        {/* Student Metadata Card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-300 text-xs">
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">विद्यार्थ्याचे नाव</span>
            <span className="font-bold text-slate-900 text-sm">{student.name}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">इयत्ता व तुकडी</span>
            <span className="font-bold text-slate-900 text-sm">इयत्ता {student.className}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">हजेरी क्र. (Roll No)</span>
            <span className="font-mono font-bold text-slate-900 text-sm">{student.rollNo}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">शैक्षणिक वर्ष</span>
            <span className="font-bold text-slate-900 text-sm">{schoolInfo?.academicYear || '२०२६-२७'}</span>
          </div>
        </div>

        {/* Marks Table */}
        <table className="w-full text-left text-xs border-collapse border border-slate-400">
          <thead>
            <tr className="bg-slate-100 font-black text-slate-800 uppercase text-[11px]">
              <th className="p-2.5 border border-slate-400 w-12 text-center">अ.क्र.</th>
              <th className="p-2.5 border border-slate-400">विषय (Subject)</th>
              <th className="p-2.5 border border-slate-400 text-center w-28">कमाल गुण (Max)</th>
              <th className="p-2.5 border border-slate-400 text-center w-28">प्राप्त गुण (Obtained)</th>
              <th className="p-2.5 border border-slate-400 text-center w-20">श्रेणी (Grade)</th>
              <th className="p-2.5 border border-slate-400 text-center w-28">निकाल (Status)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-300">
            {studentMarks.map((m, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="p-2 border border-slate-300 text-center font-bold text-slate-500">{idx + 1}</td>
                <td className="p-2 border border-slate-300 font-bold text-slate-900">
                  {m.subject} <span className="text-[10px] text-slate-400 font-mono">({m.code})</span>
                </td>
                <td className="p-2 border border-slate-300 text-center font-semibold text-slate-700">{m.maxMarks}</td>
                <td className="p-2 border border-slate-300 text-center font-black text-slate-900">{m.obtainedMarks}</td>
                <td className="p-2 border border-slate-300 text-center font-bold text-indigo-700">{m.grade}</td>
                <td className="p-2 border border-slate-300 text-center font-bold">
                  <span className={m.isPassed ? 'text-emerald-700' : 'text-rose-700'}>
                    {m.isPassed ? 'उत्तीर्ण (Pass)' : 'अनुत्तीर्ण (Fail)'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-slate-100 font-black text-slate-950 border-t-2 border-slate-600">
            <tr>
              <td colSpan="2" className="p-3 border border-slate-400 text-right uppercase">एकूण बेरीज (Grand Total):</td>
              <td className="p-3 border border-slate-400 text-center">{totalMax}</td>
              <td className="p-3 border border-slate-400 text-center text-indigo-700 text-sm font-black">{totalObtained}</td>
              <td className="p-3 border border-slate-400 text-center text-sm font-black">{overallGrade}</td>
              <td className="p-3 border border-slate-400 text-center">
                <Badge variant={isOverallPassed ? 'success' : 'danger'}>
                  {isOverallPassed ? 'उत्तीर्ण (PASS)' : 'अनुत्तीर्ण (FAIL)'}
                </Badge>
              </td>
            </tr>
          </tfoot>
        </table>

        {/* Results summary bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-300 text-xs">
          <div>
            <span className="text-slate-500 text-[10px] block uppercase font-bold">एकूण टक्केवारी (Percentage)</span>
            <span className="text-lg font-black text-slate-900">{percentage}%</span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] block uppercase font-bold">अंतिम श्रेणी (Final Grade)</span>
            <span className="text-lg font-black text-indigo-700">{overallGrade}</span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] block uppercase font-bold">अंतिम शेरा (Remarks)</span>
            <span className="text-xs font-bold text-slate-800">
              {percentage >= 80 ? 'विशेष प्राविण्य (Distinction)' : percentage >= 60 ? 'प्रथम श्रेणी (First Class)' : 'उत्तीर्ण (Pass)'}
            </span>
          </div>
        </div>

        {/* Signatures */}
        <div className="pt-10 flex justify-between items-end text-xs text-center border-t border-slate-400">
          <div>
            <div className="w-40 border-b border-slate-600 mb-1"></div>
            <span className="font-bold text-slate-900">वर्गशिक्षक स्वाक्षरी</span>
            <span className="block text-[10px] text-slate-400">(Class Teacher)</span>
          </div>
          <div>
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-slate-400 mx-auto flex items-center justify-center text-[10px] text-slate-400 font-bold">
              शालेय शिक्का<br/>(Seal)
            </div>
          </div>
          <div>
            <div className="w-40 border-b border-slate-600 mb-1"></div>
            <span className="font-bold text-slate-900">मुख्याध्यापक स्वाक्षरी</span>
            <span className="block text-[10px] text-slate-400">(Principal)</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 no-print">
        <Button variant="secondary" size="md" onClick={onClose}>
          बंद करा (Close)
        </Button>
        <Button variant="primary" size="md" icon={Printer} onClick={() => window.print()}>
          गुणपत्रिका प्रिंट करा (Print Marksheet)
        </Button>
      </div>
    </div>
  );
};

