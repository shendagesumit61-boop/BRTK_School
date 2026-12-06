import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Badge } from '../../components/common/Badge';
import { Trophy, Medal } from 'lucide-react';

export const TeacherSports = () => {
  const { sports } = useSchool();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <Trophy size={20} className="text-amber-100" />
          <h1 className="text-2xl font-black">क्रीडा विभाग व स्पर्धा (Sports Activities)</h1>
        </div>
        <p className="text-amber-100 text-xs sm:text-sm">
          शालेय क्रीडा संघ, प्रशिक्षक, कर्णधार व विशेष क्रीडा कामगिरी
        </p>
      </div>

      {sports.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-400 text-sm">
          सध्या कोणतेही क्रीडा संघ नोंदवलेले नाहीत.
        </div>
      ) : (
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
      )}
    </div>
  );
};

export default TeacherSports;

