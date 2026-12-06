import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { getFirebaseConfig, isFirebaseLive } from '../../firebase/config';
import { useSchool } from '../../context/SchoolContext';
import { Database, ShieldCheck, RefreshCw } from 'lucide-react';

export const FirebaseModal = ({ isOpen, onClose }) => {
  const currentConfig = getFirebaseConfig();
  const { resetDatabase, showNotification } = useSchool();

  const [apiKey, setApiKey] = useState(currentConfig.apiKey || '');
  const [authDomain, setAuthDomain] = useState(currentConfig.authDomain || '');
  const [projectId, setProjectId] = useState(currentConfig.projectId || '');
  const [storageBucket, setStorageBucket] = useState(currentConfig.storageBucket || '');
  const [appId, setAppId] = useState(currentConfig.appId || '');

  const handleSave = (e) => {
    e.preventDefault();
    const configToSave = {
      apiKey: apiKey.trim(),
      authDomain: authDomain.trim(),
      projectId: projectId.trim(),
      storageBucket: storageBucket.trim(),
      appId: appId.trim()
    };
    localStorage.setItem('smart_school_firebase_cfg', JSON.stringify(configToSave));
    showNotification('Firebase कॉन्फिगरेशन सेव्ह झाले! ॲप रीलोड होत आहे...');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const handleReset = () => {
    localStorage.removeItem('smart_school_firebase_cfg');
    showNotification('डिफॉल्ट सिम्युलेटेड मोडवर रीसेट केले.');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Firebase Cloud Database & Auth Configuration"
      subtitle="Google Firebase प्रोजेक्ट कनेक्ट करा किंवा ऑफलाइन स्थानिक सिंक वापरा"
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isFirebaseLive ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-indigo-50 border-indigo-200 text-indigo-900'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${isFirebaseLive ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
              <Database className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider">डेटाबेस स्थिती</p>
              <h4 className="text-xs font-bold">
                {isFirebaseLive ? 'Live Firebase Cloud Connected' : 'Simulated Dual-Mode (Offline + Cloud Ready)'}
              </h4>
            </div>
          </div>
          <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${
            isFirebaseLive ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-indigo-100 text-indigo-800 border-indigo-300'
          }`}>
            {isFirebaseLive ? 'Active Cloud' : 'Active Local ERP'}
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Firebase API Key</label>
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Auth Domain</label>
              <input
                type="text"
                value={authDomain}
                onChange={(e) => setAuthDomain(e.target.value)}
                placeholder="project.firebaseapp.com"
                className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project ID</label>
              <input
                type="text"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                placeholder="smart-school-xxxx"
                className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Storage Bucket</label>
              <input
                type="text"
                value={storageBucket}
                onChange={(e) => setStorageBucket(e.target.value)}
                placeholder="project.appspot.com"
                className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">App ID</label>
              <input
                type="text"
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                placeholder="1:12345:web:abcdef"
                className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 underline"
            >
              रीसेट करा (Reset Default)
            </button>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={onClose}>
                रद्द करा
              </Button>
              <Button type="submit" variant="primary" size="sm" icon={ShieldCheck}>
                सेव्ह करा
              </Button>
            </div>
          </div>
        </form>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
          <div>
            <h5 className="text-xs font-bold text-slate-800">शाळेचा डेटा मूळ स्थितीत आणा</h5>
            <p className="text-[11px] text-slate-500">इयत्ता ५ ते १० वी, शिक्षक व परीक्षा डेटा पूर्ववत करा</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            onClick={() => {
              resetDatabase();
              onClose();
            }}
          >
            रीसेट डेटा
          </Button>
        </div>
      </div>
    </Modal>
  );
};

