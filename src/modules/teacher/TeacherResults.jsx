import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { EXAM_CATEGORIES, calculateGrade } from '../../constants/exams';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { PrintableMarksheet } from '../common/PrintableMarksheet';
import { Printer } from 'lucide-react';

export const TeacherResults = () => {
  const { currentUser } = useAuth();
  const { classes, students, subjects, marks, schoolInfo } = useSchool();

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const assignedClassIds = currentUser?.assignedClasses || [];
  const myClasses = classList.filter(c => assignedClassIds.includes(c.id));

  const [selectedExamId, setSelectedExamId] = useState(EXAM_CATEGORIES[0].id);
  const [selectedClassId, setSelectedClassId] = useState(myClasses[0]?.id || '');
  const [selectedStudentForMarksheet, setSelectedStudentForMarksheet] = useState(null);

  useEffect(() => {
    if (myClasses.length > 0 && !assignedClassIds.includes(selectedClassId)) {
      setSelectedClassId(myClasses[0].id);
    }
  }, [myClasses, assignedClassIds, selectedClassId]);

  const currentExam = EXAM_CATEGORIES.find(e => e.id === selectedExamId) || EXAM_CATEGORIES[0];
  const classStudents = students.filter(s => s.classId === selectedClassId);

  const studentResults = classStudents.map(st => {
    let totalObt = 0;
    let totalMax = subjects.length * (currentExam.defaultMaxMarks || 100);
    let allPassed = true;

    subjects.forEach(sub => {
      const markRec = marks.find(
        m => m.studentId === st.id && m.examId === currentExam.id && m.subjectId === sub.id
      );
      const obt = markRec ? Number(markRec.marksObtained) : 0;
      totalObt += obt;
      if (obt < (currentExam.passingMarks || (currentExam.defaultMaxMarks * 0.35))) {
        allPassed = false;
      }
    });

    const percentage = totalMax > 0 ? Number(((totalObt / totalMax) * 100).toFixed(1)) : 0;
    const grade = calculateGrade(percentage);

    return {
      student: st,
      rollNo: st.rollNo,
      name: st.name,
      englishName: st.englishName,
      totalObtained: totalObt,
      totalMax,
      percentage,
      grade,
      isPassed: allPassed
    };
  }).sort((a, b) => b.percentage - a.percentage);

  const rankedResults = studentResults.map((r, i) => ({ ...r, rank: i + 1 }));

  const columns = [
    {
      header: 'हजेरी क्र. (Roll)',
      key: 'rollNo',
      align: 'center',
      render: (row) => <span className="font-mono font-bold text-slate-800 text-xs">{row.rollNo}</span>
    },
    {
      header: 'विद्यार्थ्याचे नाव (Student Name)',
      key: 'name',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-bold text-slate-900 text-xs block">{row.name}</span>
          <span className="text-[11px] text-slate-400">{row.englishName}</span>
        </div>
      )
    },
    {
      header: 'एकूण गुण',
      key: 'totalObtained',
      sortable: true,
      align: 'center',
      render: (row) => <span className="font-black text-slate-900 text-xs">{row.totalObtained} / {row.totalMax}</span>
    },
    {
      header: 'टक्केवारी',
      key: 'percentage',
      sortable: true,
      align: 'center',
      render: (row) => <span className="font-extrabold text-indigo-700 text-xs">{row.percentage}%</span>
    },
    {
      header: 'श्रेणी (Grade)',
      key: 'grade',
      align: 'center',
      render: (row) => (
        <Badge variant={row.grade.startsWith('A') ? 'success' : row.grade.startsWith('B') ? 'primary' : 'warning'}>
          {row.grade}
        </Badge>
      )
    },
    {
      header: 'स्थिती',
      key: 'isPassed',
      align: 'center',
      render: (row) => (
        <span className={`text-xs font-bold ${row.isPassed ? 'text-emerald-700' : 'text-rose-700'}`}>
          {row.isPassed ? 'उत्तीर्ण (Pass)' : 'अनुत्तीर्ण (Fail)'}
        </span>
      )
    },
    {
      header: 'गुणपत्रिका',
      align: 'right',
      render: (row) => (
        <Button
          size="sm"
          variant="secondary"
          icon={Printer}
          onClick={() => setSelectedStudentForMarksheet(row.student)}
        >
          प्रिंट
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">विद्यार्थी निकाल व गुणपत्रिका (My Class Results)</h2>
          <p className="text-xs text-slate-500 mt-1">
            आपल्याला नेमलेल्या वर्गांचे परीक्षा निकाल आणि प्रिंट करण्यायोग्य गुणपत्रिका.
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          icon={Printer}
          onClick={() => window.print()}
          className="mt-3 sm:mt-0"
        >
          निकाल प्रिंट करा
        </Button>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase">परीक्षा निवडा:</span>
            <select
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            >
              {EXAM_CATEGORIES.map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.marathiName})</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase">माझा वर्ग:</span>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            >
              {myClasses.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
          एकूण विद्यार्थी: {classStudents.length}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={rankedResults}
        searchPlaceholder="विद्यार्थ्याचे नाव शोधा..."
        searchKeys={['name', 'englishName', 'rollNo']}
      />

      {selectedStudentForMarksheet && (
        <Modal
          isOpen={!!selectedStudentForMarksheet}
          onClose={() => setSelectedStudentForMarksheet(null)}
          title="विद्यार्थी अधिकृत गुणपत्रिका (Student Marksheet)"
          subtitle={`${selectedStudentForMarksheet.name} • ${currentExam.name}`}
          maxWidth="max-w-3xl"
        >
          <PrintableMarksheet
            student={selectedStudentForMarksheet}
            exam={currentExam}
            marksList={marks}
            subjects={subjects}
            schoolInfo={schoolInfo}
            onClose={() => setSelectedStudentForMarksheet(null)}
          />
        </Modal>
      )}
    </div>
  );
};

export default TeacherResults;

