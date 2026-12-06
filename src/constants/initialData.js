import { SCHOOL_CLASSES } from './classes';

export const INITIAL_SCHOOL_INFO = {
  name: "आदर्श माध्यमिक व उच्च माध्यमिक विद्यालय",
  englishName: "Adarsh Smart Model Secondary School",
  affiliation: "Maharashtra State Board (SSC) • U-DISE Code: 27251004502",
  address: "शाळा परिसर, स्टेशन रोड, जिल्हा परिषद समोर, महाराष्ट्र ४११००१",
  phone: "+91 (020) 2567-8901 / 9823012345",
  email: "office@adarshschool.edu.in",
  established: 1982,
  principalName: "डॉ. रमेश विठ्ठल पाटील (M.Sc., M.Ed., Ph.D.)",
  academicYear: "2026-2027",
  tagline: "ज्ञानं परमं बलम् (ज्ञान हेच सर्वोच्च सामर्थ्य)"
};

export const INITIAL_SUBJECTS = [
  { id: 'sub_mar', name: 'मराठी (प्रथम भाषा)', code: 'MAR-101', maxMarks: 100 },
  { id: 'sub_eng', name: 'इंग्रजी (द्वितीय भाषा)', code: 'ENG-102', maxMarks: 100 },
  { id: 'sub_hin', name: 'हिंदी (तृतीय भाषा)', code: 'HIN-103', maxMarks: 100 },
  { id: 'sub_mth', name: 'गणित (भाग १ व २)', code: 'MTH-104', maxMarks: 100 },
  { id: 'sub_sci', name: 'विज्ञान आणि तंत्रज्ञान', code: 'SCI-105', maxMarks: 100 },
  { id: 'sub_soc', name: 'सामाजिक शास्त्रे (इतिहास, भूगोल)', code: 'SOC-106', maxMarks: 100 }
];

