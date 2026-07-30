## 1. Dashboard

Route: `/admin/dashboard`

The admin panel uses a completely different visual shell from the AERIX student/instructor front-end: a traditional dark-red-sidebar back-office dashboard (Stisla-based), with a fixed left sidebar, a slim top navbar (hamburger sidebar toggle only — no site-facing chrome), and a card-and-table content area. Every page in this document lives inside that same shell. The Dashboard is the landing page after admin login and summarizes platform-wide revenue, enrollment, and engagement health at a glance.

### Admin Sidebar Navigation
The full left-hand navigation menu, listed in on-screen order; it is present on every admin page and is the map for the rest of this document. Route names in parentheses show which document section covers each entry.
- **Dashboard:** Platform overview (this page).
- **Courses:** Dropdown — All Courses, Pending Courses, Published Courses, Draft Courses, Archived Courses, Course Bundles, Languages (§3).
- **Categories:** Dropdown — Blog Categories, Course Categories (§3, §8).
- **Instructors:** Dropdown — All Instructors, Pending Instructors (§2).
- **Students:** Direct link to the student roster (§2).
- **Enrollments:** Dropdown — All Enrollments, Pending Enrollments, Completed Enrollments (§4).
- **Learning Activity:** Dropdown — Quiz Attempts, Assignment Submissions (§10).
- **Reports & Analytics:** Platform financial/engagement report (§10).
- **Certificates:** Issued certificate register (§5).
- **Events:** Event oversight list (§6).
- **Frontend Manager:** Dropdown — Menus, Homepage, About Page, Contact Page, FAQ Content, Marquee Items, SEO Metadata, Custom Pages, App Banners, Footer & Contact (§8).
- **Payments:** Dropdown — All Payments, Pending Payments, Offline Pending (with a live unread-style count badge) (§4).
- **Payout Requests:** Instructor withdrawal queue (§4).
- **Gamification:** Dropdown — Point Packages, Catalog Items, Redemptions, Earning Rules (§7).
- **Access Control:** Read-only cohort/access-rule oversight (§3).
- **Reviews:** Dropdown — All Reviews, Pending Reviews (with a live pending-count badge) (§5).
- **Account Deletion Requests:** Deletion approval queue (§2).
- **Blogs & News:** Dropdown — All Posts, Create Post (§8).
- **Blog Comments:** Comment moderation queue (§8).
- **Newsletter:** Subscriber list and composer (§8).
- **Push Notifications:** Outbound notification composer/history (§10).
- **Settings & Config:** Settings hub linking to every settings sub-page (§9).
- **System Maintenance:** Dropdown — System Status, Cache Management, Error Logs (§10).
- **Profile Card & Edit Profile:** Shown at the bottom of the sidebar with the signed-in admin's photo, name, email, and role badge; links to the admin's own Profile page (§8).
- **Logout:** Signs the admin out.

Two additional pages exist with working routes and controllers but no sidebar entry: the generic **User Management** screen (`/admin/users`, described in §2) and the **System Updater** (`/admin/updater`, described in §10), both reachable only by direct URL.

### Key Metrics Summary Bar
Four stat cards at the top of the dashboard giving a headline snapshot of platform health.
- **Total Revenue:** Lifetime sum of completed payments, with a percentage change indicator versus the previous month (hidden if there is no prior-month data).
- **Total Students:** Count of all student accounts, with a percentage change indicator versus the previous month.
- **Total Enrollments:** Lifetime enrollment count, with the number of enrollments created this month.
- **Offline Payments:** Count of offline payments still awaiting verification, labeled "Pending verification."

### Revenue & Enrollment Charts
Two Chart.js visualizations comparing revenue and enrollment trends over selectable time windows.
- **Revenue Trend Chart:** Line chart of completed-payment revenue; period buttons switch between "30 Days," "Yearly," and "12 Months" views.
- **Enrollment Overview Chart:** Bar chart of enrollment counts; a dropdown switches between "30 Days," "Yearly," and "12 Months" (defaults to 12 Months).

### Secondary Stats Row
A row of four minimal stat tiles beneath the charts.
- **Completion Rate:** Percentage of all enrollments that reached "completed" status.
- **Active Courses:** Count of published courses out of the total course count (e.g. "12 / 20").
- **Average Rating:** Mean rating across all approved reviews, out of 5.0.
- **Refund Rate:** Always shown as 0%, since refund tracking is not yet wired into this metric.

### Top Performing Courses
A ranked list of the platform's five highest-revenue courses.
- **Course Thumbnail & Title:** Featured image and name of the course.
- **Students:** Total enrollment count for the course.
- **Comp. Rate:** Percentage of enrolled students who completed the course.
- **Revenue:** Total completed-payment revenue attributed to the course.
- **Rating:** Average review rating for the course.
- **Empty State:** "No course data available yet" message when there is no revenue data.

### Recent Transactions
A table of the ten most recent payment records platform-wide.
- **Date:** When the transaction was recorded.
- **Type:** Badge reading "Sale" (all rows on this table are sales).
- **Description:** The course title the payment relates to.
- **Student:** Name of the paying student.
- **Amount:** Payment amount, shown in green with a plus sign.
- **Status:** Color-coded payment status badge.
- **View All Transactions:** Link to the full Payments list.

### Student Engagement
A sidebar panel breaking down the student base by activity level, each with a progress bar.
- **Active Students:** Count of students with an approved or completed enrollment.
- **Completing Lessons:** Count of students who have completed at least one course.
- **At Risk:** Count of students whose enrollment is still pending.

### Recent Activity
A sidebar feed of the eight most recent platform-wide events.
- **Activity Item:** Icon, message (e.g. "X enrolled in..." or "X rated... N stars"), and relative timestamp, combining recent enrollments and recent approved reviews.
- **Empty State:** "No recent activity" message.

### Recent Event Bookings
A sidebar feed of the five most recent event bookings platform-wide.
- **Booking Item:** Attendee name, seat count, and event title, with a relative timestamp and a color-coded status badge (Confirmed/Pending/Cancelled).
- **View All Events:** Button linking to the Events list, shown only when at least one booking exists.
- **Empty State:** "No recent bookings" message.

## 2. Instructors, Students & Users

