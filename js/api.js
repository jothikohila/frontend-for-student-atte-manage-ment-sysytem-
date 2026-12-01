const DEMO_DATA_KEY = "attendance-demo-data";
const DEMO_USER_KEY = "attendance-demo-user";
const DEMO_TOKEN_KEY = "attendance-demo-token";

const demoStudents = [
  { student_id: "STU2024001", name: "Manju Reddy", email: "manju@gmail.com", department: "Computer Science", year: 3, section: "A" },
  { student_id: "STU2024002", name: "Arjun Kumar", email: "arjun.kumar@college.edu", department: "Computer Science", year: 3, section: "A" },
  { student_id: "STU2024003", name: "Aisha Sharma", email: "aisha.sharma@college.edu", department: "Computer Science", year: 3, section: "A" },
  { student_id: "STU2024004", name: "Rohan Mehta", email: "rohan.mehta@college.edu", department: "Computer Science", year: 3, section: "A" },
  { student_id: "STU2024005", name: "Kavya Nair", email: "kavya.nair@college.edu", department: "Computer Science", year: 3, section: "A" },
  { student_id: "STU2024006", name: "Dev Patel", email: "dev.patel@college.edu", department: "Computer Science", year: 3, section: "A" },
];

function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateOffset(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function createDemoData() {
  const attendance = [];
  for (let offset = -180; offset < 0; offset += 1) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    demoStudents.forEach((student, studentIndex) => {
      const dayIndex = Math.floor(Math.abs(offset) / 7);
      if ((dayIndex + studentIndex) % 8 === 0) return;
      const pattern = (dayIndex + studentIndex * 3) % 17;
      const status = pattern === 0 ? "ABSENT" : pattern === 1 ? "HALF_DAY" : "PRESENT";
      attendance.push({
        student_id: student.student_id,
        attendance_date: localDate(date),
        check_in: status === "ABSENT" ? "-" : pattern % 2 ? "09:03" : "08:52",
        check_out: status === "ABSENT" ? "-" : pattern === 1 ? "13:10" : "16:12",
        status,
      });
    });
  }
  const today = localDate(new Date());
  attendance.push(
    { student_id: "STU2024002", attendance_date: today, check_in: "08:48", check_out: "16:05", status: "PRESENT" },
    { student_id: "STU2024003", attendance_date: today, check_in: "08:56", check_out: "16:12", status: "PRESENT" },
    { student_id: "STU2024004", attendance_date: today, check_in: "-", check_out: "-", status: "ABSENT" },
    { student_id: "STU2024005", attendance_date: today, check_in: "09:02", check_out: "13:15", status: "HALF_DAY" },
    { student_id: "STU2024006", attendance_date: today, check_in: "08:51", check_out: "16:08", status: "PRESENT" },
  );

  const faculty = [
    { id: 1, name: "Priya Sharma", username: "priya", password: "priya@123", department: "Computer Science", year: 3, section: "A" },
    { id: 2, name: "Rahul Verma", username: "rahul", password: "rahul@123", department: "Computer Science", year: 2, section: "B" },
    { id: 3, name: "Neha Iyer", username: "neha", password: "neha@123", department: "Information Technology", year: 3, section: "A" },
  ];
  const admins = [
    { id: 1, name: "Campus Administrator", username: "admin", password: "Admin@123", department: "Administration" },
  ];

  return {
    version: 1,
    students: demoStudents.map((student) => ({ ...student })),
    faculty,
    admins,
    attendance,
    leaves: [
      {
        id: 1, student_id: "STU2024001", student_name: "Manju Reddy", leave_type: "SL",
        start_date: dateOffset(-28), end_date: dateOffset(-28), reason: "Reason: Migraine\n\nDescription: Doctor-advised rest.",
        status: "APPROVED", remarks: "Please rest and recover.", created_at: dateOffset(-30),
      },
      {
        id: 2, student_id: "STU2024001", student_name: "Manju Reddy", leave_type: "SL",
        start_date: dateOffset(2), end_date: dateOffset(2), reason: "Reason: Medical appointment\n\nDescription: Follow-up consultation.",
        status: "PENDING", remarks: "", created_at: dateOffset(-1),
      },
      {
        id: 3, student_id: "STU2024004", student_name: "Rohan Mehta", leave_type: "SL",
        start_date: dateOffset(-10), end_date: dateOffset(-10), reason: "Reason: Fever\n\nDescription: Resting at home.",
        status: "REJECTED", remarks: "Please contact the faculty office.", created_at: dateOffset(-12),
      },
    ],
    notifications: [
      { id: 1, email: "manju@gmail.com", title: "Attendance is up to date", message: "Your recent attendance has been recorded. Keep up your great progress.", is_read: false },
      { id: 2, email: "manju@gmail.com", title: "Sick leave request received", message: "Your request is pending faculty review.", is_read: false },
      { id: 3, email: "manju@gmail.com", title: "Monthly summary ready", message: "Your attendance summary is available in your dashboard.", is_read: true },
    ],
    holidays: [
      { holiday_date: dateOffset(18), description: "Campus Foundation Day" },
      { holiday_date: dateOffset(42), description: "Regional Festival Holiday" },
    ],
    nextLeaveId: 4,
    nextStudentId: 7,
    nextFacultyId: 4,
    nextAdminId: 2,
    nextNotificationId: 4,
  };
}