export const INITIAL_USERS = [
  {
    id: 'usr_principal_1',
    name: 'डॉ. रमेश पाटील',
    englishName: 'Dr. Ramesh Patil',
    email: 'principal@smartschool.edu',
    role: 'principal',
    qualification: 'M.Sc., M.Ed., Ph.D.',
    phone: '+91 98220 11223',
    experience: '२४ वर्षे (24 Years Experience)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_1',
    name: 'श्री. संजय शिंदे',
    englishName: 'Sanjay Shinde',
    email: 'sanjay.shinde@smartschool.edu',
    role: 'teacher',
    qualification: 'M.Sc. (Maths), B.Ed.',
    phone: '+91 98221 44556',
    assignedClassTeacherOf: 'cls_10a', // Class teacher of 10th-A
    assignedClasses: ['cls_10a', 'cls_10b', 'cls_9a'], // Classes where he teaches
    assignedSubjects: ['sub_mth'], // Teaches Maths
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_2',
    name: 'सौ. सुनिता देशमुख',
    englishName: 'Sunita Deshmukh',
    email: 'sunita.deshmukh@smartschool.edu',
    role: 'teacher',
    qualification: 'M.Sc. (Physics), B.Ed.',
    phone: '+91 98222 77889',
    assignedClassTeacherOf: 'cls_9a', // Class teacher of 9th-A
    assignedClasses: ['cls_9a', 'cls_10a', 'cls_8a'],
    assignedSubjects: ['sub_sci'], // Teaches Science
    avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_3',
    name: 'श्री. प्रकाश जाधव',
    englishName: 'Prakash Jadhav',
    email: 'prakash.jadhav@smartschool.edu',
    role: 'teacher',
    qualification: 'M.A. (Marathi), B.Ed.',
    phone: '+91 98223 33445',
    assignedClassTeacherOf: 'cls_8a', // Class teacher of 8th-A
    assignedClasses: ['cls_8a', 'cls_7a', 'cls_6a'],
    assignedSubjects: ['sub_mar', 'sub_eng'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_4',
    name: 'सौ. अंजली कुलकर्णी',
    englishName: 'Anjali Kulkarni',
    email: 'anjali.kulkarni@smartschool.edu',
    role: 'teacher',
    qualification: 'M.A. (History), B.Ed.',
    phone: '+91 98224 55667',
    assignedClassTeacherOf: 'cls_7a', // Class teacher of 7th-A
    assignedClasses: ['cls_7a', 'cls_8a', 'cls_9a'],
    assignedSubjects: ['sub_soc', 'sub_hin'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_5',
    name: 'श्री. महेश पवार',
    englishName: 'Mahesh Pawar',
    email: 'mahesh.pawar@smartschool.edu',
    role: 'teacher',
    qualification: 'B.P.Ed., M.P.Ed.',
    phone: '+91 98225 66778',
    assignedClassTeacherOf: 'cls_6a', // Class teacher of 6th-A
    assignedClasses: ['cls_6a', 'cls_5a', 'cls_7a'],
    assignedSubjects: ['sub_sci'],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 'usr_teacher_6',
    name: 'सौ. कविता भोसले',
    englishName: 'Kavita Bhosale',
    email: 'kavita.bhosale@smartschool.edu',
    role: 'teacher',
    qualification: 'B.Sc., B.Ed.',
    phone: '+91 98226 88990',
    assignedClassTeacherOf: 'cls_5a', // Class teacher of 5th-A
    assignedClasses: ['cls_5a', 'cls_5b', 'cls_6a'],
    assignedSubjects: ['sub_mar', 'sub_mth'],
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  }
];

export const INITIAL_STUDENTS = [
  // 10th-A Students
  { id: 'stu_101', rollNo: 1, name: 'रोहन सुनील गायकवाड', englishName: 'Rohan Gaikwad', classId: 'cls_10a', className: '10-A', gender: 'Male', parentName: 'सुनील गायकवाड', phone: '9822100001', address: 'शिवाजी नगर, पुणे' },
  { id: 'stu_102', rollNo: 2, name: 'आदिती प्रशांत जोशी', englishName: 'Aditi Joshi', classId: 'cls_10a', className: '10-A', gender: 'Female', parentName: 'प्रशांत जोशी', phone: '9822100002', address: 'कोथरूड, पुणे' },
  { id: 'stu_103', rollNo: 3, name: 'ओमकार विलास मोरे', englishName: 'Omkar More', classId: 'cls_10a', className: '10-A', gender: 'Male', parentName: 'विलास मोरे', phone: '9822100003', address: 'हडपसर, पुणे' },
  { id: 'stu_104', rollNo: 4, name: 'साक्षी विजय कदम', englishName: 'Sakshi Kadam', classId: 'cls_10a', className: '10-A', gender: 'Female', parentName: 'विजय कदम', phone: '9822100004', address: 'सिंहगड रोड, पुणे' },

  // 10th-B Students
  { id: 'stu_105', rollNo: 1, name: 'प्रथमेश आनंद कुलकर्णी', englishName: 'Prathamesh Kulkarni', classId: 'cls_10b', className: '10-B', gender: 'Male', parentName: 'आनंद कुलकर्णी', phone: '9822100005', address: 'वारजे, पुणे' },
  { id: 'stu_106', rollNo: 2, name: 'नेहा दीपक साळुंखे', englishName: 'Neha Salunkhe', classId: 'cls_10b', className: '10-B', gender: 'Female', parentName: 'दीपक साळुंखे', phone: '9822100006', address: 'बिबवेवाडी, पुणे' },

  // 9th-A Students
  { id: 'stu_901', rollNo: 1, name: 'अनिकेत संतोष तांबडे', englishName: 'Aniket Tambade', classId: 'cls_9a', className: '9-A', gender: 'Male', parentName: 'संतोष तांबडे', phone: '9822100007', address: 'कात्रज, पुणे' },
  { id: 'stu_902', rollNo: 2, name: 'ऋतुजा नितीन वाघमारे', englishName: 'Rutuja Waghmare', classId: 'cls_9a', className: '9-A', gender: 'Female', parentName: 'नितीन वाघमारे', phone: '9822100008', address: 'धायरी, पुणे' },

  // 8th-A Students
  { id: 'stu_801', rollNo: 1, name: 'वैभव गणेश चव्हाण', englishName: 'Vaibhav Chavan', classId: 'cls_8a', className: '8-A', gender: 'Male', parentName: 'गणेश चव्हाण', phone: '9822100009', address: 'बाणेर, पुणे' },
  { id: 'stu_802', rollNo: 2, name: 'तन्वी सचिन जगताप', englishName: 'Tanvi Jagtap', classId: 'cls_8a', className: '8-A', gender: 'Female', parentName: 'सचिन जगताप', phone: '9822100010', address: 'औंध, पुणे' },

  // 7th-A Students
  { id: 'stu_701', rollNo: 1, name: 'समर्थ रवींद्र पाटील', englishName: 'Samarth Patil', classId: 'cls_7a', className: '7-A', gender: 'Male', parentName: 'रवींद्र पाटील', phone: '9822100011', address: 'पाषाण, पुणे' },
  { id: 'stu_702', rollNo: 2, name: 'श्रावणी महेश माने', englishName: 'Shravani Mane', classId: 'cls_7a', className: '7-A', gender: 'Female', parentName: 'महेश माने', phone: '9822100012', address: 'विश्रांतवाडी, पुणे' },

  // 6th-A Students
  { id: 'stu_601', rollNo: 1, name: 'यश अमोल शेलार', englishName: 'Yash Shelar', classId: 'cls_6a', className: '6-A', gender: 'Male', parentName: 'अमोल शेलार', phone: '9822100013', address: 'धनकवडी, पुणे' },
  { id: 'stu_602', rollNo: 2, name: 'ईश्वरी प्रविण काळे', englishName: 'Ishwari Kale', classId: 'cls_6a', className: '6-A', gender: 'Female', parentName: 'प्रविण काळे', phone: '9822100014', address: 'सहकार नगर, पुणे' },

  // 5th-A Students
  { id: 'stu_501', rollNo: 1, name: 'आर्यन किशोर थोरात', englishName: 'Aryan Thorat', classId: 'cls_5a', className: '5-A', gender: 'Male', parentName: 'किशोर थोरात', phone: '9822100015', address: 'पद्मावती, पुणे' },
  { id: 'stu_502', rollNo: 2, name: 'सानिका राहुल नलावडे', englishName: 'Sanika Nalawade', classId: 'cls_5a', className: '5-A', gender: 'Female', parentName: 'राहुल नलावडे', phone: '9822100016', address: 'मार्केंट यार्ड, पुणे' }
];

export const INITIAL_MARKS = [
  // 10th-A Ghatak Chachani 1 (Max 20)
  { id: 'mk_1', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_mth', maxMarks: 20, marksObtained: 19 },
  { id: 'mk_2', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_sci', maxMarks: 20, marksObtained: 18 },
  { id: 'mk_3', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_mar', maxMarks: 20, marksObtained: 17 },
  { id: 'mk_4', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_eng', maxMarks: 20, marksObtained: 18 },
  { id: 'mk_5', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_hin', maxMarks: 20, marksObtained: 16 },
  { id: 'mk_6', examId: 'ghatak_1', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_soc', maxMarks: 20, marksObtained: 19 },

  { id: 'mk_7', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_mth', maxMarks: 20, marksObtained: 20 },
  { id: 'mk_8', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_sci', maxMarks: 20, marksObtained: 19 },
  { id: 'mk_9', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_mar', maxMarks: 20, marksObtained: 18 },
  { id: 'mk_10', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_eng', maxMarks: 20, marksObtained: 19 },
  { id: 'mk_11', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_hin', maxMarks: 20, marksObtained: 18 },
  { id: 'mk_12', examId: 'ghatak_1', studentId: 'stu_102', classId: 'cls_10a', subjectId: 'sub_soc', maxMarks: 20, marksObtained: 20 },

  // 10th-A Pratham Satra (Max 80)
  { id: 'mk_13', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_mth', maxMarks: 80, marksObtained: 74 },
  { id: 'mk_14', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_sci', maxMarks: 80, marksObtained: 71 },
  { id: 'mk_15', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_mar', maxMarks: 80, marksObtained: 68 },
  { id: 'mk_16', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_eng', maxMarks: 80, marksObtained: 72 },
  { id: 'mk_17', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_hin', maxMarks: 80, marksObtained: 65 },
  { id: 'mk_18', examId: 'pratham_satra', studentId: 'stu_101', classId: 'cls_10a', subjectId: 'sub_soc', maxMarks: 80, marksObtained: 75 }
];

export const INITIAL_ATTENDANCE = [
  { id: 'att_1', date: '2026-11-09', classId: 'cls_10a', studentId: 'stu_101', status: 'Present', remarks: 'वेळेवर उपस्थित' },
  { id: 'att_2', date: '2026-11-09', classId: 'cls_10a', studentId: 'stu_102', status: 'Present', remarks: '' },
  { id: 'att_3', date: '2026-11-09', classId: 'cls_10a', studentId: 'stu_103', status: 'Late', remarks: '१० मिनिटे उशिरा' },
  { id: 'att_4', date: '2026-11-09', classId: 'cls_10a', studentId: 'stu_104', status: 'Leave', remarks: 'आजारी रजा अर्ज मंजूर' },

  { id: 'att_5', date: '2026-11-10', classId: 'cls_10a', studentId: 'stu_101', status: 'Present', remarks: '' },
  { id: 'att_6', date: '2026-11-10', classId: 'cls_10a', studentId: 'stu_102', status: 'Present', remarks: '' },
  { id: 'att_7', date: '2026-11-10', classId: 'cls_10a', studentId: 'stu_103', status: 'Present', remarks: '' },
  { id: 'att_8', date: '2026-11-10', classId: 'cls_10a', studentId: 'stu_104', status: 'Present', remarks: '' }
];

export const INITIAL_CULTURAL = [
  {
    id: 'cult_1',
    title: 'वार्षिक स्नेहसंमेलन २०२६ (Annual Cultural Gathering)',
    category: 'नाट्य व संगीत महोत्सव',
    date: '2026-12-22',
    venue: 'शाळा मुख्य प्रेक्षागृह (Main Auditorium)',
    coordinator: 'सौ. अंजली कुलकर्णी',
    status: 'Upcoming',
    description: 'विद्यार्थ्यांचे लोकनृत्य, समूहगान, एकांकिका व सांस्कृतिक सादरीकरण.'
  },
  {
    id: 'cult_2',
    title: 'राज्यस्तरीय विज्ञान व गणित प्रदर्शन',
    category: 'विज्ञान व तंत्रज्ञान',
    date: '2026-11-28',
    venue: 'विज्ञान प्रयोगशाळा संकुल',
    coordinator: 'सौ. सुनिता देशमुख',
    status: 'Upcoming',
    description: 'इयत्ता ५ वी ते १० वी मधील विद्यार्थ्यांचे नाविन्यपूर्ण सायन्स मॉडेल्स प्रदर्शन.'
  },
  {
    id: 'cult_3',
    title: 'शिवजयंती वक्तृत्व व निबंध स्पर्धा',
    category: 'साहित्य व वक्तृत्व',
    date: '2026-10-15',
    venue: 'सभागृह क्र. २',
    coordinator: 'श्री. प्रकाश जाधव',
    status: 'Completed',
    description: 'छत्रपती शिवाजी महाराज यांच्या प्रशासकीय कौशल्यावर आधारित उत्कृष्ट भाषणे.'
  }
];

export const INITIAL_SPORTS = [
  {
    id: 'sp_1',
    name: 'कबड्डी अजिंक्यपद संघ (Senior Kabaddi Team)',
    sport: 'कबड्डी (Kabaddi)',
    coach: 'श्री. महेश पवार',
    captain: 'रोहन गायकवाड (१० वी अ)',
    playersCount: 12,
    achievements: 'जिल्हास्तरीय प्रथम क्रमांक २०२५'
  },
  {
    id: 'sp_2',
    name: 'खो-खो अजिंक्यपद संघ (Kho-Kho Team)',
    sport: 'खो-खो (Kho-Kho)',
    coach: 'श्री. महेश पवार',
    captain: 'साक्षी कदम (१० वी अ)',
    playersCount: 12,
    achievements: 'तालुकास्तरीय उपविजेते'
  },
  {
    id: 'sp_3',
    name: 'शालेय ॲथलेटिक्स व धावणे पथक',
    sport: 'धावणे व मैदानी खेळ',
    coach: 'श्री. महेश पवार',
    captain: 'ओमकार मोरे',
    playersCount: 16,
    achievements: '१०० मी व २०० मी धावणे सुवर्णपदक'
  }
];

export const INITIAL_NOTICES = [
  {
    id: 'not_1',
    title: 'प्रथम सत्र परीक्षा २०२६-२७ वेळापत्रक प्रसिद्ध',
    category: 'परीक्षा (Exams)',
    priority: 'High',
    author: 'मुख्याध्यापक कार्यालय',
    date: '2026-11-08',
    content: 'इयत्ता ५ वी ते १० वी ची प्रथम सत्र परीक्षा पुढील आठवड्यापासून सुरू होत आहे. सर्व विद्यार्थ्यांनी अधिकृत हॉल तिकीट व ओळखपत्र सोबत बाळगावे.',
    isPinned: true
  },
  {
    id: 'not_2',
    title: 'पालक-शिक्षक मेळावा (PTA Meeting) सूचना',
    category: 'पालक संपर्क',
    priority: 'Normal',
    author: 'श्री. संजय शिंदे (ज्येष्ठ शिक्षक)',
    date: '2026-11-05',
    content: 'शनिवार दि. २२ नोव्हेंबर रोजी सकाळी ९:०० वाजता इयत्ता १० वी च्या विद्यार्थ्यांच्या पालकांसाठी विशेष मार्गदर्शन सभेचे आयोजन करण्यात आले आहे.',
    isPinned: true
  },
  {
    id: 'not_3',
    title: 'दिवाळी सुट्टी व शाळा पूर्ववत सुरू होण्याबाबत',
    category: 'सुट्टी व प्रशासकीय',
    priority: 'Normal',
    author: 'मुख्याध्यापक कार्यालय',
    date: '2026-10-28',
    content: 'दिवाळी सणानिमित्त शाळा बंद राहील व नियमित अध्यापन सत्र दिलेल्या तारखेनुसार सुरू होईल.',
    isPinned: false
  }
];