Routes: `/admin/instructors` (list) · `/admin/instructors/pending` · `/admin/instructors/{id}` (show) · `/admin/instructors/{id}/edit` (edit/update) · `/admin/instructors/{id}/approve` / `/reject` (POST) · `/admin/students` (list) · `/admin/students/{id}` (show) · `/admin/students/{id}/edit` (edit/update) · `/admin/users` (generic user index/show/destroy — not linked in the sidebar) · `/admin/impersonate/instructor/{id}` and `/admin/impersonate/student/{id}` (POST) · `/admin/account-deletions` (index) · `/admin/account-deletions/{id}/approve` / `/reject` (PUT).

This page group covers everyone who holds an account on the platform: managing the instructor approval pipeline, browsing and editing students, a generic (currently orphaned) user index, "login as" impersonation, and the account-deletion approval queue.

### All Instructors
A searchable, filterable table of every instructor account.
- **Search Field:** Text input matching against instructor name, email, or specialization.
- **Status Filter:** Dropdown — All Status, Approved, Pending, Rejected.
- **Total / Pending Badges:** Header badges showing the total instructor count and, if any exist, a clickable "Pending: N" badge that jumps to the filtered pending view.
- **Instructor Column:** Avatar, name, and email.
- **Specialization Column:** The instructor's subject-matter focus, or "N/A."
- **Status Column:** Badge reading Approved, Rejected, or Pending.
- **Courses Column:** Count of courses owned by the instructor.
- **Enrollments Column:** Combined enrollment count across all of the instructor's courses.
- **Created Column:** Account creation date.
- **Approve / Reject Buttons:** Shown only for undecided applications; each opens a confirmation dialog with an optional free-text reason before submitting.
- **Login as Instructor Button:** Shown only for approved instructors; impersonates the instructor immediately (see Impersonation below).
- **Edit / View Buttons:** Open the Edit Instructor form or the Instructor Details page.
- **Pagination:** 20 instructors per page.

### Pending Instructors
The same table layout as All Instructors, pre-filtered to applications awaiting a decision (not yet approved, no rejection reason on file).
- **Search Field:** Filters by name, email, or specialization.
- **Total Badge:** Count of pending applications.
- **Experience Column:** Years of experience declared on the application, in place of the Status column.
- **Approve / Reject / View Buttons:** Same confirmation-dialog behavior as the All Instructors list.

### Instructor Details
The full profile view for a single instructor, opened from either instructor list.
- **Header:** Photo, name, Approved/Rejected/Pending badge, specialization badge.
- **Contact Summary:** Email, phone, years of experience.
- **Performance Summary:** Total Courses, Total Enrollments, Total Revenue (lifetime completed payments across the instructor's courses), Published Courses, Pending Courses.
- **Approval / Rejection Reason Alert:** Shows the admin's recorded note from the last approve/reject action, when present.
- **Approve / Reject / Login as Instructor / Edit Details Buttons:** Same actions as the list view.
- **Profile Tab:** Bio, Highest Degree, Field of Study, Years of Experience, Previous Experience, Certifications, contact details, social links (LinkedIn/Twitter/Facebook/YouTube), a Download Resume link, Member Since, and Last Updated.
- **Courses Tab:** Table of every course the instructor owns — thumbnail, title, category, status badge, price, enrollment count, created date, and a View link into Course Details.

### Edit Instructor
The admin-side edit form for an instructor's account.
- **Full Name, Email Address:** Required identity fields.
- **Phone Number, Specialization:** Optional contact/profile fields.
- **Years of Experience:** Numeric field.
- **New Password / Confirm Password:** Optional — leave blank to keep the current password.
- **Short Bio:** Textarea shown on the instructor's public profile.
- **LinkedIn / Twitter / Facebook / YouTube:** Optional social profile URLs.
- **Approval Status:** Dropdown — Approved, or Pending/Rejected.
- **Approval Notes:** Free-text note recorded when the status is set to Approved.
- **Rejection Reason:** Free-text note recorded when the status is not Approved.
- **Save Changes / Cancel:** Submits the form or returns to Instructor Details without saving.

### All Students
A searchable table of every student account.
- **Search Field:** Matches against student name or email.
- **Total Badge:** Total student count.
- **Student Column:** Avatar, name, email.
- **Enrollments Column:** Total enrollment count for the student.
- **Completed Column:** Count of the student's completed courses.
- **Total Spent Column:** Sum of the student's completed payments.
- **Joined Date Column:** Account creation date.
- **Login as Student / Edit / View Buttons:** Impersonate, open Edit Student, or open Student Details.
- **Pagination:** 20 students per page.

### Student Details
The full profile view for a single student.
- **Header:** Photo, name, email, phone.
- **Login as Student / Edit Details Buttons.**
- **Stat Cards:** Total Courses, Completed, Completion Rate, Average Score (always 0%, as quiz/assignment score aggregation into this metric is not yet wired in).
- **Profile Tab:** Contact information and account dates (Member Since, Last Updated).
- **Enrollments Tab:** Table of every enrollment — course, instructor, status badge, progress bar with lesson counts, amount paid and payment method, enrolled date.
- **Reviews Tab:** List of every review the student has written, with star rating, comment, and date.

### Edit Student
The admin-side edit form for a student's account.
- **Full Name, Email Address:** Required identity fields.
- **Phone Number:** General phone field.
- **Phone (E.164 / International):** Secondary, internationally-formatted phone field used by SMS/OTP features.
- **New Password / Confirm Password:** Optional — leave blank to keep the current password.
- **Save Changes / Cancel.**

### User Management (Unlinked)
A generic list-all-users screen backed by a working controller (`/admin/users`) but not present anywhere in the sidebar navigation, and its Blade views are not currently included in the codebase — visiting it will error until the views are added back. Intended behavior based on the controller: list every user regardless of role with their assigned roles, view a single user's detail, and permanently delete a user (blocked for the admin's own account).

### Impersonation ("Login as")
A one-click mechanism, available from the Instructors and Students lists/detail pages, that lets an admin view the platform exactly as a specific user sees it.
- **Login as Instructor / Login as Student Button:** Logs the admin into the target account (approved instructors only) and redirects to that role's dashboard, while remembering the original admin session for return.

