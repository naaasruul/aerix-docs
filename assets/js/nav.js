// Sidebar navigation data + injector shared by every documentation page.
// Each page includes this script and calls renderSidebar() after DOMContentLoaded.

const AERIX_NAV = [
  {
    group: "Getting Started",
    items: [
      { href: "index.html", label: "Overview" },
      { href: "getting-started/roles-and-access.html", label: "Roles & Access" },
      { href: "getting-started/registration-login.html", label: "Registration & Sign In" },
    ],
  },
  {
    group: "Phase 1 · Student",
    badge: "student",
    items: [
      { href: "student/dashboard.html", label: "Dashboard & Navigation" },
      { href: "student/courses.html", label: "My Courses & Course Player" },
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
      { href: "instructor/students.html", label: "Students & Cohorts" },
      { href: "instructor/assignments-quizzes.html", label: "Assignments & Quizzes" },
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
  let html = "";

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
