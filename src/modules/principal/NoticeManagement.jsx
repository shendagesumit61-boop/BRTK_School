import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Megaphone, Plus, Trash2, Calendar, User, Pin } from 'lucide-react';

export const NoticeManagement = () => {
  const { notices, addNotice, deleteNotice } = useSchool();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'परीक्षा (Exams)',
    priority: 'Normal',
    content: '',
    author: 'मुख्याध्यापक कार्यालय',
    isPinned: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addNotice({
      ...formData,
      date: new Date().toISOString().split('T')[0]
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">शालेय सूचना फलक (Notice Board)</h2>
          <p className="text-xs text-slate-500 mt-1">
            विद्यार्थी, पालक व शिक्षकांसाठी अधिकृत परिपत्रके व प्रशासकीय सूचना प्रसिद्ध करा.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={() => setIsAddModalOpen(true)}
          className="mt-3 sm:mt-0"
        >
          नवीन सूचना लिहा (Publish Notice)
        </Button>
      </div>

      {/* Notices Feed */}
      <div className="space-y-4">
        {notices.map((n) => (
          <div
            key={n.id}
            className={`p-5 rounded-3xl bg-white border transition shadow-sm shadow-slate-200/60 hover:shadow-md ${
              n.isPinned
                ? 'border-indigo-300 ring-2 ring-indigo-500/10 bg-gradient-to-r from-indigo-50/20 via-white to-white'
                : 'border-slate-200/80'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge variant={n.priority === 'High' ? 'danger' : 'primary'}>
                  {n.category}
                </Badge>
                {n.priority === 'High' && (
                  <Badge variant="warning">तातडीची सूचना (High Priority)</Badge>
                )}
                {n.isPinned && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                    <Pin className="w-3 h-3 fill-indigo-600 rotate-45" /> पिन केलेली सूचना
                  </span>
                )}
              </div>

              <button
                onClick={() => {
                  if (confirm('ही सूचना फलकावरून काढून टाकायची आहे का?')) {
                    deleteNotice(n.id);
                  }
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-black text-slate-900 mt-2.5">{n.title}</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed whitespace-pre-line">{n.content}</p>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-slate-700 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" /> {n.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {n.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Notice Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="नवीन शालेय सूचना प्रसिद्ध करा"
        subtitle="सूचना फलकावर प्रदर्शित करण्यासाठी तपशील भरा"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">सूचनेचे शीर्षक (Title)</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="उदा. प्रथम सत्र परीक्षा २०२६-२७ वेळापत्रक प्रसिद्ध"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">प्रवर्ग (Category)</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="परीक्षा (Exams)">परीक्षा (Exams)</option>
                <option value="पालक संपर्क (PTA)">पालक संपर्क (PTA)</option>
                <option value="सुट्टी व प्रशासकीय">सुट्टी व प्रशासकीय</option>
                <option value="क्रीडा व सांस्कृतिक">क्रीडा व सांस्कृतिक</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">महत्त्व पातळी (Priority)</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Normal">सामान्य (Normal)</option>
                <option value="High">तातडीची (High)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">सूचनेचा संपूर्ण मजकूर (Content)</label>
            <textarea
              required
              rows="4"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="विद्यार्थी व पालकांसाठी आवश्यक माहिती व नियम येथे लिहा..."
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            ></textarea>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="pinNotice"
              checked={formData.isPinned}
              onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="pinNotice" className="text-xs font-bold text-slate-700">
              सूचना फलकाच्या अग्रस्थानी पिन करा (Pin to Top)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              सूचना प्रसिद्ध करा
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