### Account Deletion Requests
The queue of self-service account-deletion requests submitted by students and instructors from their own Settings pages, awaiting admin review.
- **Pending / Approved / Rejected Stat Cards:** Counts by request status.
- **Status Tabs:** All Requests, Pending Approval (each with a live count).
- **Status Filter:** All, Pending, Approved, Rejected.
- **Role Filter:** All, Students (with count), Instructors (with count), Admins (with count).
- **User Column:** Requesting user's name and email.
- **Role Column:** Badge showing the account role.
- **Requested At Column:** Date and time the request was submitted.
- **Status Column:** Color-coded badge.
- **Processed By Column:** Name of the admin who approved/rejected the request and when, or a dash if still pending.
- **Notes Column:** Any note left when the request was processed.
- **Approve Button:** Confirms deletion; on confirmation, permanently deletes the user and all related data.
- **Reject Button:** Opens a prompt requiring a rejection reason (up to 500 characters) before saving.

## 3. Courses & Bundles

Routes: `/admin/courses` (list) · `/admin/courses/pending` · `/admin/courses/{id}` (show) · `/admin/courses/{id}/approve` / `/reject` / `/update-status` (POST) · `/admin/courses/{id}` (DELETE, archive) · `/admin/course-categories` (resource) · `/admin/course-languages` (resource) · `/admin/bundles` (resource) · `/admin/bundles/{bundle}/approve` / `/reject` (POST) · `/admin/access-control` (read-only oversight).

This page group covers the full course catalog: reviewing and approving/rejecting instructor-submitted courses, managing the taxonomy (categories and languages) used to organize them, administering course bundles, and a read-only view into every instructor's access-control cohorts and rules.

### All Courses
A searchable, multi-filter table of every course on the platform.
- **Search Field:** Matches title, description, or category.
- **Status Filter:** All Status, Published, Pending, Draft, Archived (defaults to hiding archived courses when no filter is set).
- **Visibility Filter:** All Visibility, Public, Private, Draft.
- **Pricing Filter:** All Pricing, Free, Paid.
- **Total / Pending Badges:** Header badges, with a clickable "Pending: N" shortcut to the Pending Courses view.
- **Course Column:** Thumbnail, title, category.
- **Instructor Column:** Name and email, or "N/A" if the course has no owner.
- **Price Column:** "Free," or the sale price with the regular price struck through when discounted.
- **Enrollments Column:** Total enrollment count.
- **Status Column:** Inline dropdown (Draft/Pending/Published/Archived) that auto-submits and recolors itself on change — lets the admin change a course's status directly from the list.
- **Created Column:** Course creation date.
- **Approve / Reject Buttons:** Shown only for pending courses; each opens a confirmation dialog with an optional reason.
- **View Button:** Opens Course Details.
- **Archive Button:** Soft-deletes (archives) the course after a confirmation prompt; hidden once already archived.
- **Pagination:** 20 courses per page.

### Pending Courses
A focused review queue for courses awaiting approval, with a reminder that the admin should review the full curriculum — including quiz questions and lesson content — since approving a course also awards the instructor's course-approval points.
- **Course Column:** Thumbnail, title, category.
- **Instructor Column:** Name and email.
- **Submitted Column:** Submission date.
- **Approve / Reject Buttons / View Action.**

### Course Details
The full review page for a single course, opened from any course list.
- **Header:** Featured image, title, inline status dropdown (auto-submitting), category badge, difficulty badge.
- **Summary Fields:** Instructor, pricing, language, enrollment count, lesson/quiz/assignment counts, total video duration in hours, average rating with review count.
- **Archived Notice, Approval Reason, Rejection Reason:** Contextual alerts shown when applicable.
- **Approve / Reject / Archive Buttons.**
- **Description Tab:** Full rich-text description, learning objectives, requirements, tags, visibility, "Public Course" flag, max students, created/updated timestamps, and scheduled publish date if set.
- **Curriculum Tab:** Full accordion of every topic, with each lesson (embedded video preview, description), quiz (every question, every option, correct answer highlighted), and assignment (instructions, attached files) fully expandable for review — the admin can inspect the entire course content without leaving the page.
- **Instructor Tab:** Instructor photo, specialization, bio, email, phone, experience.
- **Reviews Tab:** Average rating summary and the full list of reviews with replies.

### Course Categories
CRUD management of the categories used to classify courses.
- **Total / Active / Inactive Stat Cards.**
- **Search Field & Status Filter:** Filter the table by name/slug or active state.
- **Name, Slug, Icon, Status, Order, Updated Columns.**
- **New Category Button; Edit / Delete Row Actions** (deleting clears the category from any assigned courses rather than blocking).
- **Create/Edit Form Fields:** Name, Slug (auto-generated from name if left blank), Icon, Description, Active toggle, Display Order.

### Course Languages
CRUD management of the languages available for course selection, structurally identical to Course Categories.
- **Total / Active / Inactive Stat Cards.**
- **Search Field & Status Filter.**
- **Name, Code, Native Name, Status, Order, Updated Columns.**
- **New Language Button; Edit / Delete Row Actions.**
- **Create/Edit Form Fields:** Name, Code (letters/hyphens only, unique), Native Name, Active toggle, Display Order.

### Course Bundles
Management of multi-course bundles, mirroring the instructor-side bundle builder but with admin approval authority. Reachable via the Courses sidebar dropdown.
- **Bundle Title Column:** Thumbnail and title.
- **Vendor Column:** The instructor who owns the bundle, or "N/A" for admin-created bundles.
- **Price, Courses Included Columns.**
- **Status Column:** Active/Inactive badge.
- **Approval Column:** Approved/Rejected/Pending badge.
- **Approve / Reject Buttons:** Shown for pending bundles.
- **Edit / Delete Row Actions.**
- **Create Bundle Button and Form:** Title, Description, Price, Status (Active/Inactive), Select Courses to Include (multi-select of published courses, minimum 2), Featured Image; bundles created by an admin are auto-approved.

### Access Control (Oversight)
A platform-wide, read-only view into every instructor's student cohorts and course access rules; admins manage these on an instructor's behalf via impersonation rather than editing them directly here.
- **Cohorts Table:** Name, Owner (the instructor who created it), Member count, Created date, paginated separately from the rules table.
- **Course Access Rules Table:** Course/Bundle the rule applies to, Audience (Cohort name / individual user / "All enrolled"), access Window (start → end date), Created By, and an Active/Inactive status badge.

