import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Mail, 
  Phone, 
  BookOpen, 
  School, 
  ShieldCheck, 
  Award 
} from 'lucide-react';

export const TeacherManagement = () => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher, assignClassTeacher, assignClassesAndSubjects, classes, subjects } = useSchool();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [assigningTeacher, setAssigningTeacher] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    englishName: '',
    email: '',
    phone: '',
    qualification: 'M.Sc., B.Ed.',
    experience: '५ वर्षे',
    assignedClassTeacherOf: ''
  });

  // Assign classes and subjects state
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedClassTeacherOf, setSelectedClassTeacherOf] = useState('');

  const handleOpenAdd = () => {
    setEditingTeacher(null);
    setFormData({
      name: '',
      englishName: '',
      email: '',
      phone: '+91 ',
      qualification: 'B.Sc., B.Ed.',
      experience: '३ वर्षे',
      assignedClassTeacherOf: ''
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTeacher(t);
    setFormData({
      name: t.name,
      englishName: t.englishName || '',
      email: t.email,
      phone: t.phone || '',
      qualification: t.qualification || '',
      experience: t.experience || '',
      assignedClassTeacherOf: t.assignedClassTeacherOf || ''
    });
    setIsAddModalOpen(true);
  };

  const handleOpenAssign = (t) => {
    setAssigningTeacher(t);
    setSelectedClasses(t.assignedClasses || []);
    setSelectedSubjects(t.assignedSubjects || []);
    setSelectedClassTeacherOf(t.assignedClassTeacherOf || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTeacher) {
      updateTeacher(editingTeacher.id, formData);
    } else {
      addTeacher({
        ...formData,
        avatar: `https://images.unsplash.com/photo-${1500000000000 + (teachers.length * 7000000)}?w=150&auto=format&fit=crop&q=80`
      });
    }
    setIsAddModalOpen(false);
  };

  const handleSaveAssignments = (e) => {
    e.preventDefault();
    if (!assigningTeacher) return;

    // 1. Assign classes and subjects
    assignClassesAndSubjects(assigningTeacher.id, selectedClasses, selectedSubjects);

    // 2. Assign class teacher if selected
    if (selectedClassTeacherOf) {
      assignClassTeacher(selectedClassTeacherOf, assigningTeacher.id);
    } else if (assigningTeacher.assignedClassTeacherOf) {
      // Clear class teacher role
      assignClassTeacher(null, assigningTeacher.id);
    }

    setAssigningTeacher(null);
  };

  const toggleClassSelect = (classId) => {
    setSelectedClasses(prev => 
      prev.includes(classId) ? prev.filter(c => c !== classId) : [...prev, classId]
    );
  };

  const toggleSubjectSelect = (subId) => {
    setSelectedSubjects(prev => 
      prev.includes(subId) ? prev.filter(s => s !== subId) : [...prev, subId]
    );
  };

  const columns = [
    {
      header: 'शिक्षक नाव (Teacher Name)',
      key: 'name',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.avatar}
            alt={row.name}
            className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-100"
          />
          <div>
            <span className="font-bold text-slate-900 text-xs block">{row.name}</span>
            <span className="text-[11px] text-slate-400">{row.englishName} • {row.qualification}</span>
          </div>
        </div>
      )
    },
    {
      header: 'संपर्क (Contact)',
      key: 'email',
      render: (row) => (
        <div className="text-[11px] text-slate-600 space-y-0.5">
          <div className="flex items-center gap-1 font-mono">{row.email}</div>
          <div className="text-slate-400 font-mono">{row.phone}</div>
        </div>
      )
    },
    {
      header: 'वर्गशिक्षक (Class Teacher of)',
      key: 'assignedClassTeacherOf',
      render: (row) => {
        if (!row.assignedClassTeacherOf) {
          return <span className="text-slate-400 text-xs italic">नियुक्त नाही</span>;
        }
        const cls = classes.find(c => c.id === row.assignedClassTeacherOf);
        return (
          <Badge variant="danger">
            {cls ? cls.name : row.assignedClassTeacherOf}
          </Badge>
        );
      }
    },
    {
      header: 'अध्यापनाचे वर्ग (Assigned Classes)',
      key: 'assignedClasses',
      render: (row) => (
        <div className="flex flex-wrap gap-1 max-w-xs">
          {(row.assignedClasses || []).length > 0 ? (
            row.assignedClasses.map(cid => {
              const c = classes.find(cl => cl.id === cid);
              return <Badge key={cid} variant="primary">{c ? c.code : cid}</Badge>;
            })
          ) : (
            <span className="text-slate-400 text-xs italic">वर्ग वाटप नाही</span>
          )}
        </div>
      )
    },
    {
      header: 'शिकवण्याचे विषय (Subjects)',
      key: 'assignedSubjects',
      render: (row) => (
        <div className="flex flex-wrap gap-1 max-w-xs">
          {(row.assignedSubjects || []).length > 0 ? (
            row.assignedSubjects.map(sid => {
              const s = subjects.find(sub => sub.id === sid);
              return <Badge key={sid} variant="success">{s ? s.name.split(' ')[0] : sid}</Badge>;
            })
          ) : (
            <span className="text-slate-400 text-xs italic">विषय वाटप नाही</span>
          )}
        </div>
      )
    },
    {
      header: 'कृती (Actions)',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => handleOpenAssign(row)}
            title="वर्ग व विषय वाटप करा"
          >
            वाटप (Assign)
          </Button>
          <button
            onClick={() => handleOpenEdit(row)}
            title="तपशील बदला"
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (confirm(`खात्री आहे का? शिक्षक ${row.name} यांना काढायचे आहे?`)) {
                deleteTeacher(row.id);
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
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">शिक्षक व्यवस्थापन व वर्ग वाटप</h2>
          <p className="text-xs text-slate-500 mt-1">
            शिक्षकांची माहिती, वर्गशिक्षक नियुक्ती (५ वी ते १० वी) आणि विषय वाटप व्यवस्थापन.
          </p>
        </div>

        <Button
          variant="danger"
          size="md"
          icon={UserPlus}
          onClick={handleOpenAdd}
          className="mt-3 sm:mt-0"
        >
          नवीन शिक्षक जोडा (Add Teacher)
        </Button>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={teachers}
        searchPlaceholder="शिक्षक नाव, ईमेल किंवा वर्ग शोधा..."
        searchKeys={['name', 'englishName', 'email', 'qualification']}
      />

      {/* Add / Edit Teacher Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingTeacher ? `शिक्षक माहिती अद्ययावत करा: ${editingTeacher.name}` : "नवीन शिक्षक नोंदणी"}
        subtitle="शिक्षकांची वैयक्तिक व शैक्षणिक माहिती भरा"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">शिक्षकांचे नाव (मराठीत)</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="उदा. श्री. संजय शिंदे"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">नाव (English मध्ये)</label>
              <input
                type="text"
                required
                value={formData.englishName}
                onChange={(e) => setFormData({ ...formData, englishName: e.target.value })}
                placeholder="e.g. Sanjay Shinde"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">ईमेल आयडी (Login Email)</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="teacher@smartschool.edu"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">मोबाईल क्रमांक (Phone)</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98221 00000"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">शैक्षणिक पात्रता (Qualification)</label>
              <input
                type="text"
                value={formData.qualification}
                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                placeholder="उदा. M.Sc., B.Ed."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">अनुभव (Experience)</label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="उदा. ५ वर्षे"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {editingTeacher ? 'बदल सेव्ह करा' : 'शिक्षक जोडा'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Class & Subject Assignment Modal */}
      {assigningTeacher && (
        <Modal
          isOpen={!!assigningTeacher}
          onClose={() => setAssigningTeacher(null)}
          title={`वर्ग व विषय वाटप: ${assigningTeacher.name}`}
          subtitle="नियम: १ शिक्षक अनेक वर्ग व विषय शिकवू शकतात. १ वर्गास फक्त १ वर्गशिक्षक असतो."
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleSaveAssignments} className="space-y-5">
            {/* Class Teacher Assignment */}
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
              <label className="block text-xs font-extrabold text-rose-950 uppercase tracking-wider mb-1">
                वर्गशिक्षक नियुक्ती (Assign as Class Teacher)
              </label>
              <p className="text-[11px] text-rose-700 mb-2">
                वर्गशिक्षक त्या वर्गाची दैनिक हजेरी व माहिती सांभाळतात. (Only one class per teacher)
              </p>
              <select
                value={selectedClassTeacherOf}
                onChange={(e) => setSelectedClassTeacherOf(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-rose-300 rounded-xl text-rose-900 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              >
                <option value="">-- कोणताही वर्गशिक्षक पद नाही (None) --</option>
                {classes.map(c => {
                  const currentTeacher = teachers.find(t => t.assignedClassTeacherOf === c.id);
                  const isAssignedToOther = currentTeacher && currentTeacher.id !== assigningTeacher.id;
                  return (
                    <option key={c.id} value={c.id}>
                      {c.name} {isAssignedToOther ? `(सध्या: ${currentTeacher.name})` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Multiple Classes Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                अध्यापनाचे वर्ग निवडा (Classes Taught - 5th to 10th)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {classes.map(c => {
                  const isChecked = selectedClasses.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleClassSelect(c.id)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                        isChecked
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-slate-200/60'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{c.name}</span>
                      <span>{isChecked ? '✓' : '+'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Multiple Subjects Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                शिकवण्याचे विषय निवडा (Subjects Taught)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {subjects.map(s => {
                  const isChecked = selectedSubjects.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSubjectSelect(s.id)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                        isChecked
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-slate-200/60'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{s.name}</span>
                      <span>{isChecked ? '✓' : '+'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button type="button" variant="secondary" size="sm" onClick={() => setAssigningTeacher(null)}>
                रद्द करा
              </Button>
              <Button type="submit" variant="primary" size="sm">
                वाटप सेव्ह करा (Save Assignments)
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

