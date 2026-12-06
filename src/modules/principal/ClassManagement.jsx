import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { School, Users, UserCheck, MapPin, Edit3 } from 'lucide-react';

export const ClassManagement = () => {
  const { classes, teachers, students, assignClassTeacher } = useSchool();

  const [assigningClass, setAssigningClass] = useState(null);
  const [selectedTeacherId, setSelectedTeacherId] = useState('');

  const handleOpenAssign = (cls) => {
    setAssigningClass(cls);
    const current = teachers.find(t => t.assignedClassTeacherOf === cls.id);
    setSelectedTeacherId(current ? current.id : '');
  };

  const handleSaveClassTeacher = (e) => {
    e.preventDefault();
    if (!assigningClass) return;
    assignClassTeacher(assigningClass.id, selectedTeacherId);
    setAssigningClass(null);
  };

  const columns = [
    {
      header: 'वर्ग व तुकडी (Class & Section)',
      key: 'name',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-black text-sm">
            {row.code}
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-xs block">{row.name}</span>
            <span className="text-[11px] text-slate-400 font-mono">इयत्ता {row.standard} • तुकडी {row.section}</span>
          </div>
        </div>
      )
    },
    {
      header: 'खोली क्र. (Classroom Location)',
      key: 'room',
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{row.room}</span>
        </div>
      )
    },
    {
      header: 'नियुक्त वर्गशिक्षक (Assigned Class Teacher)',
      key: 'classTeacher',
      render: (row) => {
        const ct = teachers.find(t => t.assignedClassTeacherOf === row.id);
        if (!ct) {
          return (
            <span className="text-amber-700 bg-amber-50 border border-amber-200 text-[11px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
              ⚠️ अद्याप नेमणूक नाही
            </span>
          );
        }
        return (
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-bold text-slate-900 text-xs">{ct.name}</span>
            <span className="text-[10px] text-slate-400">({ct.qualification})</span>
          </div>
        );
      }
    },
    {
      header: 'दाखल विद्यार्थी (Students Enrolled)',
      key: 'studentsCount',
      align: 'center',
      render: (row) => {
        const count = students.filter(s => s.classId === row.id).length;
        return (
          <span className="font-black text-indigo-700 text-xs bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            {count} विद्यार्थी
          </span>
        );
      }
    },
    {
      header: 'वर्गशिक्षक नियुक्ती (Action)',
      align: 'right',
      render: (row) => (
        <Button
          size="sm"
          variant="secondary"
          icon={UserCheck}
          onClick={() => handleOpenAssign(row)}
        >
          वर्गशिक्षक बदला
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">वर्ग व्यवस्थापन (इयत्ता ५ वी ते १० वी)</h2>
          <p className="text-xs text-slate-500 mt-1">
            प्रत्येक वर्गास एक मुख्य वर्गशिक्षक नेमणे व वर्गातील पटसंख्या व्यवस्थापन.
          </p>
        </div>
      </div>

      {/* Class Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls) => {
          const ct = teachers.find(t => t.assignedClassTeacherOf === cls.id);
          const count = students.filter(s => s.classId === cls.id).length;

          return (
            <div
              key={cls.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 hover:shadow-md transition space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md font-mono">
                    {cls.code}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-1.5">{cls.name}</h3>
                  <p className="text-xs text-slate-400">{cls.room}</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <School className="w-5 h-5" />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">वर्गशिक्षक:</span>
                  <span className="font-bold text-slate-800">{ct ? ct.name : 'नेमणूक नाही'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">एकूण पटसंख्या:</span>
                  <span className="font-extrabold text-indigo-700">{count} विद्यार्थी</span>
                </div>
              </div>

              <div className="pt-1">
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => handleOpenAssign(cls)}
                >
                  वर्गशिक्षक नियुक्त करा (Assign Teacher)
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Table */}
      <div className="pt-2">
        <DataTable
          columns={columns}
          data={classes}
          searchPlaceholder="वर्ग नाव किंवा खोली क्रमांक शोधा..."
          searchKeys={['name', 'code', 'room']}
        />
      </div>

      {/* Assign Class Teacher Modal */}
      {assigningClass && (
        <Modal
          isOpen={!!assigningClass}
          onClose={() => setAssigningClass(null)}
          title={`वर्गशिक्षक नियुक्ती: ${assigningClass.name}`}
          subtitle="नियम: एका वर्गासाठी फक्त एकच अधिकृत वर्गशिक्षक नेमला जातो."
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveClassTeacher} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                शिक्षक निवडा (Select Teacher)
              </label>
              <select
                value={selectedTeacherId}
                onChange={(e) => setSelectedTeacherId(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="">-- वर्गशिक्षक पद रिक्त ठेवा (None) --</option>
                {teachers.map(t => {
                  const alreadyCt = classes.find(c => c.id === t.assignedClassTeacherOf);
                  return (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.qualification}) {alreadyCt ? `[आधीच: ${alreadyCt.code}]` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button type="button" variant="secondary" size="sm" onClick={() => setAssigningClass(null)}>
                रद्द करा
              </Button>
              <Button type="submit" variant="primary" size="sm">
                वर्गशिक्षक नेमा
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