## 4. Enrollments & Payments

Routes: `/admin/enrollments` (list) · `/admin/enrollments/pending` · `/admin/enrollments/completed` · `/admin/enrollments/{id}` (show) · `/admin/enrollments/{id}/update-status` (PUT) · `/admin/enrollments/{id}/approve` / `/reject` / `/cancel` / `/complete` (POST) · `/admin/payments` (list) · `/admin/payments/pending` · `/admin/payments/offline-pending` · `/admin/payments/{id}` (show) · `/admin/payments/{id}/update-status` (PUT) · `/admin/payments/{id}/approve` / `/reject` (POST) · `/admin/settings/gateways` (index/update) · `/admin/withdrawals` (list) · `/admin/withdrawals/{id}` (show) · `/admin/withdrawals/{id}/status` (PUT).

This page group covers the platform's money and access flow end to end: reviewing and adjusting course enrollments, verifying payments (including manual offline receipt review), configuring the payment gateways students pay through, and processing instructor payout (withdrawal) requests.

### All / Pending / Completed Enrollments
Three views over the same enrollment table (all records, pending only, completed only), sharing identical stat cards, filters, and columns.
- **Total Enrollments, Pending, Completed, Total Revenue Stat Cards.**
- **Filters:** Search (by enrollment ID, student name/email, or course title), Status, Course, Payment Status (Paid/Unpaid/Pending), plus underlying support for filtering by student or instructor.
- **Table Columns:** Student, Course & Instructor, Status badge, enrolled/created date, lesson progress.
- **Row Actions:** Approve, Reject, Cancel, Complete — each posts an immediate status change; a status-update endpoint also exists for setting any of the four states directly.

### Enrollment Details
The full detail view for a single enrollment.
- **Header:** Enrollment ID, Student name/email, Course/Instructor, Status badge, Enrolled Date, Progress percentage, lesson completion count.
- **Stat Cards:** Status, Progress.
- **Other Enrollments Panel:** The same student's five most recent other enrollments, for quick cross-reference.
- Underlying data also includes the student's quiz attempts and assignment submissions tied to this enrollment, surfaced via the Learning Activity oversight pages (§10).

### All / Pending Payments
Two views (all payments, pending only) sharing stat cards and filters.
- **Total Payments, Pending, Completed, Failed, Refunded Stat Cards**, plus Total/Pending/Today/This-Month/This-Year Revenue figures powering the header.
- **Filters:** Search (ID, transaction ID, student, course), Status, Payment Method (Razorpay/Stripe/Paystack/Flutterwave/PayPal/SSLCommerz/Mollie/bKash/ToyyibPay/Offline), Course, Student, Instructor, Date Range.
- **Table Columns:** Payment ID, Student, Course, Method, Amount, Status badge, Date.
- **Offline Pending Badge:** A live count of unresolved offline payments, also shown in the sidebar.

### Offline Pending Payments
A dedicated review queue for manually-submitted (bank transfer / offline) payments awaiting verification.
- **Pending Reviews / Pending Amount Stat Cards.**
- **Search Field:** Matches payment ID, transaction ID, student, or course.
- **Table:** Same core columns as the main Payments list, scoped to offline + pending records, each linking through to Payment Details for receipt review.

### Payment Details
The full detail and action page for a single payment.
- **Header Summary:** Amount, Method, Status, Payment Date, Student, Course/Instructor.
- **Stat Cards:** Status, Amount, Method, Date.
- **Commission Stat Cards:** Platform Commission, Instructor Earning, Commission Status (Processed/Pending).
- **Approve Payment / Reject Payment Buttons:** Shown only while the payment is pending; approving activates the linked enrollment and triggers revenue-share processing, rejecting cancels the enrollment (with an optional reason).
- **Update Status Dropdown:** Directly sets the payment to Pending, Completed, Failed, or Refunded (auto-submits).
- **Overview Tab:** Full payment record table plus the uploaded receipt image (for offline payments) and any admin/system notes.
- **Transaction Details Tab:** Gateway-specific identifiers — the fields shown vary by payment method (e.g. Razorpay Order/Payment ID, Stripe Payment Intent ID, PayPal Order/Payer/Payment ID, SSLCommerz transaction/session/validation IDs, bKash Payment/Transaction ID, or the uploaded receipt for offline payments).
- **Enrollment Details Tab:** Linked enrollment status and date, course and student info, with shortcut buttons to View Course, View Student Profile, and View Enrollment Details.

### Payment Gateways
Central configuration screen for every supported payment method, one card per gateway.
- **Gateway Card:** Name, type (online/offline), Enabled/Disabled badge.
- **Enable Toggle:** Switch turning the gateway on or off platform-wide.
- **Credentials Fields (online gateways):** Gateway-specific key/secret fields (e.g. Razorpay Key/Secret, Stripe Key/Secret, Paystack/Flutterwave Public & Secret Keys, PayPal Client ID/Secret/Mode, SSLCommerz Store ID/Password/Mode, Mollie API Key, bKash App Key/Secret/Username/Password/Mode, ToyyibPay Secret Key/Category Code/Mode).
- **Offline Instructions Field (offline gateway):** Textarea of instructions shown to students/instructors when paying offline.
- **Save Changes Button:** Per-gateway save.

### Payout Requests (Withdrawals)
The queue for instructor payout requests drawn against their earned balance.
- **Pending / Processing / Completed / Rejected Stat Cards:** Each showing both a count and a total amount.
- **Status Filter, Method Filter, Search Field** (matches reference, method details, or instructor name/email).
- **Table Columns:** Instructor, Amount, Method (Bank Transfer/PayPal/Stripe), Status badge, Requested date, Reference code.
- **Withdrawal Details Page:** Instructor identity, amount and method details, status, requested/processed timestamps, Instructor Notes, Admin Notes.
- **Update Status Form:** Status dropdown (Processing, Completed, Rejected) plus an Admin Notes textarea for an audit trail; rejecting a pending/processing request automatically refunds the amount back to the instructor's balance.

## 5. Reviews & Certificates

Routes: `/admin/reviews` (list) · `/admin/reviews/pending` · `/admin/reviews/{id}` (show) · `/admin/reviews/{id}/approve` / `/reject` (POST) · `/admin/reviews/{id}` (DELETE) · `/admin/reviews/{reviewId}/replies/{replyId}` (DELETE) · `/admin/certificates` (list) · `/admin/certificates/{enrollment}/download`.