function readDemoData() {
  const saved = localStorage.getItem(DEMO_DATA_KEY);
  if (!saved) {
    const initialData = createDemoData();
    localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(initialData));
    return initialData;
  }
  const data = JSON.parse(saved);
  if (data.version !== 1 || !Array.isArray(data.students) || !Array.isArray(data.attendance)) {
    throw new Error("Saved demo data is invalid. Clear this site's local storage to reset the demo.");
  }
  if (!Array.isArray(data.admins)) {
    data.admins = [
      { id: 1, name: "Campus Administrator", username: "admin", password: "Admin@123", department: "Administration" },
    ];
    data.nextAdminId = 2;
    writeDemoData(data);
  } else if (!Number.isInteger(data.nextAdminId)) {
    data.nextAdminId = data.admins.reduce((nextId, admin) => Math.max(nextId, Number(admin.id) || 0), 0) + 1;
    writeDemoData(data);
  }
  return data;
}

function writeDemoData(data) {
  localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(data));
}

function getToken() {
  return localStorage.getItem(DEMO_TOKEN_KEY);
}

function getUser() {
  const user = localStorage.getItem(DEMO_USER_KEY);
  return user ? JSON.parse(user) : null;
}

function saveSession(token, user) {
  localStorage.setItem(DEMO_TOKEN_KEY, token);
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(DEMO_TOKEN_KEY);
  localStorage.removeItem(DEMO_USER_KEY);
  window.location.href = "index.html";
}

function response(data) {
  return { success: true, data };
}

function requireUser() {
  const user = getUser();
  if (!getToken() || !user) throw new Error("Your demo session has ended. Please sign in again.");
  return user;
}

function requireRole(user, roles) {
  if (!roles.includes(user.role)) throw new Error("This action is not available for your demo role.");
}

function timeNow() {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}

function findStudent(data, studentId) {
  return data.students.find((student) => student.student_id === studentId);
}

function attendanceFor(data, studentId, date) {
  return data.attendance.find((record) => record.student_id === studentId && record.attendance_date === date);
}

function isOnApprovedLeave(data, studentId, date) {
  return data.leaves.some((leave) => leave.student_id === studentId && leave.status === "APPROVED"
    && leave.start_date <= date && leave.end_date >= date);
}

function attendanceSummary(records) {
  const present = records.filter((record) => record.status === "PRESENT").length;
  const absent = records.filter((record) => record.status === "ABSENT").length;
  const halfDay = records.filter((record) => record.status === "HALF_DAY").length;
  const incomplete = records.filter((record) => record.status === "INCOMPLETE").length;
  const total = present + absent + halfDay + incomplete;
  return {
    present, absent, half_day: halfDay, incomplete, total,
    attendance_percentage: total ? Math.round((present + halfDay * 0.5) / total * 100) : 0,
  };
}

