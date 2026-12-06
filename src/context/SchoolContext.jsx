import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { firestoreService } from '../firebase/firestoreService';
import { getStoredUsers, saveStoredUsers } from '../firebase/authService';
import { ROLES } from '../constants/roles';

const SchoolContext = createContext(null);

export const SchoolProvider = ({ children }) => {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [cultural, setCultural] = useState([]);
  const [sports, setSports] = useState([]);
  const [notices, setNotices] = useState([]);
  const [schoolInfo, setSchoolInfo] = useState({});
  const [loading, setLoading] = useState(true);

  // Notification / Toast state
  const [toast, setToast] = useState(null);

  const showNotification = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const refreshAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [
        loadedClasses,
        loadedSubjects,
        loadedStudents,
        loadedMarks,
        loadedAttendance,
        loadedCultural,
        loadedSports,
        loadedNotices,
        loadedSchoolInfo
      ] = await Promise.all([
        firestoreService.getCollection('classes'),
        firestoreService.getCollection('subjects'),
        firestoreService.getCollection('students'),
        firestoreService.getCollection('marks'),
        firestoreService.getCollection('attendance'),
        firestoreService.getCollection('cultural'),
        firestoreService.getCollection('sports'),
        firestoreService.getCollection('notices'),
        firestoreService.getCollection('schoolInfo')
      ]);

      setClasses(loadedClasses || []);
      setSubjects(loadedSubjects || []);
      setStudents(loadedStudents || []);
      setMarks(loadedMarks || []);
      setAttendance(loadedAttendance || []);
      setCultural(loadedCultural || []);
      setSports(loadedSports || []);
      setNotices(loadedNotices || []);
      setSchoolInfo(loadedSchoolInfo || {});

      const allUsers = getStoredUsers();
      setTeachers(allUsers.filter(u => u.role === ROLES.TEACHER));
    } catch (err) {
      console.error('Error fetching ERP data:', err);
      showNotification('डेटा लोड करताना समस्या आली.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  // ===================== 1. TEACHER MANAGEMENT =====================
  const addTeacher = (teacherData) => {
    const allUsers = getStoredUsers();
    const newTeacher = {
      id: `usr_teacher_${Date.now()}`,
      role: ROLES.TEACHER,
      status: 'Active',
      assignedClasses: [],
      assignedSubjects: [],
      ...teacherData
    };
    const updated = [...allUsers, newTeacher];
    saveStoredUsers(updated);
    setTeachers(updated.filter(u => u.role === ROLES.TEACHER));
    showNotification(`शिक्षक ${newTeacher.name} यशस्वीरित्या जोडले गेले!`);
    return newTeacher;
  };

  const updateTeacher = (id, updates) => {
    const allUsers = getStoredUsers();
    const updated = allUsers.map(u => u.id === id ? { ...u, ...updates } : u);
    saveStoredUsers(updated);
    setTeachers(updated.filter(u => u.role === ROLES.TEACHER));
    showNotification('शिक्षकांची माहिती अपडेट झाली.');
  };

  const deleteTeacher = (id) => {
    const allUsers = getStoredUsers();
    const updated = allUsers.filter(u => u.id !== id);
    saveStoredUsers(updated);
    setTeachers(updated.filter(u => u.role === ROLES.TEACHER));
    showNotification('शिक्षक काढले गेले.');
  };

  // Assign Class Teacher to a Class (Rule: Each class has only one Class Teacher)
  const assignClassTeacher = (classId, teacherId) => {
    const allUsers = getStoredUsers();
    const updated = allUsers.map(u => {
      if (u.id === teacherId) {
        return { ...u, assignedClassTeacherOf: classId };
      }
      // If another teacher previously had this class, clear it
      if (u.assignedClassTeacherOf === classId && u.id !== teacherId) {
        return { ...u, assignedClassTeacherOf: null };
      }
      return u;
    });
    saveStoredUsers(updated);
    setTeachers(updated.filter(u => u.role === ROLES.TEACHER));
    showNotification('वर्गशिक्षक नियुक्ती यशस्वीरित्या पूर्ण झाली!');
  };

  // Assign multiple classes and subjects to a Teacher
  const assignClassesAndSubjects = (teacherId, classIds, subjectIds) => {
    const allUsers = getStoredUsers();
    const updated = allUsers.map(u => {
      if (u.id === teacherId) {
        return { ...u, assignedClasses: classIds, assignedSubjects: subjectIds };
      }
      return u;
    });
    saveStoredUsers(updated);
    setTeachers(updated.filter(u => u.role === ROLES.TEACHER));
    showNotification('वर्ग व विषय वाटप अद्ययावत केले!');
  };

  // ===================== 2. STUDENT MANAGEMENT =====================
  const addStudent = async (studentData) => {
    const newStudent = await firestoreService.addItem('students', studentData);
    setStudents(prev => [...prev, newStudent]);
    showNotification(`विद्यार्थी ${newStudent.name} दाखल झाले.`);
    return newStudent;
  };

  const updateStudent = async (id, updates) => {
    const updated = await firestoreService.updateItem('students', id, updates);
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    showNotification('विद्यार्थ्याची माहिती अपडेट झाली.');
    return updated;
  };

  const deleteStudent = async (id) => {
    await firestoreService.deleteItem('students', id);
    setStudents(prev => prev.filter(s => s.id !== id));
    showNotification('विद्यार्थी काढला गेला.');
  };

  // ===================== 3. SUBJECT MANAGEMENT =====================
  const addSubject = async (subjectData) => {
    const item = await firestoreService.addItem('subjects', subjectData);
    setSubjects(prev => [...prev, item]);
    showNotification(`नवीन विषय ${item.name} जोडला गेला.`);
    return item;
  };

  const updateSubject = async (id, updates) => {
    await firestoreService.updateItem('subjects', id, updates);
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    showNotification('विषय माहिती अद्ययावत केली.');
  };

  const deleteSubject = async (id) => {
    await firestoreService.deleteItem('subjects', id);
    setSubjects(prev => prev.filter(s => s.id !== id));
    showNotification('विषय हटवला गेला.');
  };

  // ===================== 4. ATTENDANCE MANAGEMENT =====================
  // Supports: Present, Absent, Leave
  const saveBulkAttendance = async (records) => {
    const currentList = [...attendance];
    records.forEach(rec => {
      const idx = currentList.findIndex(
        a => a.studentId === rec.studentId && a.date === rec.date
      );
      if (idx >= 0) {
        currentList[idx] = { ...currentList[idx], ...rec };
      } else {
        currentList.unshift({
          id: `att_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          ...rec
        });
      }
    });

    firestoreService.saveCollection('attendance', currentList);
    setAttendance(currentList);
    showNotification(`${records.length} विद्यार्थ्यांची हजेरी नोंदवली गेली!`);
  };

  // ===================== 5. EXAMINATION & MARKS =====================
  // 4 categories: Ghatak Chachani 1, Ghatak Chachani 2, Pratham Satra, Dwitiya Satra
  const saveStudentMarks = async (marksArray) => {
    const currentMarks = [...marks];
    marksArray.forEach(m => {
      const idx = currentMarks.findIndex(
        item => item.examId === m.examId && item.studentId === m.studentId && item.subjectId === m.subjectId
      );
      if (idx >= 0) {
        currentMarks[idx] = { ...currentMarks[idx], ...m };
      } else {
        currentMarks.push({
          id: `mk_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          ...m
        });
      }
    });

    firestoreService.saveCollection('marks', currentMarks);
    setMarks(currentMarks);
    showNotification('परीक्षेचे गुण यशस्वीरित्या सेव्ह केले!');
  };

  // ===================== 6. CULTURAL & SPORTS =====================
  const addCulturalEvent = async (ev) => {
    const item = await firestoreService.addItem('cultural', ev);
    setCultural(prev => [item, ...prev]);
    showNotification('सांस्कृतिक कार्यक्रम जोडला गेला!');
  };

  const addSportsTeam = async (sp) => {
    const item = await firestoreService.addItem('sports', sp);
    setSports(prev => [item, ...prev]);
    showNotification('क्रीडा संघ जोडला गेला!');
  };

  // ===================== 7. NOTICES =====================
  const addNotice = async (not) => {
    const item = await firestoreService.addItem('notices', not);
    setNotices(prev => [item, ...prev]);
    showNotification('नवीन सूचना फलकावर प्रसिद्ध झाली!');
  };

  const deleteNotice = async (id) => {
    await firestoreService.deleteItem('notices', id);
    setNotices(prev => prev.filter(n => n.id !== id));
    showNotification('सूचना हटवली.');
  };

  // Reset to initial state
  const resetDatabase = () => {
    firestoreService.resetAll();
    refreshAllData();
    showNotification('शाळेचा सर्व मूळ डेटा रिसेट केला गेला!');
  };

  return (
    <SchoolContext.Provider
      value={{
        classes,
        subjects,
        teachers,
        students,
        marks,
        attendance,
        cultural,
        sports,
        notices,
        schoolInfo,
        loading,
        refreshAllData,
        // Teacher actions
        addTeacher,
        updateTeacher,
        deleteTeacher,
        assignClassTeacher,
        assignClassesAndSubjects,
        // Student actions
        addStudent,
        updateStudent,
        deleteStudent,
        // Subject actions
        addSubject,
        updateSubject,
        deleteSubject,
        // Attendance
        saveBulkAttendance,
        // Marks
        saveStudentMarks,
        // Cultural & Sports
        addCulturalEvent,
        addSportsTeam,
        // Notices
        addNotice,
        deleteNotice,
        resetDatabase,
        showNotification
      }}
    >
      {children}
      {/* Toast Notification Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl bg-slate-900 text-white border-slate-700 animate-slide-up text-sm font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>{toast.message}</span>
        </div>
      )}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};

