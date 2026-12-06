import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Sparkles, Plus, Calendar, MapPin, User, CheckCircle2 } from 'lucide-react';

export const CulturalManagement = () => {
  const { cultural, addCulturalEvent, teachers } = useSchool();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'नाट्य व संगीत महोत्सव',
    date: '2026-12-25',
    venue: 'शाळा मुख्य प्रेक्षागृह',
    coordinator: teachers[0]?.name || 'सौ. अंजली कुलकर्णी',
    status: 'Upcoming',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addCulturalEvent(formData);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">सांस्कृतिक व सहशालेय उपक्रम</h2>
          <p className="text-xs text-slate-500 mt-1">
            शालेय स्नेहसंमेलन, वक्तृत्व, नाटक व विविध कला गुणांचे संवर्धन.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={() => setIsAddModalOpen(true)}
          className="mt-3 sm:mt-0"
        >
          नवीन कार्यक्रम जोडा (Add Event)
        </Button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cultural.map((ev) => (
          <div
            key={ev.id}
            className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 hover:shadow-md transition space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="purple">{ev.category}</Badge>
                <Badge variant={ev.status === 'Completed' ? 'default' : 'success'}>
                  {ev.status === 'Completed' ? 'संपन्न' : 'आगामी'}
                </Badge>
              </div>
              <h3 className="text-base font-black text-slate-900 leading-snug">{ev.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{ev.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                <span>तारीख: <strong>{ev.date}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                <span className="truncate">{ev.venue}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>संयोजक: <strong>{ev.coordinator}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="नवीन सांस्कृतिक कार्यक्रम जोडा"
        subtitle="कार्यक्रमाचे नाव, दिनांक व संयोजक शिक्षक निश्चित करा"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">कार्यक्रमाचे नाव</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="उदा. वार्षिक स्नेहसंमेलन २०२६"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">प्रकार (Category)</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="नाट्य व संगीत महोत्सव">नाट्य व संगीत महोत्सव</option>
                <option value="विज्ञान व तंत्रज्ञान प्रदर्शन">विज्ञान व तंत्रज्ञान प्रदर्शन</option>
                <option value="साहित्य व वक्तृत्व स्पर्धा">साहित्य व वक्तृत्व स्पर्धा</option>
                <option value="कला व चित्रकला प्रदर्शन">कला व चित्रकला प्रदर्शन</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">संयोजक शिक्षक</label>
              <select
                value={formData.coordinator}
                onChange={(e) => setFormData({ ...formData, coordinator: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {teachers.map(t => (
                  <option key={t.id} value={t.name}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">दिनांक (Date)</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">स्थळ / सभागृह (Venue)</label>
              <input
                type="text"
                required
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                placeholder="उदा. मुख्य प्रेक्षागृह"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">माहिती / स्वरूप (Description)</label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="कार्यक्रमाचे स्वरूप, सहभागाचे निकष..."
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            ></textarea>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              कार्यक्रम प्रसिद्ध करा
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