This page group covers moderating student reviews left on courses — including instructor/student reply threads — and the register of every certificate the platform has automatically issued for completed courses.

### All / Pending Reviews
Two views (all reviews, pending only) sharing the same stat cards, filters, and table.
- **Total Reviews, Approved, Pending, Average Rating Stat Cards.**
- **Rating Distribution Panel:** Count of approved reviews at each star level (1–5).
- **Filters:** Search (comment text, student, course), Status, Rating, Course, Student, Instructor.
- **Review Row:** Student, Course, star Rating, Date, comment excerpt, Approved/Pending badge, reply count.
- **Row Actions:** View opens Review Details.

### Review Details
The full moderation view for a single review.
- **Header:** Rating, Status badge, Date, Student name/email, Course/Instructor, reply count.
- **Approve Review Button:** Shown while pending; approving also emails the course's instructor (if they have review notifications enabled).
- **Set to Pending / Delete Review Buttons:** Shown once approved; deleting requires confirmation.
- **Review Comment Panel.**
- **Student Information Panel:** Photo, name, email, phone, link to Student Details.
- **Course Information Panel:** Thumbnail, title, instructor, price, link to Course Details.
- **Replies Section:** Every reply on the review with author name/photo, an Instructor or Student badge, date, and a Delete button per reply.

### Certificates
A register of every certificate automatically issued when a student completes a course; there is no manual creation flow — certificates are read-only records generated by the completion event.
- **Total Issued, Last 7 Days, This Month Stat Cards.**
- **Search Field:** Matches student name/email, course title, or enrollment ID.
- **Date From / Date To Filters.**
- **Table Columns:** Student, Course, Instructor, Completed At, Certificate #.
- **Download Button:** Regenerates and downloads the certificate PDF for that completion, identical in format to the student-facing certificate (AERIX branding, student name, course title, completion date, instructor signature, partner-logo footer, and a verification QR code).

## 6. Event Management

Routes: `/admin/events` (list) · `/admin/events/{event}` (show) · `/admin/events/{event}/toggle-publish` (PATCH).

This page is the admin's monitoring and publish-control view over events created by instructors through their own event builder (documented in the instructor phase) — admins do not edit event content here, only review it and toggle whether it's publicly visible.

### Events List
Every event on the platform, one row per event.
- **Total Events, Published, Upcoming Stat Cards.**
- **Search Field:** Matches event title.
- **Status Filter:** All Status, Published, Draft.
- **Timeline Filter:** All Dates, Upcoming, Past.
- **Table Columns:** Title (with slug), Schedule (start/end date and time), Location, Seats (confirmed/total, or "Unlimited"), Price ("Free" if unset), Status badge.
- **View Button:** Opens the Event Details page.
- **Publish / Unpublish Button:** Toggles the event's visibility on the public site directly from the row.
- **External Link Icon:** Opens the event's live public page in a new tab.

### Event Details
A read-only summary of a single event's full content, plus publish and booking controls.
- **Event Overview:** Title, Published/Draft badge, summary, schedule, location, full description, Highlights list, Speaker cards (name, title, bio), and the list of assigned Instructors.
- **Event Summary Panel:** Price, Total Seats, Contact Email, Contact Phone.
- **Publish / Unpublish Button.**
- **Bookings Panel:** Total Bookings, Confirmed, Pending, and Seats Available counts, plus a list of the most recent bookings (attendee, seat count, status badge, booked date) — a lighter-weight view than the instructor's own full booking manager with CSV export and bulk email, which is not duplicated here.

## 7. Gamification

Routes: `/admin/point-packages` (resource, no show) · `/admin/catalog-items` (resource, no show) · `/admin/point-earning-rules` (index/update) · `/admin/catalog-redemptions` (index) · `/admin/catalog-redemptions/{id}/fulfill` / `/reject` (POST).

This page group is the admin's control panel for the platform's points economy: the packages students can buy points with, the rewards they can redeem points for, how many points each action earns, and the fulfillment queue for redeemed rewards.

### Point Packages
CRUD management of the fiat-purchasable point bundles sold to students via ToyyibPay.
- **Table Columns:** Name, Points, Bonus, Price (with currency code), Active/Inactive Status.
- **New Package Button; Edit / Delete Row Actions** (deletion requires confirmation).
- **Create/Edit Form Fields:** Name, Points Amount, Bonus Points, Sort Order, Price, Currency (3-letter code), Active toggle.

### Catalog Items
CRUD management of the rewards students can redeem with earned points.
- **Table Columns:** Title, Type, Points Cost, Stock ("Unlimited" if left blank), Active/Inactive Status.
- **New Item Button; Edit / Delete Row Actions.**
- **Create/Edit Form Fields:** Title, Description, Image upload (with a preview of the current image on edit), Points Cost, Type (Discount Coupon, Course Access, Digital Perk, Physical Item), Stock (blank = unlimited), Active toggle.

### Point Earning Rules
A single-page editor for every point-earning action defined on the platform (e.g. daily check-in, lesson completion, quiz pass, course completion, referral bonuses).
- **Action Key:** The rule's internal identifier, shown read-only.
- **Label Field:** Editable display name for the action.
- **Points Field:** How many points the action awards.
- **Daily Limit Field:** Optional cap on how many times a student can earn from the action per day (blank = unlimited).
- **Active Toggle:** Enables or disables the rule.
- **Save Button:** Per-rule inline save.

### Catalog Redemptions (Fulfillment Queue)
The queue of catalog-item redemptions students have requested, awaiting staff fulfillment.
- **Status Filter:** All statuses, Pending, Fulfilled, Rejected, Cancelled.
- **Table Columns:** Student, Email, Phone, Item (or "Deleted item"), Points Spent, Status badge, Requested date.
- **Fulfill Button:** Marks the redemption fulfilled, with an optional fulfillment-notes field.
- **Reject & Refund Button:** Rejects the redemption after confirmation and automatically refunds the spent points back to the student's balance, with an optional note.

## 8. Frontend Manager & Blog

