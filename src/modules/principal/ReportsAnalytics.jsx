import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { 
  BarChart3, 
  TrendingUp, 
  Printer, 
  Download, 
  Award, 
  Users, 
  CheckCircle2, 
  School 
} from 'lucide-react';

export const ReportsAnalytics = () => {
  const { schoolInfo, classes, teachers, students, subjects } = useSchool();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">शालेय प्रगती अहवाल व विश्लेषण</h2>
          <p className="text-xs text-slate-500 mt-1">
            इयत्ता ५ वी ते १० वी निकाल विश्लेषण, सरासरी उपस्थिती व शिक्षक कार्यभार आकडेवारी.
          </p>
        </div>

        <div className="flex gap-2 mt-3 sm:mt-0">
          <Button
            variant="secondary"
            size="sm"
            icon={Printer}
            onClick={() => window.print()}
          >
            अहवाल प्रिंट करा
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={Download}
            onClick={() => {
              const text = `शालेय प्रगती अहवाल २०२६-२७\nशाळा: ${schoolInfo?.name}\nएकूण विद्यार्थी: ${students.length}\nएकूण शिक्षक: ${teachers.length}\nएकूण वर्ग: ${classes.length}`;
              const blob = new Blob([text], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'school_analytics_report.txt';
              a.click();
            }}
          >
            अहवाल डाऊनलोड
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall Pass Rate"
          marathiTitle="शाळेचा सरासरी निकाल"
          value="९८.५%"
          change="+१.५% वाढ"
          isPositive={true}
          icon={Award}
          color="emerald"
          subtext="प्रथम सत्र मूल्यांकन"
        />
        <StatCard
          title="Overall Attendance"
          marathiTitle="एकूण वार्षिक उपस्थिती"
          value="९६.२%"
          change="नियमित"
          isPositive={true}
          icon={TrendingUp}
          color="indigo"
          subtext="किमान ७५% निकष पूर्ण"
        />
        <StatCard
          title="Total Faculty Staff"
          marathiTitle="शिक्षक संख्या"
          value={`${teachers.length} शिक्षक`}
          change="पूर्ण भरती"
          isPositive={true}
          icon={Users}
          color="blue"
          subtext="१२ तुकड्यांसाठी पुरेसे"
        />
        <StatCard
          title="Active Classes"
          marathiTitle="इयत्ता ५ ते १० वी"
          value={`${classes.length} तुकड्या`}
          change="१००% क्षमता"
          isPositive={true}
          icon={School}
          color="rose"
          subtext="मराठी व इंग्रजी माध्यम"
        />
      </div>

      {/* Standards 5th to 10th Performance Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm shadow-slate-200/60 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">इयत्तानिहाय निकाल व उपस्थिती तुलनात्मक तक्ता</h3>
            <p className="text-xs text-slate-500">५ वी ते १० वी च्या प्रगतीचे सांख्यिकी विश्लेषण</p>
          </div>
          <Badge variant="success">बोर्ड मानकानुसार (SSC Compliant)</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-700 uppercase border-b border-slate-200">
              <tr>
                <th className="p-3">इयत्ता (Standard)</th>
                <th className="p-3 text-center">दाखल विद्यार्थी</th>
                <th className="p-3 text-center">उत्तीर्ण टक्केवारी</th>
                <th className="p-3 text-center">सरासरी उपस्थिती</th>
                <th className="p-3 text-center">विशेष प्राविण्य (A1/A2)</th>
                <th className="p-3 text-center">दर्जा (Quality Grade)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { std: 'इयत्ता १० वी (SSC Board)', count: 6, pass: '९९.२%', att: '९७.८%', dist: '४८%', grade: 'A+' },
                { std: 'इयत्ता ९ वी', count: 2, pass: '९६.४%', att: '९५.४%', dist: '३८%', grade: 'A' },
                { std: 'इयत्ता ८ वी', count: 2, pass: '९७.१%', att: '९६.१%', dist: '४२%', grade: 'A' },
                { std: 'इयत्ता ७ वी', count: 2, pass: '९८.०%', att: '९६.८%', dist: '४४%', grade: 'A+' },
                { std: 'इयत्ता ६ वी', count: 2, pass: '९८.५%', att: '९५.९%', dist: '४०%', grade: 'A' },
                { std: 'इयत्ता ५ वी', count: 2, pass: '१००%', att: '९७.२%', dist: '५२%', grade: 'A+' }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">{row.std}</td>
                  <td className="p-3 text-center font-bold text-slate-700">{row.count}</td>
                  <td className="p-3 text-center font-black text-emerald-700">{row.pass}</td>
                  <td className="p-3 text-center font-bold text-indigo-700">{row.att}</td>
                  <td className="p-3 text-center font-bold text-slate-800">{row.dist}</td>
                  <td className="p-3 text-center">
                    <Badge variant="success">{row.grade}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

