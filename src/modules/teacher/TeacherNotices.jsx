import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Badge } from '../../components/common/Badge';
import { Megaphone, Calendar, User, Pin, Search } from 'lucide-react';

export const TeacherNotices = () => {
  const { notices } = useSchool();
  const [search, setSearch] = useState('');

  const filtered = notices.filter(n => {
    if (!search) return true;
    const q = search.toLowerCase();
    return n.title?.toLowerCase().includes(q) || n.content?.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <Megaphone size={20} className="text-indigo-300" />
          <h1 className="text-2xl font-black">शालेय सूचना फलक (Notice Board)</h1>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          मुख्याध्यापक कार्यालयाकडून प्रसिद्ध करण्यात आलेल्या अधिकृत सूचना व परिपत्रके
        </p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-3 flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-1" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="सूचना शोधा..."
          className="bg-transparent outline-none text-xs font-medium flex-1"
        />
      </div>

      {/* Notices Feed */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-400 text-xs">
            कोणतीही सूचना सापडली नाही.
          </div>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-3xl bg-white border transition shadow-sm shadow-slate-200/60 hover:shadow-md ${
                n.isPinned
                  ? 'border-indigo-300 ring-2 ring-indigo-500/10 bg-gradient-to-r from-indigo-50/20 via-white to-white'
                  : 'border-slate-200/80'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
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
          ))
        )}
      </div>
    </div>
  );
};

export default TeacherNotices;