Routes: `/admin/banners` (resource) · `/admin/frontend/menus` (resource) · `/admin/frontend/menus/{menu}/items` (store/update/destroy) · `/admin/frontend/menus/{menu}/items/order` (POST, reorder) · `/admin/frontend/settings` (edit/update — Footer & Contact) · `/admin/frontend/faq` (edit/update) · `/admin/frontend/seo` (edit/update) · `/admin/frontend/marquee` (edit/update) · `/admin/frontend/home` (edit/update) · `/admin/frontend/about` (edit/update) · `/admin/frontend/contact` (edit/update) · `/admin/custom-pages` (index/edit/update) · `/admin/blog-posts` (resource) · `/admin/blog-categories` (resource) · `/admin/blog-comments` (index/toggle/destroy) · `/admin/settings/newsletter` (index/send) · `/admin/profile` (edit/update).

This page group covers everything that shapes the public-facing marketing site's content and the platform's blog: banners, navigation menus, every editable marketing page (Homepage, About, Contact, FAQ, Marquee, SEO metadata, footer/contact details), legal/custom pages, the blog itself with categories and comment moderation, the newsletter tool, and the admin's own profile settings.

### App Banners
Manages promotional banner images (e.g. shown on the mobile app or homepage carousel).
- **Table Columns:** Image thumbnail, Title, Subtitle, Order, Active/Inactive Status.
- **Create/Edit Form Fields:** Banner Image (required on create), Title, Subtitle, Link (URL), Button Text (defaults to "Learn More"), Display Order, Active toggle.
- **Delete Row Action.**

### Menus
Manages the platform's navigable menu structures (e.g. main navigation, mobile navigation, footer links, quick links).
- **Menus Table:** Name, item count, per-menu Edit link.
- **Create/Edit Menu Fields:** Name, Slug (auto-generated if blank), Location (a unique key such as "main-navigation," with suggested values offered), Description, Active toggle.
- **Add/Edit Menu Item Form (on the Edit Menu page):** Title, URL (or, alternatively, a Laravel Route Name plus optional Route Parameters as JSON — URL takes precedence if both are set), Target (Same tab/New tab/Parent frame/Top frame), Parent Item (for building submenus), Active toggle.
- **Menu Items Tree:** Displays existing items nested under their parents, drag-reorderable; dragging updates each item's Order value via an auto-saving reorder request.
- **Delete Menu Item Action.**

### Homepage
A section-by-section editor for the public homepage's content blocks.
- **Hero Section:** Preheading, Heading, Description, CTA Button Label & URL, Hero Image upload.
- **Testimonial Section:** Title, Subtitle, CTA Label & URL.
- **Blog Preview Section:** Title, Subtitle, Description.
- **About Section:** Subheading, Heading, Description, CTA Label & URL, Author Name & Title, Image upload.
- **Discount/Promo Section:** Heading, Description, Primary and Secondary CTA Label & URL pairs.
- **Features Section:** Title, Subtitle, Description, Highlight Count, Highlight Label, Image upload, and a repeatable list of Feature Items (Icon, Title, Description).
- **Newsletter CTA Section:** Heading, Description, input Placeholder text, Button Label.

### About Page
A section editor for the public About page.
- **Hero Section:** Subheading, Heading, Description, CTA Label & URL, Author Name & Title.
- **Features Section:** Title, Subtitle, Description, and a repeatable list of Feature Items (Icon, Text).
- **Highlights Section:** Two independent repeatable lists (Left, Right), each item with an Icon, Count, and Label — typically used for stat counters.
- **CTA Section:** Heading, Description, Primary and Secondary CTA Label & URL pairs.

### Contact Page
A section editor for the public Contact page.
- **Hero Section:** Eyebrow text, Heading, Description.
- **Contact Methods:** A repeatable list (up to 8) of contact entries, each with an Icon, Label, Type, Value, and optional Link.
- **Form Section:** Heading, Description, Submit Button Label, Success Message, Subject Prefix (used when composing the notification email from a form submission).
- **Map Section:** Embed URL (for an embedded map iframe) and a Caption.

### FAQ Content
Manages the question/answer pairs shown on the public FAQ page.
- **FAQ Items:** A repeatable list (up to 12) of Question and Answer text fields.

### Marquee Items
Manages the scrolling logo/text marquee strip shown on the public site.
- **Marquee Items:** A repeatable list (up to 20), each with a Text label and an optional Image upload.

### SEO Metadata
Per-page meta title/description overrides for search engines.
- **Core Pages:** Predefined list — Home, Courses Listing, FAQ, Events, Instructors, About, Blog Index, Contact, Testimonials.
- **Custom Pages:** Every page created under Custom Pages is also listed.
- **Meta Title / Meta Description Fields:** Per-page text inputs; only pages with at least one field filled in are saved.

### Footer & Contact
The site-wide footer content editor.
- **Branding:** About Text, Tagline, Copyright text.
- **Contact:** Email, Phone, Address, Hours.
- **Social Links:** A repeatable list (up to 8) of Label, URL, and Icon, used to render the footer's social icon row.

### Custom Pages
Manages static legal/informational pages such as Privacy Policy, Terms & Conditions, or GDPR Compliance.
- **Table Columns:** Title, Description, Slug.
- **Edit Form Fields:** Title, Short Description, Content (rich-text editor). Custom pages cannot be created or deleted from this screen — only edited — since they are pre-seeded.

### Blog Posts
Full CRUD management of blog articles.
- **Total, Published, Scheduled, Drafts Stat Cards.**
- **Search Field, Status Filter (Published/Scheduled/Draft), Category Filter.**
- **Table:** Post list with status indicators (referenced from the index; full column set matches the stat categorization above).
- **Create/Edit Form Fields:** Title, Slug (auto-generated if blank), Blog Category (or a free-text Category Label if no category is selected), Author Name, Excerpt, Content (rich-text), Featured Image upload, Tags (comma-separated), Published toggle, Published At date/time (defaults to now if publishing without a date), Reading Time (minutes).
- **Blog Post Detail:** Shows approved/total comment counts and the 5 most recent comments alongside the post content.

### Blog Categories
CRUD management of blog post categories, structurally identical to Course Categories.
- **Total / Active / Inactive Stat Cards.**
- **Search Field & Status Filter.**
- **Table Columns:** Name, Slug, Color, Status, Order.
- **Create/Edit Form Fields:** Name, Slug, Description, Color, Active toggle, Display Order.

