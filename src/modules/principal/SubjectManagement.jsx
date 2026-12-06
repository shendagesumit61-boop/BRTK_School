import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { BookOpen, Plus, Edit, Trash2, Users } from 'lucide-react';

export const SubjectManagement = () => {
  const { subjects, addSubject, updateSubject, deleteSubject, teachers } = useSchool();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    maxMarks: 100
  });

  const handleOpenAdd = () => {
    setEditingSubject(null);
    setFormData({
      name: '',
      code: 'SUB-',
      maxMarks: 100
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (sub) => {
    setEditingSubject(sub);
    setFormData({ ...sub });
    setIsAddModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingSubject) {
      await updateSubject(editingSubject.id, formData);
    } else {
      await addSubject(formData);
    }
    setIsAddModalOpen(false);
  };

  const columns = [
    {
      header: 'विषय नाव (Subject Name)',
      key: 'name',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
            {row.code ? row.code.split('-')[0] : 'SUB'}
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-xs block">{row.name}</span>
            <span className="text-[11px] text-slate-400 font-mono">विषय सांकेतांक: {row.code}</span>
          </div>
        </div>
      )
    },
    {
      header: 'कमाल गुण (Standard Max Marks)',
      key: 'maxMarks',
      align: 'center',
      render: (row) => (
        <span className="font-bold text-slate-700 text-xs">
          {row.maxMarks || 100} गुण
        </span>
      )
    },
    {
      header: 'अध्यापन करणारे शिक्षक (Assigned Teachers)',
      key: 'assignedTeachers',
      render: (row) => {
        const teachingStaff = teachers.filter(t => (t.assignedSubjects || []).includes(row.id));
        if (teachingStaff.length === 0) {
          return <span className="text-slate-400 text-xs italic">अद्याप शिक्षक वाटप नाही</span>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {teachingStaff.map(t => (
              <Badge key={t.id} variant="primary">
                {t.name}
              </Badge>
            ))}
          </div>
        );
      }
    },
    {
      header: 'कृती (Actions)',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => handleOpenEdit(row)}
            title="बदल करा"
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (confirm(`विषय ${row.name} काढायचा आहे का?`)) {
                deleteSubject(row.id);
              }
            }}
            title="काढून टाका"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">अभ्यासक्रम व विषय व्यवस्थापन</h2>
          <p className="text-xs text-slate-500 mt-1">
            महाराष्ट्र राज्य माध्यमिक अभ्यासक्रमानुसार सर्व विषयांची यादी व शिक्षक वाटप.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={handleOpenAdd}
          className="mt-3 sm:mt-0"
        >
          नवीन विषय जोडा (Add Subject)
        </Button>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={subjects}
        searchPlaceholder="विषय नाव किंवा कोड शोधा..."
        searchKeys={['name', 'code']}
      />

      {/* Add / Edit Subject Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingSubject ? `विषय माहिती अद्ययावत: ${editingSubject.name}` : "नवीन विषय जोडा"}
        subtitle="विषयाचे नाव, कोड आणि गुणांकन निश्चित करा"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">विषयाचे पूर्ण नाव</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="उदा. विज्ञान आणि तंत्रज्ञान"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">विषय कोड (Code)</label>
              <input
                type="text"
                required
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="उदा. SCI-105"
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">कमाल गुण (Max Marks)</label>
              <input
                type="number"
                min="20"
                max="100"
                value={formData.maxMarks}
                onChange={(e) => setFormData({ ...formData, maxMarks: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {editingSubject ? 'बदल सेव्ह करा' : 'विषय सेव्ह करा'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

