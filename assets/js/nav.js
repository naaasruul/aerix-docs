// Sidebar navigation data + injector shared by every documentation page.
// Each page includes this script and calls renderSidebar() after DOMContentLoaded.

const AERIX_NAV = [
  {
    group: "Getting Started",
    items: [
      { href: "index.html", label: "Overview" },
      { href: "getting-started/roles-and-access.html", label: "Roles & Access" },
      { href: "getting-started/registration-login.html", label: "Registration & Sign In" },
      { href: "help/faq.html", label: "FAQ & Troubleshooting", isNew: true },
    ],
  },
  {
    group: "Phase 1 · Student",
    badge: "student",
    items: [
      { href: "student/dashboard.html", label: "Dashboard & Navigation" },
      { href: "student/courses.html", label: "My Courses & Course Player" },
      { href: "student/joining.html", label: "Joining with a PIN or Join Link", isNew: true },
      { href: "student/exam-documents.html", label: "Final Exam & Documents", isNew: true },
      { href: "student/assignments.html", label: "Assignments" },
      { href: "student/quizzes.html", label: "Quiz Attempts" },
      { href: "student/certificates.html", label: "Certificates", isNew: true },
      { href: "student/events.html", label: "Events & Bookings" },
      { href: "student/communication.html", label: "Notifications, AI Assistant & Messages" , isNew: true},
      { href: "student/community.html", label: "Community Q&A" },
      { href: "student/payments-points.html", label: "Payments, Points & Catalog" , isNew: true},
      { href: "student/referral-wishlist.html", label: "Referrals & Wishlist" },
      { href: "student/settings.html", label: "Account Settings" },
      { href: "student/mobile-version.html", label: "Mobile Version" , isNew: true},
    ],
  },
  {
    group: "Phase 2 · Instructor",
    badge: "instructor",
    items: [
      { href: "instructor/dashboard.html", label: "Dashboard & Onboarding" },
      { href: "instructor/courses.html", label: "Course Builder" },
      { href: "instructor/materials-documents.html", label: "Course Materials & Documents", isNew: true },
      { href: "instructor/exam-access.html", label: "Final Exam, PIN & Access Rules", isNew: true },
      { href: "instructor/students.html", label: "Students" },
      { href: "instructor/cohorts.html", label: "Cohorts & Join Links", isNew: true },
      { href: "instructor/assignments-quizzes.html", label: "Assignments & Quizzes" },
      { href: "instructor/grading-tracker.html", label: "Grading, Tracker & Reminders", isNew: true },
      { href: "instructor/events.html", label: "Event Builder & Bookings" },
      { href: "instructor/analytics-reviews.html", label: "Analytics & Reviews" },
      { href: "instructor/earnings.html", label: "Earnings & Withdrawals" },
      { href: "instructor/points-rewards.html", label: "Points, Rewards & Referrals" },
      { href: "instructor/messages.html", label: "Messages & Notifications" },
      { href: "instructor/settings.html", label: "Settings" },
    ],
  },
  {
    group: "Phase 3 · Admin",
    badge: "admin",
    items: [
      { href: "admin/dashboard.html", label: "Dashboard" },
      { href: "admin/users.html", label: "Instructors, Students & Users" },
      { href: "admin/courses.html", label: "Courses & Bundles", isNew: true },
      { href: "admin/clone-ai-feedback.html", label: "Course Cloning, AI & Feedback", isNew: true },
      { href: "admin/enrollments-payments.html", label: "Enrollments & Payments" },
      { href: "admin/reviews-certificates.html", label: "Reviews & Certificates" },
      { href: "admin/events.html", label: "Event Management" },
      { href: "admin/gamification.html", label: "Gamification" },
      { href: "admin/frontend.html", label: "Frontend Manager & Blog" },
      { href: "admin/settings.html", label: "Platform Settings" },
      { href: "admin/system.html", label: "System Maintenance & Updater" },
    ],
  },
];

function renderSidebar() {
  const root = document.getElementById("sidebar-nav");
  if (!root) return;

  const current = window.location.pathname.replace(/\/+$/, "");
  let html = `<li class="mb-2"><a href="assets/AERIX-LMS-User-Manual.pdf" download class="pdf-download"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"/></svg>Download PDF manual</a></li>`;

  for (const section of AERIX_NAV) {
    const badgeClass = section.badge ? `phase-badge-${section.badge}` : "";
    html += `<li class="menu-title mt-3 first:mt-0 ${badgeClass}">${section.group}</li>`;
    for (const item of section.items) {
      const resolved = new URL(item.href, document.baseURI).pathname.replace(/\/+$/, "");
      const isActive = resolved === current;
      const newBadge = item.isNew ? `<span class="badge badge-info text-white">New</span>` : "";
      html += `<li><a href="${item.href}" class="${isActive ? "active" : ""}">${item.label}${newBadge}</a></li>`;
    }
  }

  root.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", renderSidebar);