### Blog Comments
Moderation queue for reader comments left on blog posts.
- **Total, Approved, Pending Stat Cards.**
- **Search Field:** Matches author name, author email, or comment body.
- **Status Filter, Post Filter** (narrow to comments on one specific post).
- **Toggle Approve/Pending Button:** Flips a comment's approval state.
- **Delete Button.**

### Newsletter
Subscriber list and a simple email-blast composer.
- **Send Newsletter Form:** Subject and Message fields; a "Select recipients" checkbox list lets the admin target specific subscribers, defaulting to every subscriber if none are individually selected.
- **Subscribers Table:** Per-row selection checkbox, Email, Subscribed date, Source (how the address was collected).
- **Select All / Toggle All Controls.**
- **Send Newsletter Button.**

### Admin Profile
The admin's own account settings, reached via the sidebar profile card.
- **Profile Photo:** Upload with live preview.
- **Full Name, Email Address:** Required identity fields (email must be unique).
- **Phone Number:** Optional.
- **New Password / Confirm Password:** Optional password change (minimum 8 characters).
- **Save Changes Button.**

## 9. Platform Settings

Route: `/admin/settings` (hub) · sub-pages at `/admin/settings/{platform|ai|email-notifications|smtp|account-deletion|course|branding|chat|contact|authentication|recaptcha|revenue|withdrawals|support}` (GET view / PUT update, same slug).

The Settings hub is a card grid linking to every configuration sub-page below; each sub-page is an independent form saved with its own "Save Changes" button.

### Settings Hub
The landing grid for all settings categories.
- **Settings Card:** Icon, title, description, and a link into the sub-page, for each category listed below — Platform Configuration, AI Configuration ("New" badge), Payment Gateways, Email & Notifications, Course Settings, Account Deletion Requests, Branding & Assets, Contact Details, Authentication & OTP, SMTP Credentials, Recaptcha Configuration, Revenue Distribution, Withdrawal Settings, Chat Configuration ("New" badge).

