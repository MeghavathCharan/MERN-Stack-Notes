function findStudent(students, studentId) {
  return students.find(s => s.id === studentId) || null;
}

function findCourse(courses, courseId) {
  return courses.find(c => c.id === courseId) || null;
}

function hasPrerequisites(student, course) {
  return course.prerequisites.every(p => student.completed.includes(p));
}

function seatsRemaining(courseId, state, courses) {
  const course = findCourse(courses, courseId);
  if (!course) return 0;
  const enrolledCount = state.enrollments.filter(e => e.courseId === courseId).length;
  return course.capacity - enrolledCount;
}

function placeOnWaitlist(state, courseId, studentId) {
  const current = state.waitlists[courseId] || [];
  const newWaitlists = { ...state.waitlists, [courseId]: [...current, studentId] };
  return { ...state, waitlists: newWaitlists };
}

function promoteFromWaitlist(state, courseId) {
  const current = state.waitlists[courseId] || [];
  if (!current.length) return { state, promotedStudentId: null };
  const [promotedStudentId, ...rest] = current;
  const newWaitlists = { ...state.waitlists, [courseId]: rest };
  return { state: { ...state, waitlists: newWaitlists }, promotedStudentId };
}

function computeTuition(billing, student) {
  return function(nCourses) {
    const base = billing.feePerCourse * nCourses * (1 - (student.scholarshipPct || 0) / 100);
    return base * (1 + (billing.taxPct || 0) / 100);
  };
}

function processPayment(student, amount) {
  if (student.walletBalance >= amount) {
    return { ok: true, student: { ...student, walletBalance: student.walletBalance - amount } };
  }
  return { ok: false, student };
}

function enroll(state, studentId, courseId) {
  return { ...state, enrollments: [...state.enrollments, { studentId, courseId }] };
}

function log(state, event) {
  return { ...state, ledger: [...state.ledger, event] };
}

function applyRequest(state, students, courses, billing, request) {
  const { studentId, courseId } = request;
  const student = findStudent(students, studentId);
  const course = findCourse(courses, courseId);

  if (!student || !course) {
    return { state: log(state, { type: "REQUEST_INVALID", meta: { studentId, courseId } }), students };
  }

  if (!hasPrerequisites(student, course)) {
    const newState = placeOnWaitlist(state, courseId, studentId);
    return { state: log(newState, { type: "WAITLIST_PREREQ", meta: { studentId, courseId } }), students };
  }

  if (seatsRemaining(courseId, state, courses) <= 0) {
    const newState = placeOnWaitlist(state, courseId, studentId);
    return { state: log(newState, { type: "WAITLIST_FULL", meta: { studentId, courseId } }), students };
  }

  const fee = computeTuition(billing, student)(1);
  const payment = processPayment(student, fee);
  const updatedStudents = students.map(s => s.id === studentId ? payment.student : s);

  if (!payment.ok) {
    const newState = placeOnWaitlist(state, courseId, studentId);
    return { state: log(newState, { type: "WAITLIST_FUNDS", meta: { studentId, courseId } }), students: updatedStudents };
  }

  const enrolledState = enroll(state, studentId, courseId);
  return { state: log(enrolledState, { type: "ENROLL_OK", meta: { studentId, courseId, fee } }), students: updatedStudents };
}

function runRegistration(state, students, courses, billing, batch) {
  return batch.reduce(({ state, students }, request) => {
    let result = applyRequest(state, students, courses, billing, request);
    state = result.state;
    students = result.students;

    const courseId = request.courseId;
    while (seatsRemaining(courseId, state, courses) > 0) {
      const { state: newState, promotedStudentId } = promoteFromWaitlist(state, courseId);
      if (!promotedStudentId) break;

      const promotedStudent = findStudent(students, promotedStudentId);
      const fee = computeTuition(billing, promotedStudent)(1);
      const payment = processPayment(promotedStudent, fee);
      students = students.map(s => s.id === promotedStudentId ? payment.student : s);

      if (payment.ok) {
        state = log(enroll(newState, promotedStudentId, courseId), { type: "PROMOTION_OK", meta: { studentId: promotedStudentId, courseId, fee } });
      } else {
        state = log(newState, { type: "PROMOTION_FAIL_FUNDS", meta: { studentId: promotedStudentId, courseId } });
        break;
      }
    }

    return { state, students };
  }, { state, students });
}

// Example usage
const students = [
  { id: "S1", name: "Asha", completed: ["CS101"], walletBalance: 1500, scholarshipPct: 20 },
  { id: "S2", name: "Ravi", completed: [], walletBalance: 600, scholarshipPct: 0 },
  { id: "S3", name: "Maya", completed: ["CS101"], walletBalance: 300, scholarshipPct: 50 }
];

const courses = [
  { id: "CS101", title: "Intro to CS", capacity: 2, prerequisites: [] },
  { id: "CS201", title: "Data Structures", capacity: 2, prerequisites: ["CS101"] }
];

const billing = { feePerCourse: 600, taxPct: 5 };

let state = { enrollments: [], waitlists: {}, ledger: [] };

const batch = [
  { studentId: "S1", courseId: "CS201" },
  { studentId: "S2", courseId: "CS101" },
  { studentId: "S3", courseId: "CS201" }
];

const result = runRegistration(state, students, courses, billing, batch);
console.log(JSON.stringify(result, null, 2));
