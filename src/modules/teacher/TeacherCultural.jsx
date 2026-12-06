import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Badge } from '../../components/common/Badge';
import { Calendar, MapPin, User, Sparkles } from 'lucide-react';

export const TeacherCultural = () => {
  const { cultural } = useSchool();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-700 to-indigo-700 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={20} className="text-purple-200" />
          <h1 className="text-2xl font-black">सांस्कृतिक उपक्रम (Cultural Activities)</h1>
        </div>
        <p className="text-purple-100 text-xs sm:text-sm">
          शाळेतील सर्व सांस्कृतिक कार्यक्रम, स्पर्धा व सहशालेय उपक्रमांची माहिती
        </p>
      </div>

      {cultural.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-400 text-sm">
          सध्या कोणतेही सांस्कृतिक कार्यक्रम नोंदवलेले नाहीत.
        </div>
      ) : (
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
      )}
    </div>
  );
};

export default TeacherCultural;