### Platform Configuration
General site identity and locale defaults.
- **Site Name:** Required text field.
- **Tagline:** Optional short text.
- **Timezone:** Required text field (defaults to the app's configured timezone).
- **Default Language:** Required text field (defaults to the app's configured locale).
- **Default Currency:** Required dropdown of ~50 supported currency codes.

### AI Configuration
Configures the AI provider used for features like the student AI assistant and instructor course-description generator.
- **Gemini API Key:** Optional, stored encrypted.
- **Gemini Model:** Required dropdown — Gemini Pro, Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini 2.0 Flash, Gemini 2.5 Flash (default).

### Payment Gateways
See §4 "Payment Gateways" — reached from both the Payments sidebar area and this Settings hub.

### Email & Notifications
Toggles controlling system-wide email behavior.
- **Send Welcome Email:** Toggle for the new-account welcome email.
- **Notify Admin on New Registration:** Toggle for an admin alert email on every signup.
- **Course Update Digest:** Toggle for periodic course-activity digest emails.
- **Marketing Opt-in Default:** Toggle for whether new accounts default to opted-in for marketing email.

### Course Settings
Platform-wide rules governing course publishing behavior.
- **Auto-Publish Courses:** Toggle — when enabled, new/updated courses skip the pending-approval queue.
- **Require Review for Updates:** Toggle requiring re-approval when a published course is edited.
- **Default Visibility:** Text field for the default visibility assigned to new courses.
- **Max Topic Depth:** Numeric limit (1–10) on curriculum nesting depth.

### Account Deletion Requests (Policy)
Configures how self-service account-deletion requests (§2) are handled.
- **Require Admin Approval:** Toggle — when off, deletion requests presumably auto-process (approval queue still exists either way).
- **Auto-Archive Instructor Courses:** Toggle controlling whether an approved instructor's courses are archived automatically on deletion.
- **Notify Admin Email:** Required email address that receives deletion-request alerts.

### Branding & Assets
Uploads and colors that define the platform's visual identity.
- **Primary Logo, Dark Logo, Favicon:** Image uploads, each with a preview of the currently-stored asset.
- **Primary Color, Secondary Color:** Required color values (hex) driving the brand palette used across both the admin and public UI.

### Contact Details
The platform's primary contact record (distinct from the public Contact Page content editor in §8).
- **Support Email:** Required.
- **Support Phone:** Optional.
- **Address Line 1 / 2, City, Country:** Optional address fields.

### Authentication & OTP
Login security controls.
- **Email Verification Required:** Toggle requiring verified email before login.
- **Login OTP Enabled:** Toggle requiring a one-time code at login.
- **OTP Expiry (Minutes):** Required numeric value (1–120).
- **reCAPTCHA on Login:** Toggle requiring reCAPTCHA on the login form.

### SMTP Credentials
Outgoing mail server configuration.
- **Host, Port:** Required server address and port.
- **Encryption:** Optional (e.g. tls/ssl).
- **Username, Password:** Optional credentials — leaving Password blank preserves the previously saved one.
- **From Address, From Name:** Required sender identity used on all outgoing platform email.

### Recaptcha Configuration
Google reCAPTCHA anti-bot settings, used across public forms (registration, instructor application, etc.).
- **Enabled:** Toggle.
- **Site Key, Secret Key:** Credentials from the Google reCAPTCHA console.
- **Score Threshold:** Numeric value (0–1) for v3's risk-score cutoff.
- **Version:** Required choice — v2 Checkbox or v3 Invisible.

### Revenue Distribution
Controls the platform's commission split on every course sale.
- **Mode:** Percentage or Fixed.
- **Value:** Numeric commission amount (percentage mode is capped at 100).

### Withdrawal Settings
Rules governing instructor payout requests (§4).
- **Minimum Amount:** Required numeric floor below which an instructor cannot request a withdrawal; the configured platform currency is applied automatically.

### Chat Configuration
Tuning parameters for the student–instructor direct-messaging system.
- **Enabled:** Toggle for the chat feature platform-wide.
- **Poll Timeout (seconds):** How long a long-poll request waits for new messages (5–60).
- **Poll Interval (seconds):** How often the client re-polls (1–10).
- **Max File Size (KB):** Upper bound for chat attachment uploads (512–51200).
- **Messages Per Page:** Pagination size for message history (10–200).
- **Allowed File Types:** Comma-separated list of permitted attachment extensions.

### Support Settings
Configures where users are pointed for help.
- **Help Center URL:** Optional external link.
- **Knowledge Base Enabled, Ticket Portal Enabled:** Toggles for whether these support channels are advertised/active.

## 10. System Maintenance & Updater

Routes: `/admin/settings/system/status` · `/admin/settings/system/cache` (view) · `/admin/settings/system/cache/clear` (POST) · `/admin/settings/system/logs` · `/admin/updater` (index — not linked in the sidebar) · `/admin/updater/run` (POST) · `/admin/reports` · `/admin/notifications` (redirects to create) / `/admin/notifications` (POST, store) / `/admin/notifications/{id}/resend` (POST) · `/admin/learning/quiz-attempts` (index/show) · `/admin/learning/assignment-submissions` (index/show).

This page group covers the platform's operational tooling: server/environment health, cache and log management, a self-updater, financial/engagement reporting, the outbound broadcast-notification tool, and read-only oversight into every quiz attempt and assignment submission across the entire platform.

### System Status
A live snapshot of the application environment, reachable from the System Maintenance sidebar dropdown.
- **Overview Grid:** Application name, Environment, Debug Mode, Laravel Version, PHP Version, Server string, Cache Driver, Queue Connection, Database Connection, and time since the last cache clear.
- **Health Checks List:** Cache, Database, Storage Writable, Log Writable — each shown as Healthy or Needs Attention.
- **Performance Insights List:** Memory Usage, Peak Memory, Disk Free, Disk Total.
- **Cache Management / Error Logs Buttons:** Shortcuts to the other two System Maintenance pages.

### Cache Management
Tools for clearing the application's compiled caches after a deploy or config change.
- **Clear Cache Button:** Runs `cache:clear`, `config:clear`, `view:clear`, `route:clear`, and `queue:restart` in sequence, and records the clear timestamp.
- **Cache Metrics List:** Cache Driver, whether Config/Routes/Events are currently cached, Views-cached status, and the Last Cache Clear timestamp.

### Error Logs
A read-only viewer for the application's Laravel log file.
- **Log Path Badge:** Shows the server file path being read.
- **Log Output:** The most recent 200 lines of `laravel.log`, rendered in a scrollable monospace panel.
- **Empty State:** Notice shown when the log file is empty or missing.

### System Updater
A self-update tool for applying pending database migrations and version bumps; not linked in the sidebar but reachable directly at `/admin/updater`.
- **Current Version / Available Version Cards:** Compares the version recorded in the database against the version baked into the current codebase.
- **Update System Now Button:** Shown only when a newer codebase version is detected; runs pending migrations, seeds the new version record, and re-links storage, with a spinner while running.
- **Execution Log Panel:** Shows command output after a successful run.
- **Update Failed Alert:** Shown with the error message if the update process throws an exception.
- **Up to Date State:** A disabled button and confirmation message when no update is pending.

### Reports & Analytics
A platform-wide financial and growth report, separate from (and more detailed than) the Dashboard's summary stats.
- **Total Revenue, Instructor Revenue, Platform Revenue Stat Cards:** Lifetime completed-payment totals split by who they were paid to.
- **This Month's Revenue Card:** Current-month revenue with a percentage-change indicator versus last month, plus the month's instructor/platform share breakdown.
- **Revenue & Enrollment Trend:** A 6-month chart and matching table of monthly Revenue, Enrollments, and Completions.
- **Enrollment & Student Stats:** Total Enrollments, Completed Enrollments, Completion Rate, New Enrollments This Month, Total Students, New Students This Month, Total Instructors, Approved Instructors (exact card layout continues beyond the reviewed excerpt but draws from these same figures).
- **Top Courses Report:** Top 5 courses ranked by revenue, with total sales and completions.
- **Top Instructors Report:** Top 5 instructors ranked by total earnings, with sales count.

### Push Notifications
A broadcast tool for sending in-app/push notifications to platform users, with a send history log.
- **Title, Message Fields:** Required notification content.
- **Target Audience:** All Users, Students Only, or Instructors Only.
- **Type:** Text Only, Course, External URL, Image, or Author/Instructor — selecting a type reveals its matching field below.
- **Select Course / Select Instructor Dropdowns:** Shown when Type is Course or Author, used to build the notification's target link.
- **External URL Field:** Shown when Type is External URL.
- **Upload Image Field:** Shown when Type is Image; the uploaded image also becomes the notification's target link.
- **Send Notification Button:** Delivers the notification to every user matching the target audience (admins are always excluded) and logs the send.
- **Sent Notifications History Table:** ID, Title/Message excerpt, Target Audience badge, Type, Recipient count, Sent By (admin name), Sent At.
- **Resend Action:** Re-sends a past notification to the current matching audience and logs it as a new history entry.

### Learning Activity — Quiz Attempts
Read-only, platform-wide oversight of every quiz attempt taken by any student in any course (distinct from the instructor's own per-course quiz-attempt view).
- **Total Attempts, Pass Rate, Average Score, Unique Students Stat Cards.**
- **Passed Attempts, Failed Attempts, Attempts Today Stat Cards.**
- **Filters:** Search (attempt ID, student, quiz, course), Result (Passed/Failed/In Progress), Course, Quiz, Student, Instructor, Date Range.
- **Table Columns:** ID, Student, Quiz, Course, Score, Result badge, Time Taken.
- **Attempt Details Page:** Student identity card (with enrollment status badge), and full question-by-question review of the attempt's answers, scoped read-only for admin monitoring rather than grading.

### Learning Activity — Assignment Submissions
Read-only, platform-wide oversight of every assignment submission across all courses (distinct from the instructor's own grading queue).
- **Total Submissions, Pending Review, Graded, Returned Stat Cards.**
- **Average Grade / Today's Submissions Stat Cards.**
- **Filters:** Search (submission ID, student, assignment, course), Status, Course, Assignment, Student, Instructor, Date Range.
- **Table Columns:** Student, Assignment, Course, Status badge, Grade, Submitted date, file count.
- **Submission Details Page:** Student identity card, submission text, attached files, current status and grade/feedback set by the instructor — admin can view but not grade from this screen.
