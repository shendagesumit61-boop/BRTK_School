export const EXAM_CATEGORIES = [
  {
    id: 'ghatak_1',
    name: 'Ghatak Chachani 1',
    marathiName: 'घटक चाचणी १ (Unit Test 1)',
    defaultMaxMarks: 20,
    passingMarks: 7,
    term: 'First Term'
  },
  {
    id: 'pratham_satra',
    name: 'Pratham Satra',
    marathiName: 'प्रथम सत्र परीक्षा (Semester 1)',
    defaultMaxMarks: 80,
    passingMarks: 28,
    term: 'First Term'
  },
  {
    id: 'ghatak_2',
    name: 'Ghatak Chachani 2',
    marathiName: 'घटक चाचणी २ (Unit Test 2)',
    defaultMaxMarks: 20,
    passingMarks: 7,
    term: 'Second Term'
  },
  {
    id: 'dwitiya_satra',
    name: 'Dwitiya Satra',
    marathiName: 'द्वितीय सत्र परीक्षा (Annual / Semester 2)',
    defaultMaxMarks: 80,
    passingMarks: 28,
    term: 'Second Term'
  }
];

export const GRADING_SYSTEM = [
  { min: 90, max: 100, grade: 'A1', description: 'उत्कृष्ट (Outstanding)' },
  { min: 80, max: 89, grade: 'A2', description: 'फार छान (Excellent)' },
  { min: 70, max: 79, grade: 'B1', description: 'छान (Very Good)' },
  { min: 60, max: 69, grade: 'B2', description: 'चांगले (Good)' },
  { min: 50, max: 59, grade: 'C1', description: 'समाधानकारक (Satisfactory)' },
  { min: 35, max: 49, grade: 'C2', description: 'उत्तीर्ण (Pass)' },
  { min: 0, max: 34, grade: 'D', description: 'अनुत्तीर्ण (Needs Improvement / Fail)' }
];

export const calculateGrade = (percentage) => {
  const match = GRADING_SYSTEM.find(g => percentage >= g.min && percentage <= g.max);
  return match ? match.grade : (percentage >= 35 ? 'C2' : 'D');
};

