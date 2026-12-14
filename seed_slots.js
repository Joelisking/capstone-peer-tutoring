// Seeds 3 courses and 25 open slots (mixed courses) for the search test.
// Usage: npm i firebase-admin ; GOOGLE_APPLICATION_CREDENTIALS=key.json node seed_slots.js <TUTOR_UID>
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
const tutorUid = process.argv[2];
if (!tutorUid) { console.error('Pass the tutor user UID'); process.exit(1); }

const courses = [
  { code: 'CS 240', title: 'Data Structures' },
  { code: 'CS 180', title: 'Intro Programming' },
  { code: 'MA 261', title: 'Calculus III' },
];

(async () => {
  for (const c of courses) await db.collection('courses').doc(c.code.replace(' ', '')).set(c);
  const base = new Date(); base.setDate(base.getDate() + 1); base.setHours(9, 0, 0, 0);
  // 14 CS 240 slots (forces page 2 at 10 per page), 6 CS 180, 5 MA 261
  const plan = [['CS 240', 14], ['CS 180', 6], ['MA 261', 5]];
  let i = 0;
  for (const [code, n] of plan) {
    for (let k = 0; k < n; k++, i++) {
      const start = new Date(base.getTime() + (i * 7 + k) * 3600 * 1000 * 5);
      await db.collection('slots').add({
        tutor_uid: tutorUid, course_code: code,
        start_time: admin.firestore.Timestamp.fromDate(start),
        duration_min: 60, status: 'open',
        requested_by_uid: '', topic_note: '', tutor_notes: '',
      });
    }
  }
  console.log('Seeded', i, 'slots');
})();
