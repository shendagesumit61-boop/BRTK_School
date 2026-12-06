import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Trophy, Plus, Shield, Users, Medal, Activity } from 'lucide-react';

export const SportsManagement = () => {
  const { sports, addSportsTeam, teachers } = useSchool();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    sport: 'कबड्डी',
    coach: teachers[4]?.name || 'श्री. महेश पवार',
    captain: '',
    playersCount: 12,
    achievements: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addSportsTeam(formData);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">क्रीडा व शारीरिक शिक्षण विभाग</h2>
          <p className="text-xs text-slate-500 mt-1">
            शालेय क्रीडा संघ, आंतरशालेय स्पर्धा, खेळाडूंची पथके व पदक तालिका.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={() => setIsAddModalOpen(true)}
          className="mt-3 sm:mt-0"
        >
          नवीन क्रीडा संघ जोडा (Add Team)
        </Button>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sports.map((sp) => (
          <div
            key={sp.id}
            className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="primary">{sp.sport}</Badge>
                <h3 className="text-base font-black text-slate-900 mt-2">{sp.name}</h3>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center font-bold">
                <Trophy className="w-5 h-5" />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400">क्रीडा शिक्षक / प्रशिक्षक:</span>
                <span className="font-bold text-slate-800">{sp.coach}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">संघ कर्णधार (Captain):</span>
                <span className="font-bold text-indigo-700">{sp.captain}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">खेळाडूंची संख्या:</span>
                <span className="font-semibold text-slate-800">{sp.playersCount} खेळाडू</span>
              </div>
            </div>

            {sp.achievements && (
              <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                <Medal className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="font-semibold">{sp.achievements}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="नवीन क्रीडा संघ नोंदणी"
        subtitle="खेळाचा प्रकार, प्रशिक्षक व कर्णधार निश्चित करा"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">संघाचे नाव</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="उदा. आदर्श व्हॉलीबॉल अजिंक्यपद संघ"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">खेळाचा प्रकार (Sport)</label>
              <select
                value={formData.sport}
                onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="कबड्डी">कबड्डी (Kabaddi)</option>
                <option value="खो-खो">खो-खो (Kho-Kho)</option>
                <option value="क्रिकेट">क्रिकेट (Cricket)</option>
                <option value="धावणे व मैदानी खेळ">धावणे व मैदानी खेळ (Athletics)</option>
                <option value="व्हॉलीबॉल">व्हॉलीबॉल (Volleyball)</option>
                <option value="बॅडमिंटन">बॅडमिंटन (Badminton)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">प्रशिक्षक (Coach / Teacher)</label>
              <select
                value={formData.coach}
                onChange={(e) => setFormData({ ...formData, coach: e.target.value })}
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
              <label className="block text-xs font-bold text-slate-700 mb-1">कर्णधार (Captain)</label>
              <input
                type="text"
                required
                value={formData.captain}
                onChange={(e) => setFormData({ ...formData, captain: e.target.value })}
                placeholder="उदा. रोहन गायकवाड"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">खेळाडूंची संख्या</label>
              <input
                type="number"
                min="1"
                value={formData.playersCount}
                onChange={(e) => setFormData({ ...formData, playersCount: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">यश / पारितोषिके (Achievements)</label>
            <input
              type="text"
              value={formData.achievements}
              onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
              placeholder="उदा. जिल्हास्तरीय विजेतेपद २०२६"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
              रद्द करा
            </Button>
            <Button type="submit" variant="primary" size="sm">
              संघ सेव्ह करा
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

