import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { STANDARDS } from '../../constants/classes';
import { 
  GraduationCap, 
  UserPlus, 
  Edit, 
  Trash2, 
  Phone, 
  MapPin, 
  Search, 
  Filter,
  Eye
} from 'lucide-react';

export const StudentManagement = () => {
  const { students, classes, addStudent, updateStudent, deleteStudent } = useSchool();

  const [selectedStandard, setSelectedStandard] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);

  const [formData, setFormData] = useState({
    rollNo: 1,
    name: '',
    englishName: '',
    classId: classes[0]?.id || 'cls_10a',
    className: classes[0]?.code || '10-A',
    gender: 'Male',
    parentName: '',
    phone: '',
    address: ''
  });

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setFormData({
      rollNo: students.length + 1,
      name: '',
      englishName: '',
      classId: classes[0]?.id || 'cls_10a',
      className: classes[0]?.code || '10-A',
      gender: 'Male',
      parentName: '',
      phone: '+91 ',
      address: 'पुणे, महाराष्ट्र'
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (stu) => {
    setEditingStudent(stu);
    setFormData({ ...stu });
    setIsAddModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const selClass = classes.find(c => c.id === formData.classId);
    const payload = {
      ...formData,
      className: selClass ? selClass.code : formData.className
    };

    if (editingStudent) {
      await updateStudent(editingStudent.id, payload);
    } else {
      await addStudent(payload);
    }
    setIsAddModalOpen(false);
  };

  const filteredStudents = students.filter(s => {
    if (selectedStandard === 'All') return true;
    const cls = classes.find(c => c.id === s.classId);
    return cls?.standard === selectedStandard || s.className?.startsWith(selectedStandard.replace('th', ''));
  });

  const columns = [
    {
      header: 'हजेरी क्र. (Roll)',
      key: 'rollNo',
      sortable: true,
      align: 'center',
      render: (row) => (
        <span className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center font-black text-xs font-mono mx-auto">
          {row.rollNo}
        </span>
      )
    },
    {
      header: 'विद्यार्थ्याचे नाव (Student Name)',
      key: 'name',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-bold text-slate-900 text-xs block">{row.name}</span>
          <span className="text-[11px] text-slate-400">{row.englishName} • {row.gender}</span>
        </div>
      )
    },
    {
      header: 'इयत्ता व तुकडी (Class)',
      key: 'className',
      sortable: true,
      render: (row) => {
        const cls = classes.find(c => c.id === row.classId);
        return (
          <Badge variant="primary">
            {cls ? cls.name : `इयत्ता ${row.className}`}
          </Badge>
        );
      }
    },
    {
      header: 'पालकांचे नाव व संपर्क',
      key: 'parentName',
      render: (row) => (
        <div className="text-[11px] text-slate-600 space-y-0.5">
          <span className="font-semibold block">{row.parentName || '—'}</span>
          <span className="text-slate-400 font-mono">{row.phone || '—'}</span>
        </div>
      )
    },
    {
      header: 'पत्ता (Address)',
      key: 'address',
      render: (row) => <span className="text-xs text-slate-500 truncate max-w-xs block">{row.address || '—'}</span>
    },
    {
      header: 'कृती (Actions)',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => setViewingStudent(row)}
            title="तपशील पहा"
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleOpenEdit(row)}
            title="बदल करा"
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (confirm(`विद्यार्थी ${row.name} यांना काढायचे आहे का?`)) {
                deleteStudent(row.id);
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
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">विद्यार्थी नोंदणी व व्यवस्थापन</h2>
          <p className="text-xs text-slate-500 mt-1">
            इयत्ता ५ वी ते १० वी मधील सर्व दाखल विद्यार्थ्यांची यादी व प्रवेश नोंदवही.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={UserPlus}
          onClick={handleOpenAdd}
          className="mt-3 sm:mt-0"
        >
          नवीन विद्यार्थी प्रवेश (Add Student)
        </Button>
      </div>

      {/* Standard Filter Pills (5th to 10th) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedStandard('All')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
            selectedStandard === 'All'
              ? 'bg-slate-900 text-white shadow-sm shadow-slate-200/60'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          सर्व इयत्ता ({students.length})
        </button>
        {STANDARDS.map(std => {
          const count = students.filter(s => {
            const cls = classes.find(c => c.id === s.classId);
            return cls?.standard === std || s.className?.startsWith(std.replace('th', ''));
          }).length;
          return (
            <button
              key={std}
              onClick={() => setSelectedStandard(std)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedStandard === std
                  ? 'bg-indigo-600 text-white shadow-sm shadow-slate-200/60'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              इयत्ता {std} ({count})
            </button>
          );
        })}
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={filteredStudents}
        searchPlaceholder="विद्यार्थ्याचे नाव, हजेरी क्र. किंवा पत्ता शोधा..."
        searchKeys={['name', 'englishName', 'rollNo', 'parentName', 'address']}
      />

      {/* Add / Edit Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingStudent ? `विद्यार्थी माहिती अद्ययावत करा: ${editingStudent.name}` : "नवीन विद्यार्थी प्रवेश नोंदणी"}
        subtitle="विद्यार्थ्याचे वैयक्तिक व पालकांचे तपशील भरा"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">विद्यार्थ्याचे नाव (मराठीत)</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="उदा. रोहन सुनील गायकवाड"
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
                placeholder="e.g. Rohan Gaikwad"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">दाखल वर्ग व तुकडी</label>
              <select
                value={formData.classId}
                onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {classes.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">हजेरी क्र. (Roll No)</label>
              <input
                type="number"
                min="1"
                required
                value={formData.rollNo}
                onChange={(e) => setFormData({ ...formData, rollNo: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">लिंग (Gender)</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Male">मुलगा (Male)</option>
                <option value="Female">मुलगी (Female)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">पालकांचे पूर्ण नाव</label>
              <input
                type="text"
                required
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                placeholder="उदा. सुनील गायकवाड"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">पालक संपर्क फोन</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="९८२२१०००००"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">निवासी पत्ता (Address)</label>
            <textarea
              rows="2"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="घर क्र., परिसर, रस्ता, शहर..."
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            ></textarea>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {editingStudent ? 'अपडेट सेव्ह करा' : 'प्रवेश नोंदणी पूर्ण करा'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Student View Details Modal */}
      {viewingStudent && (
        <Modal
          isOpen={!!viewingStudent}
          onClose={() => setViewingStudent(null)}
          title={`विद्यार्थी माहिती: ${viewingStudent.name}`}
          subtitle={`इयत्ता: ${viewingStudent.className} • हजेरी क्र: ${viewingStudent.rollNo}`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">पूर्ण नाव:</span>
                <span className="font-bold text-slate-900">{viewingStudent.name} ({viewingStudent.englishName})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">इयत्ता व तुकडी:</span>
                <span className="font-bold text-indigo-700">{viewingStudent.className}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">हजेरी क्रमांक:</span>
                <span className="font-mono font-bold text-slate-900">{viewingStudent.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">लिंग:</span>
                <span className="font-semibold text-slate-800">{viewingStudent.gender}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-800 uppercase block mb-1">पालक व पत्ता तपशील:</span>
              <div className="flex justify-between">
                <span className="text-slate-500">पालकांचे नाव:</span>
                <span className="font-semibold text-slate-900">{viewingStudent.parentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">संपर्क क्रमांक:</span>
                <span className="font-mono font-bold text-slate-900">{viewingStudent.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">पत्ता:</span>
                <span className="font-medium text-slate-700">{viewingStudent.address}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button size="sm" variant="secondary" onClick={() => setViewingStudent(null)}>
                बंद करा
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