function csvEscape(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function downloadDemoCsv(type, filename, from, to) {
  const data = readDemoData();
  const rows = type === "attendance"
    ? [["Student ID", "Student", "Date", "Check in", "Check out", "Status"],
      ...data.attendance.filter((record) => record.attendance_date >= from && record.attendance_date <= to)
        .map((record) => {
          const student = findStudent(data, record.student_id);
          return [record.student_id, student ? student.name : "", record.attendance_date, record.check_in, record.check_out, record.status];
        })]
    : type === "summary"
      ? [["Student ID", "Student", "Present", "Absent", "Half day", "Attendance %"],
        ...data.students.map((student) => {
          const summary = attendanceSummary(data.attendance.filter((record) => record.student_id === student.student_id
            && record.attendance_date >= from && record.attendance_date <= to));
          return [student.student_id, student.name, summary.present, summary.absent, summary.half_day, summary.attendance_percentage];
        })]
      : [["Student", "Leave date", "Type", "Reason", "Status", "Remarks"],
        ...data.leaves.filter((leave) => leave.start_date >= from && leave.start_date <= to)
          .map((leave) => [leave.student_name, leave.start_date, "Sick Leave", leave.reason, leave.status, leave.remarks])];

  const blob = new Blob([rows.map((row) => row.map(csvEscape).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${filename}_${from}_to_${to}.csv`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function api(path, method = "GET", body = null) {
  const requestUrl = new URL(path, window.location.href);
  const route = requestUrl.pathname.replace(/^.*\/api/, "") || requestUrl.pathname;
  const verb = method.toUpperCase();

  if (route === "/auth/student-dev-login" && verb === "POST") {
    const data = readDemoData();
    const student = data.students.find((item) => item.email.toLowerCase() === String(body.email || "").trim().toLowerCase());
    if (!student) throw new Error("No student account matches that email. Ask the administrator to add you.");
    return response({ token: "demo-student-session", user: { ...student, role: "STUDENT" } });
  }
  if (route === "/auth/login" && verb === "POST") {
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const data = readDemoData();
    const admin = data.admins.find((item) => item.username.toLowerCase() === username && item.password === password);
    if (admin) {
      const { password: ignoredPassword, ...profile } = admin;
      return response({ token: "demo-admin-session", user: { ...profile, role: "ADMIN" } });
    }
    const faculty = data.faculty.find((item) => item.username.toLowerCase() === username && item.password === password);
    if (!faculty) throw new Error("Incorrect username or password.");
    const { password: ignoredPassword, ...profile } = faculty;
    return response({ token: "demo-faculty-session", user: { ...profile, role: "FACULTY" } });
  }

  const user = requireUser();
  const data = readDemoData();
  const today = localDate(new Date());

  if (route === "/attendance/today" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    const attendance = attendanceFor(data, user.student_id, today) || null;
    const holiday = data.holidays.find((item) => item.holiday_date === today);
    const onLeave = isOnApprovedLeave(data, user.student_id, today);
    return response({
      attendance, holiday: holiday ? holiday.description : null, on_leave: onLeave,
      can_check_in: !attendance && !holiday && !onLeave,
      can_check_out: Boolean(attendance && attendance.check_in !== "-" && !attendance.check_out && !onLeave),
    });
  }
  if (route === "/analytics/my" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    const records = data.attendance.filter((record) => record.student_id === user.student_id);
    const summary = attendanceSummary(records);
    const sickLeave = data.leaves.filter((leave) => leave.student_id === user.student_id && leave.status === "APPROVED")
      .reduce((sum, leave) => sum + Math.max(1, Math.round((new Date(`${leave.end_date}T12:00:00`) - new Date(`${leave.start_date}T12:00:00`)) / 86400000) + 1), 0);
    return response({ ...summary, sick_leave: sickLeave, monthly: monthlyAttendance(records) });
  }
  if (route === "/attendance/my" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    const records = data.attendance.filter((record) => record.student_id === user.student_id)
      .sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));
    return response({ records });
  }
  if (route === "/attendance/check-in" && verb === "POST") {
    requireRole(user, ["STUDENT"]);
    const current = attendanceFor(data, user.student_id, today);
    if (current) throw new Error("You already have an attendance record for today.");
    if (isOnApprovedLeave(data, user.student_id, today)) throw new Error("You are on approved sick leave today.");
    data.attendance.push({ student_id: user.student_id, attendance_date: today, check_in: timeNow(), check_out: "", status: "INCOMPLETE" });
    writeDemoData(data);
    return response({ message: "Checked in successfully." });
  }
  if (route === "/attendance/check-out" && verb === "POST") {
    requireRole(user, ["STUDENT"]);
    const current = attendanceFor(data, user.student_id, today);
    if (!current || !current.check_in || current.check_in === "-") throw new Error("Check in before checking out.");
    if (current.check_out) throw new Error("You have already checked out today.");
    current.check_out = timeNow();
    const [inHour, inMinute] = current.check_in.split(":").map(Number);
    const [outHour, outMinute] = current.check_out.split(":").map(Number);
    current.status = outHour * 60 + outMinute - (inHour * 60 + inMinute) >= 240 ? "PRESENT" : "HALF_DAY";
    writeDemoData(data);
    return response({ message: "Checked out successfully." });
  }
  if (route === "/notifications" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    return response({ notifications: data.notifications.filter((item) => item.email === user.email) });
  }
  if (route === "/notifications/unread-count" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    return response({ unread: data.notifications.filter((item) => item.email === user.email && !item.is_read).length });
  }
  const notificationMatch = route.match(/^\/notifications\/(\d+)\/read$/);
  if (notificationMatch && verb === "PUT") {
    requireRole(user, ["STUDENT"]);
    const notification = data.notifications.find((item) => item.id === Number(notificationMatch[1]) && item.email === user.email);
    if (notification) notification.is_read = true;
    writeDemoData(data);
    return response({ message: "Notification marked as read." });
  }
  if (route === "/notifications/read-all" && verb === "PUT") {
    requireRole(user, ["STUDENT"]);
    data.notifications.filter((item) => item.email === user.email).forEach((item) => { item.is_read = true; });
    writeDemoData(data);
    return response({ message: "Notifications marked as read." });
  }
  if (route === "/leaves/my" && verb === "GET") {
    requireRole(user, ["STUDENT"]);
    return response({ leaves: data.leaves.filter((leave) => leave.student_id === user.student_id) });
  }
  if (route === "/leaves" && verb === "POST") {
    requireRole(user, ["STUDENT"]);
    if (body.leave_type !== "SL") throw new Error("Only sick leave requests are available.");
    if (!body.start_date || !body.reason) throw new Error("Enter a leave date and reason.");
    data.leaves.push({
      id: data.nextLeaveId++, student_id: user.student_id, student_name: user.name, leave_type: "SL",
      start_date: body.start_date, end_date: body.end_date || body.start_date, reason: body.reason,
      status: "PENDING", remarks: "", created_at: today,
    });
    data.notifications.unshift({
      id: data.nextNotificationId++, email: user.email, title: "Sick leave request received",
      message: `Your sick leave request for ${body.start_date} is pending faculty review.`, is_read: false,
    });
    writeDemoData(data);
    return response({ message: "Sick leave request submitted." });
  }
  const leaveMatch = route.match(/^\/leaves\/(\d+)(?:\/(cancel|review))?$/);
  if (leaveMatch && leaveMatch[2] === "cancel" && verb === "PUT") {
    requireRole(user, ["STUDENT"]);
    const leave = data.leaves.find((item) => item.id === Number(leaveMatch[1]) && item.student_id === user.student_id);
    if (!leave || leave.status !== "PENDING") throw new Error("This sick leave request can no longer be cancelled.");
    leave.status = "CANCELLED";
    writeDemoData(data);
    return response({ message: "Sick leave request cancelled." });
  }
  if (leaveMatch && leaveMatch[2] === "review" && verb === "PUT") {
    requireRole(user, ["FACULTY"]);
    const leave = data.leaves.find((item) => item.id === Number(leaveMatch[1]) && item.status === "PENDING");
    if (!leave || !["APPROVED", "REJECTED"].includes(body.decision)) throw new Error("This sick leave request cannot be reviewed.");
    leave.status = body.decision;
    leave.remarks = String(body.remarks || "");
    writeDemoData(data);
    return response({ message: `Leave ${body.decision.toLowerCase()}.` });
  }
  if (route === "/leaves" && verb === "GET") {
    requireRole(user, ["FACULTY"]);
    const status = requestUrl.searchParams.get("status");
    return response({ leaves: data.leaves.filter((leave) => !status || leave.status === status) });
  }
  if (route === "/analytics/dashboard" && verb === "GET") {
    requireRole(user, ["ADMIN", "FACULTY"]);
    const todayRows = data.attendance.filter((record) => record.attendance_date === today);
    const present = todayRows.filter((record) => record.status === "PRESENT").length;
    const halfDay = todayRows.filter((record) => record.status === "HALF_DAY").length;
    const incomplete = todayRows.filter((record) => record.status === "INCOMPLETE").length;
    const absent = todayRows.filter((record) => record.status === "ABSENT").length;
    const onLeave = data.students.filter((student) => isOnApprovedLeave(data, student.student_id, today)).length;
    return response({
      total_students: data.students.length,
      total_faculty: user.role === "ADMIN" ? data.faculty.length : undefined,
      today: { present, half_day: halfDay, incomplete, absent, on_leave: onLeave, not_marked: Math.max(0, data.students.length - todayRows.length - onLeave) },
      pending_leave_requests: data.leaves.filter((leave) => leave.status === "PENDING").length,
      monthly: monthlyAttendance(data.attendance),
    });
  }
  if (route === "/class-attendance" && verb === "GET") {
    requireRole(user, ["ADMIN", "FACULTY"]);
    const date = requestUrl.searchParams.get("date") || today;
    return response({
      students: data.students.map((student) => {
        const record = attendanceFor(data, student.student_id, date);
        const onLeave = isOnApprovedLeave(data, student.student_id, date);
        return {
          ...student,
          check_in: record ? record.check_in : "-",
          check_out: record ? record.check_out || "-" : "-",
          status: onLeave ? "SL" : record ? record.status : "NOT_MARKED",
        };
      }),
    });
  }
  const classMatch = route.match(/^\/class-attendance\/student\/([^/]+)$/);
  if (classMatch && verb === "PUT") {
    requireRole(user, ["ADMIN", "FACULTY"]);
    const studentId = decodeURIComponent(classMatch[1]);
    const student = findStudent(data, studentId);
    if (!student || !["PRESENT", "HALF_DAY", "ABSENT", "INCOMPLETE"].includes(body.status)) throw new Error("Choose a valid attendance status.");
    const date = body.date || today;
    let record = attendanceFor(data, studentId, date);
    if (!record) {
      record = { student_id: studentId, attendance_date: date, check_in: "-", check_out: "-", status: body.status };
      data.attendance.push(record);
    } else {
      record.status = body.status;
      if (body.status === "ABSENT") record.check_in = record.check_out = "-";
    }
    writeDemoData(data);
    return response({ message: "Attendance updated." });
  }
  if (route === "/students" && verb === "GET") {
    requireRole(user, ["ADMIN", "FACULTY"]);
    return response({ students: data.students });
  }
  if (route === "/students" && verb === "POST") {
    requireRole(user, ["ADMIN"]);
    if (data.students.some((student) => student.student_id === body.student_id)) throw new Error("That student ID is already in use.");
    const email = String(body.email || "").trim().toLowerCase();
    if (data.students.some((student) => student.email.toLowerCase() === email)) throw new Error("That student email is already in use.");
    data.students.push({ ...body, student_id: body.student_id || `STU2024${String(data.nextStudentId++).padStart(3, "0")}` });
    writeDemoData(data);
    return response({ message: "Student added." });
  }
  const studentMatch = route.match(/^\/students\/([^/]+)$/);
  if (studentMatch && ["PUT", "DELETE"].includes(verb)) {
    requireRole(user, ["ADMIN"]);
    const studentId = decodeURIComponent(studentMatch[1]);
    const index = data.students.findIndex((student) => student.student_id === studentId);
    if (index < 0) throw new Error("Student not found.");
    if (verb === "PUT") {
      const email = String(body.email || data.students[index].email).trim().toLowerCase();
      if (data.students.some((student) => student.student_id !== studentId && student.email.toLowerCase() === email)) {
        throw new Error("That student email is already in use.");
      }
      data.students[index] = { ...data.students[index], ...body };
    }
    else data.students.splice(index, 1);
    writeDemoData(data);
    return response({ message: verb === "PUT" ? "Student updated." : "Student deleted." });
  }
  if (route === "/faculty" && verb === "GET") {
    requireRole(user, ["ADMIN"]);
    return response({ faculty: data.faculty.map(({ password, ...profile }) => profile) });
  }
  if (route === "/faculty" && verb === "POST") {
    requireRole(user, ["ADMIN"]);
    const username = String(body.username || "").trim();
    if (data.faculty.some((member) => member.username.toLowerCase() === username.toLowerCase())) throw new Error("That username is already in use.");
    data.faculty.push({ ...body, username, id: data.nextFacultyId++ });
    writeDemoData(data);
    return response({ message: "Faculty added." });
  }
  const facultyMatch = route.match(/^\/faculty\/(\d+)$/);
  if (facultyMatch && ["PUT", "DELETE"].includes(verb)) {
    requireRole(user, ["ADMIN"]);
    const index = data.faculty.findIndex((member) => member.id === Number(facultyMatch[1]));
    if (index < 0) throw new Error("Faculty member not found.");
    if (verb === "PUT") data.faculty[index] = { ...data.faculty[index], ...body };
    else data.faculty.splice(index, 1);
    writeDemoData(data);
    return response({ message: verb === "PUT" ? "Faculty updated." : "Faculty deleted." });
  }
  if (route === "/admins" && verb === "GET") {
    requireRole(user, ["ADMIN"]);
    return response({ admins: data.admins.map(({ password, ...profile }) => profile) });
  }
  if (route === "/admins" && verb === "POST") {
    requireRole(user, ["ADMIN"]);
    const name = String(body.name || "").trim();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (!name || !username || password.length < 8) {
      throw new Error("Enter a name, username, and a password with at least 8 characters.");
    }
    if (data.admins.some((admin) => admin.username.toLowerCase() === username.toLowerCase())) {
      throw new Error("That admin username is already in use.");
    }
    data.admins.push({
      id: data.nextAdminId++,
      name,
      username,
      password,
      department: "Administration",
    });
    writeDemoData(data);
    return response({ message: "Admin account added." });
  }
  if (route === "/holidays" && verb === "GET") {
    requireRole(user, ["ADMIN", "FACULTY"]);
    return response({ holidays: data.holidays });
  }
  if (route === "/holidays" && verb === "POST") {
    requireRole(user, ["ADMIN"]);
    if (data.holidays.some((holiday) => holiday.holiday_date === body.date)) throw new Error("A holiday already exists for that date.");
    data.holidays.push({ holiday_date: body.date, description: body.description });
    writeDemoData(data);
    return response({ message: "Holiday added." });
  }
  const holidayMatch = route.match(/^\/holidays\/(.+)$/);
  if (holidayMatch && verb === "DELETE") {
    requireRole(user, ["ADMIN"]);
    const date = decodeURIComponent(holidayMatch[1]);
    data.holidays = data.holidays.filter((holiday) => holiday.holiday_date !== date);
    writeDemoData(data);
    return response({ message: "Holiday deleted." });
  }

  throw new Error(`Unsupported demo action: ${verb} ${route}`);
}

function monthlyAttendance(records) {
  const months = [];
  const now = new Date();
  for (let index = 5; index >= 0; index -= 1) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - index, 1);
    const key = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, "0")}`;
    const monthRecords = records.filter((record) => record.attendance_date.startsWith(key));
    const stats = attendanceSummary(monthRecords);
    months.push({
      month: new Intl.DateTimeFormat("en", { month: "short" }).format(monthDate),
      present: stats.present, absent: stats.absent, half_day: stats.half_day,
      percentage: stats.attendance_percentage,
    });
  }
  return months;
}
