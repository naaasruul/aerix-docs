## 1. Dashboard & Onboarding

Routes: `/become-instructor` (public application form, guest only) · `/instructor/pending` (approval waiting screen) · `/instructor/dashboard` (instructor dashboard, shown once approved).

This page group covers how someone becomes an AERIX instructor and the two screens that bracket the rest of the instructor portal: the public application form and the approval-waiting screen, followed by the dashboard that greets every approved instructor after login.

### Become an Instructor (Public Application Form)
A public, no-login-required form that visitors fill out to apply for an instructor account; submitting it creates an unapproved instructor account pending admin review.
- **First Name / Last Name:** Required text fields for the applicant's legal name.
- **Email Address:** Required, unique email used for login and communication.
- **Phone Number:** Required contact phone field.
- **Password / Confirm Password:** Required password fields (minimum 8 characters) with show/hide toggle icons.
- **Bio:** Required textarea describing the applicant, limited to 500 characters with a live "0 / 500" counter.
- **Years of Experience:** Required dropdown (0-1, 2-5, 6-10, 10+ years).
- **Specialization:** Required text field for the applicant's subject-matter focus.
- **Previous Experience:** Required textarea describing prior teaching or professional experience.
- **Highest Degree:** Required dropdown (High School, Bachelor's, Master's, PhD, Other).
- **Field of Study:** Required text field.
- **Certifications:** Optional textarea for listing relevant certifications.
- **Profile Photo:** Required image upload (JPEG/PNG/JPG, max 5MB).
- **Resume / CV:** Required document upload (PDF, DOC, or DOCX, max 10MB).
- **reCAPTCHA Widget:** Bot-verification challenge shown before submission when reCAPTCHA is enabled site-wide.
- **Terms Checkbox:** Required agreement to the Terms of Service and Privacy Policy.
- **Submit Application Button:** Submits the form; disables itself and shows a spinner while processing.
- **Why Become an Instructor Box:** Informational panel listing benefits (reach students, set your own schedule, earn money, build your brand).
- **Already Have an Account Link:** Points existing users to the login page instead.

### Application Under Review (Pending Approval)
Shown in place of the dashboard to any instructor whose account has not yet been approved, or whose application was rejected.
- **Status Heading:** Reads "Application Rejected" or "Application Under Review" depending on the account's current state.
- **Status Message:** A success-styled box showing the admin's approval note when approved-but-pending activation, or a warning-styled box showing the admin's rejection reason when rejected.
- **Logout Button:** Signs the instructor out of the account.

### Instructor Dashboard
The landing page after login for approved instructors, summarizing performance and surfacing quick actions.
- **Welcome Heading:** Personalized greeting using the instructor's first name.
- **Total Courses:** Stat card showing the count of courses the instructor owns.
- **Unique Students:** Stat card showing the distinct count of students across all approved/completed enrollments.
- **Average Rating:** Stat card showing the average review rating across the instructor's courses, or a dash if none.
- **Total Earnings:** Stat card showing lifetime completed-payment earnings in the site's configured currency.
- **Recent Activity Feed:** Combined, most-recent-first list of new enrollments and new reviews, each with an icon, title, description, and relative timestamp; shows an empty state when there is no activity yet.
- **My Popular Courses:** Up to three of the instructor's most recently updated courses, each showing star rating, title (links to the course builder), lesson count, student count, price or "Free", and a "Manage Course" button; shows an empty state when no courses exist.
- **Quick Create Panel:** Shortcut buttons for "Create New Course," "Create New Event," and "Manage Events."
- **Announcements Panel:** Static informational cards — a "Need Help?" support message and a "Promote Your Events" tip.

## 2. Course Builder

Routes: `/instructor/courses` (course list) · `/instructor/courses/create` (GET) and `/instructor/courses` (POST, store) · `/instructor/courses/{id}/edit` (GET) and `/instructor/courses/{id}` (PUT, update) · `/instructor/courses/generate-description` (POST, AI description) · `/instructor/bundles` (resource routes: index/create/store/edit/update/destroy) · `/instructor/courses/{course}/access-rules` (index/store), `/instructor/courses/{course}/access-rules/{rule}/toggle` (PATCH), `/instructor/courses/{course}/access-rules/{rule}` (DELETE).

This is where instructors create and manage their catalog: a course list, a three-step course builder covering basics, curriculum, and additional settings, an AI-assisted description generator, an (currently unlinked but functional) course-bundle manager, and per-course access rules that control who can reach a course and when.

### My Courses List
Shows every course the instructor owns as a card grid, with quick actions into editing, viewing, and access control.
- **Create New Course Button:** Opens the course builder to start a new course.
- **Course Card Image:** Featured image of the course, or a default placeholder if none is set.
- **Category Badge:** Overlay tag showing the course's category.
- **Status Badge:** Overlay tag reading "Draft," "Pending Approval," or "Published" depending on the course's review state.
- **Star Rating:** Average rating computed from approved reviews, or a dash if there are none.
- **Course Title:** Links to the course's public detail page.
- **Lesson Count:** Total number of lessons across all topics, shown as "N+ Lessons."
- **Student Count:** Number of approved/completed enrollments.
- **Price:** Formatted price, or "Free" for free courses.
- **Edit Course Button:** Opens the course in the course builder.
- **View Course Button:** Opens the course's public detail page in a new context.
- **Access Rules Button:** Opens the course-scoped Access Rules screen.
- **Empty State:** Message shown when the instructor has not created any courses yet.

### Course Builder — Progress & Navigation
The persistent header and step controls shown across all three course-builder steps.
- **Builder Title:** Reads "Course Builder" when creating, or "Edit Course" when editing an existing course.
- **Progress Steps:** Three-step indicator — Basics, Curriculum, Additional — highlighting the active step.
- **Previous Button:** Moves back one step; hidden on step 1.
- **Next Button:** Advances to the next step; on step 3 it relabels to "Save as Draft" and submits the form with a draft status instead.
- **Publish Button:** Appears only on step 3; submits the form with a published/pending-review status.

### Course Builder — Step 1: Basics
Captures the course's core identity, media, and pricing.
- **Title:** Required text field for the course name.
- **Description:** Rich-text editor (Quill) with a formatting toolbar (paragraph/heading styles, bold, italic, underline, link, alignment, bullet/numbered lists).
- **Generate with AI Button:** Calls the AI description generator to auto-write a structured HTML description based on the entered title.
- **Maximum Student:** Number field capping enrollment (ignored when the course is marked Public).
- **Difficulty Level:** Dropdown — Beginner, Intermediate, or Advanced.
- **Public Course Checkbox:** When checked, removes the enrollment cap.
- **Visibility:** Dropdown — Public, Private, or Draft.
- **Schedule Checkbox:** Enables a future publish/availability date.
- **Schedule Date & Time:** Date-time picker, shown only when Schedule is enabled.
- **Featured Image:** Image upload with click-to-upload preview.
- **Intro Video:** Video file upload with preview.
- **Pricing Model:** Radio choice — Free or Paid.
- **Regular Price / Sale Price:** Numeric price fields, shown only when Pricing Model is Paid.

### Course Builder — Step 2: Curriculum
A dynamic, JavaScript-driven builder for the course's topic/lesson/quiz/assignment structure.
- **Add Topic Button:** Appends a new, draggable topic card to the curriculum.
- **Topic Card:** Draggable container with a Title field, Copy/Delete/Collapse actions, and a Description textarea.
- **Add Lesson / Add Quiz / Add Assignment Buttons:** Per-topic buttons that append a new content item of that type.
- **Lesson Fields:** Description, Video Source (URL or Upload radio), Video URL field or a video-file upload dropzone, Duration in minutes, and a "Preview" checkbox marking the lesson viewable without enrollment.
- **Quiz Fields:** Description, Passing Score (%), Time Limit in minutes, and an "Add Question" button.
- **Quiz Question Fields:** Question Text, Question Type (Multiple Choice or True/False), and per-option text fields with a radio button marking the correct answer.
- **Assignment Fields:** Description, Instructions, and an Assignment Files dropzone supporting multiple file uploads with individual removal.
- **Content Item Header:** Inline-editable title, plus Expand/Collapse and Delete actions, shared by lessons, quizzes, and assignments.

### Course Builder — Step 3: Additional Settings
Captures discovery metadata used for search and filtering.
- **Course Tags:** Comma-separated text field for search tags.
- **Course Category:** Dropdown of active course categories.
- **Course Language:** Dropdown of active course languages, showing native names where set.
- **Course Requirements:** Textarea listing prerequisites.
- **Learning Objectives:** Textarea listing what students will learn, one per line.

### Course Bundles
A course-bundling feature reachable at `/instructor/bundles`; it is fully functional but is not currently linked from the sidebar navigation (the menu entry is present in the code but commented out).
- **Bundles Table:** Lists each bundle with its thumbnail, title, price, number of courses included, active/inactive Status badge, and admin Approval badge (Pending/Approved/Rejected).
- **Create Bundle Button:** Opens the bundle creation form.
- **Bundle Title:** Required text field.
- **Description:** Required rich-text field.
- **Price:** Required numeric price in the site's configured currency.
- **Status:** Dropdown — Active or Inactive.
- **Select Courses to Include:** Multi-select of the instructor's published courses (minimum 2 required).
- **Featured Image:** Optional bundle thumbnail upload.
- **Edit / Delete Actions:** Per-bundle row actions; deleting requires confirmation.
- **Approval Notice:** Reminder that creating or editing a bundle triggers a new admin approval cycle.

### Course Access Rules
Course-scoped controls (opened via the "Access Rules" button on a course card) for restricting or scheduling who can access a course beyond plain enrollment.
- **Audience:** Dropdown choosing who the rule applies to — All Enrolled Students, Specific Cohort, or Individual Student.
- **Cohort:** Dropdown of the instructor's cohorts, shown only when Audience is "Specific Cohort."
- **Student Email:** Email field identifying a single student, shown only when Audience is "Individual Student."
- **Opens On / Closes On:** Optional date-time fields bounding the access window.
- **Drip (days after enrollment):** Optional number of days after enrollment before access opens.
- **Priority:** Numeric value used to resolve conflicts between overlapping rules.
- **Add Rule Button:** Creates the rule.
- **Rules Table:** Lists each rule's Audience, access Window, Drip setting, Priority, and Active/Inactive Status.
- **Enable / Disable Button:** Toggles a rule's active state.
- **Delete Button:** Removes a rule after confirmation.
- **Empty State:** Explains that with no rules, any enrolled student has access as usual.

## 3. Students & Cohorts

Routes: `/instructor/students` (roster) · `/instructor/students/{id}` (student detail) · `/instructor/cohorts` (list/create) · `/instructor/cohorts/{cohort}` (manage members).

This page group covers the instructor's view of their student base — a searchable roster with per-student progress detail — plus Cohorts, a separate top-level navigation item for grouping students so they can be targeted by course access rules.

### Students Roster
A table of every student enrolled (approved or completed) in any of the instructor's courses.
- **Total Students:** Stat card showing the distinct student count.
- **Active Students:** Stat card (currently mirrors Total Students).
- **Total Enrollments:** Stat card showing the combined enrollment count across all courses.
- **Avg Course Progress:** Stat card showing the average progress percentage across enrollments.
- **Course Filter:** Dropdown to narrow the roster to a specific course.
- **Sort Filter:** Dropdown offering Newest First, Oldest First, Name A-Z, or Highest Progress ordering.
- **Search Field:** Text input for filtering students by name.
- **Student Column:** Avatar, name, and a privacy-masked email address (e.g. "stu***@***.com").
- **Courses Enrolled Column:** Count of courses the student is enrolled in with this instructor.
- **Enrollment Date Column:** Date the student's first enrollment was created.
- **Progress Column:** Percentage of the student's enrolled courses that are completed.
- **Last Active Column:** Date of the student's most recent enrollment update.
- **Message Action:** Icon button linking to the instructor's Messages inbox.
- **View Profile Action:** Icon button opening the student's detail page.
- **Empty State:** Message shown when no students are enrolled yet.
- **Pagination:** Page controls (20 students per page).

### Student Detail
A single student's profile and per-course progress, scoped to courses taught by the current instructor.
- **Back to Students Link:** Returns to the roster.
- **Profile Header:** Avatar, Active status badge, full Name, masked Email, and masked Phone number.
- **Total Courses:** Stat card showing how many of the instructor's courses the student is enrolled in.
- **Completed:** Stat card showing completed-course count.
- **Completion Rate:** Stat card showing completed/total as a percentage.
- **Average Score:** Stat card (currently always shows 0%, as quiz/assignment score aggregation is not yet wired in).
- **Enrolled Courses List:** One card per course, showing the course image, a status overlay (Completed / In Progress / Not Started), a progress bar and percentage, lessons completed out of total, an achieved score when completed, and the date the student started the course.
- **Empty State:** Message shown when the student has no enrollments with this instructor.

### Cohorts
A separate top-level navigation item for grouping the instructor's own students so they can later be targeted by a course's Access Rules.
- **Create a New Cohort Form:** Cohort Name (required) and Description (optional) fields with a Create button.
- **Cohorts Table:** Lists each cohort's Name, Description, Member count, Created date, a Manage button, and a Delete button (with a confirmation warning that dependent access rules will stop matching).
- **Empty State:** Message shown when no cohorts have been created yet.

### Cohort Members
The member-management screen for a single cohort.
- **Add a Student by Email Form:** Email field and an Add Member button; shows an error if no user matches the email.
- **Members Table:** Lists each member's Name, Email, the date they Joined the cohort, and a Remove button.
- **Empty State:** Message shown when the cohort has no members yet.

## 4. Assignments & Quizzes

Routes: `/instructor/assignments` (list) · `/instructor/assignments/{assignment}` (submissions for one assignment) · `/instructor/assignments/submissions/{submission}` (GET review, PUT grade) · `/instructor/quizzes` (list) · `/instructor/quizzes/{quiz}` (attempts for one quiz).

This is the instructor's grading and review workflow, covering assignment submissions across all courses and read-only monitoring of quiz attempt performance.

### Assignments List
Every assignment across the instructor's courses, with submission-status counts at a glance.
- **Assignments:** Stat card showing the total number of assignments.
- **Total Submissions:** Stat card showing the combined submission count.
- **Pending Review:** Stat card showing submissions awaiting grading.
- **Graded:** Stat card showing submissions that have been graded.
- **Course Filter:** Dropdown to narrow the list to one course.
- **Apply / Reset:** Filter submission and clear controls.
- **Assignment Card:** Title, parent course name, a truncated description, and stat counts for Total, Pending, Graded, and Returned submissions.
- **View Submissions Button:** Opens the submissions list for that assignment.
- **Empty State:** Message shown when the instructor has no assignments yet.
- **Pagination:** Page controls (12 per page).

### Assignment Submissions
The submission queue for a single assignment.
- **Overview Card:** Shows the parent Course, Topic, Total Submissions count, and Pending/Graded/Returned stat chips, plus the assignment's Instructions or Description.
- **Status Filter:** Dropdown — Pending, Graded, or Returned.
- **Search Field:** Filters submissions by student name or email.
- **Apply Filters / Reset:** Filter submission and clear controls.
- **Submissions Table:** Lists each submission's Student, Submitted timestamp, Status badge, Grade (% or "Not graded"), and a Review action button.
- **Empty State:** Message shown when no submissions have been received yet.
- **Pagination:** Page controls (10 per page).

### Review Submission (Grading)
The grading workspace for a single student submission.
- **Submission Header:** Student avatar and name, Submitted timestamp, current Status badge, and current Grade.
- **Submission Content:** The student's written Submission Text (or a note that none was provided).
- **Uploaded Files:** List of the student's submitted files, each with file type, size, and a download link.
- **Status:** Dropdown to set the submission's review state — Pending, Graded, or Returned.
- **Grade (%):** Number field (0-100) for the awarded grade.
- **Feedback:** Textarea for instructor notes returned to the student.
- **Save Updates Button:** Persists the status, grade, and feedback.

### Quizzes List
Every quiz across the instructor's courses, with attempt and pass-rate summaries.
- **Quizzes:** Stat card showing the total quiz count.
- **Total Attempts:** Stat card showing the combined attempt count.
- **Passed Attempts:** Stat card showing attempts that met the passing score.
- **Average Score:** Stat card showing the average score across all attempts, or a dash.
- **Course Filter:** Dropdown to narrow the list to one course.
- **Search Field:** Filters quizzes by title.
- **Apply / Reset:** Filter submission and clear controls.
- **Quiz Card:** Title, parent course, a truncated description, and stat counts for Attempts, Passed, Passing Score, and Pass Rate.
- **View Attempts Button:** Opens the attempt history for that quiz.
- **Empty State:** Message shown when the instructor has no quizzes yet.
- **Pagination:** Page controls (12 per page).

### Quiz Attempts
The read-only attempt history for a single quiz.
- **Overview Card:** Shows the parent Course, Passing Score, total Attempts, plus Passed/Failed/Average Score/Best Score stat chips and the Average Completion Time.
- **Result Filter:** Dropdown — All Attempts, Passed, or Failed.
- **Search Field:** Filters attempts by student name or email.
- **Apply Filters / Reset:** Filter submission and clear controls.
- **Attempts Table:** Lists each attempt's Student (name and email), Score, Result badge, Time Taken (h:m:s), Started timestamp, and Completed timestamp.
- **Empty State:** Message shown when the quiz has no attempts yet.
- **Pagination:** Page controls (15 per page).

## 5. Event Builder & Bookings

Routes: `/instructor/events` (list — note: not currently linked in the sidebar navigation, which has this item commented out, but still reachable via the Dashboard's "Create New Event"/"Manage Events" quick actions and its routes) · `/instructor/events/create` (GET) and `/instructor/events` (POST, step 1) · `/instructor/events/{event}/basic` · `/instructor/events/{event}/schedule` · `/instructor/events/{event}/highlights` · `/instructor/events/{event}/speakers` · `/instructor/events/{event}/review` (GET) and `/instructor/events/{event}/publish` (PUT) · `/instructor/events/{event}/bookings` (list), `/instructor/events/{event}/bookings/export` (CSV), `/instructor/events/{event}/bookings/{booking}` (PATCH, status) · `/instructor/events/{event}/bookings/email` (POST).

This is the instructor's in-person/live event tooling: a five-step event builder (Basics, Schedule, Highlights, Speakers, Review) plus a booking manager with CSV export and bulk attendee email.

### Events List
Every event the instructor hosts or co-hosts, one card per event.
- **Create Event Button:** Starts the event builder.
- **Event Card Image:** Featured thumbnail, with a start-date badge and a Published/Draft status badge overlaid.
- **Event Title:** Links to the event's public page.
- **Summary:** Short description excerpt.
- **Start Time:** Formatted start time, or "Start TBD."
- **Seats:** Total seat capacity, or "Unlimited."
- **Booking Chips:** Total bookings, Confirmed bookings, Remaining seats, and current publish Status.
- **Builder Button:** Opens the event builder at the Basics step.
- **Bookings Button:** Opens the event's booking list.
- **Empty State:** Message shown when the instructor has no events yet.
- **Pagination:** Page controls for the events list.

### Event Builder — Step Indicator
A five-step progress bar shown at the top of every builder screen.
- **Step Chips:** Basics, Schedule, Highlights, Speakers, and Review, each numbered and clickable once unlocked.
- **Completed Indicator:** Checkmark shown on steps that have all required fields filled in.
- **Locked State:** Later steps are unclickable until all of their prerequisite steps are complete.

### Event Builder — Basics
The first step, capturing the event's identity and hosting details.
- **Event Title:** Required text field.
- **Short Summary:** Optional one-line summary, limited to 255 characters with a live counter.
- **Detailed Description:** Textarea for the full event description.
- **Event Thumbnail:** Required image upload (JPEG/PNG/WebP, up to 5MB) with a live preview.
- **Event Location (description):** Textarea describing what attendees should expect at the venue.
- **Venue / Location:** Short text field for the venue name or address.
- **Contact Phone / Contact Email:** Attendee-facing contact details, pre-filled from the instructor's profile.
- **Co-instructors:** Multi-select of other approved instructors to add as co-hosts; the current instructor is always included automatically.
- **Save & Continue Button:** Saves the step and advances to Schedule.

### Event Builder — Schedule & Pricing
The second step, setting when the event happens and what it costs.
- **Start Date:** Required date field.
- **End Date:** Optional date field for multi-day events.
- **Start Time / End Time:** Optional time fields.
- **Total Seats:** Optional capacity limit; unlimited if left blank.
- **Ticket Price:** Numeric price in the site's configured currency; 0 for a free event.
- **Contact Phone / Contact Email:** Editable again at this step.
- **Back / Save & Continue Buttons:** Navigate to the previous step or advance to Highlights.

### Event Builder — Highlights
The third step, listing the event's key selling points; at least one highlight is required to continue.
- **Highlight Cards:** A dynamic list (three shown by default) each with a Title and Description field.
- **Add Highlight Button:** Appends another highlight card.
- **Remove Button:** Deletes a highlight card (hidden when only one remains).
- **Back / Save & Continue Buttons:** Navigate to the previous step or advance to Speakers.

### Event Builder — Speakers
The fourth step, introducing the event's speakers or hosts; at least one fully completed speaker (with a photo) is required to continue.
- **Speaker Cards:** A dynamic list (three shown by default) each with Name, Role/Title, Email, Phone, a required Speaker Photo upload (JPEG/PNG/WebP up to 5MB), and a Short Bio textarea.
- **Back / Save & Continue Buttons:** Navigate to the previous step or advance to Review.

### Event Builder — Review & Publish
The final step, summarizing the event before it goes live.
- **Event Overview:** Read-only summary of the title, summary, and full description.
- **Schedule Summary:** Read-only dates, time, location, seat count, and price.
- **Highlights Summary:** Read-only list of the saved highlights.
- **Speakers Summary:** Read-only cards for each saved speaker.
- **Instructors List:** All assigned instructors, with a "You" badge on the current user.
- **Publish Status:** Radio choice — "Save as draft" or "Publish event."
- **Publish / Update Status Button:** Saves the publish state and returns to the Events list.
- **Back Link:** Returns to the Speakers step.

### Event Bookings
The attendee list and management tools for a single event.
- **Export CSV Button:** Downloads the current filtered booking list as a CSV file (Attendee, Email, Phone, Seats, Status, Booked At, Reference).
- **Send Email Button:** Opens the Message Attendees modal (shown only when the event has at least one booking).
- **Status Filter:** Dropdown — All statuses, Pending, Confirmed, or Cancelled.
- **Search Field:** Filters bookings by attendee name, email, phone, or reference code.
- **Bookings Table:** Lists each booking's Attendee name/email, Contact (email/phone), Seats reserved, an inline Change Status dropdown (auto-submits on change), Booked At timestamp, and Reference code.
- **Empty State:** Message shown when the event has no bookings yet.
- **Pagination:** Page controls (20 per page).

### Message Attendees (Email Modal)
A bulk-email tool for reaching event attendees by booking status.
- **Audience:** Dropdown choosing recipients — All Attendees, or a specific booking status — each labeled with a live recipient count.
- **Recipient Totals:** Panel breaking down attendee counts by All, Confirmed, Pending, and Cancelled.
- **Email Subject:** Required text field, pre-filled with a default subject.
- **Message Body:** Required textarea, pre-filled with a default message.
- **Live Preview:** Card that mirrors the Subject and Body as they're typed.
- **Send Email Button:** Sends the email to every matching attendee; shows a sending-progress indicator.

## 6. Analytics & Reviews

Route: `/instructor/analytics` · `/instructor/reviews` (GET, list) · `/instructor/reviews/{reviewId}/reply` (POST) · `/instructor/reviews/{reviewId}/reply/{replyId}` (PUT, update reply).

This page group covers the instructor's performance dashboard — revenue, enrollment, and engagement metrics with charts — and the review-reply workflow for responding to student feedback.

### Performance Overview
Headline stat cards summarizing revenue, students, enrollments, and ratings.
- **Total Revenue:** Lifetime completed earnings, with a percentage change versus the previous month.
- **Total Students:** Distinct student count, with new students gained this month and a percentage change.
- **Total Enrollments:** Combined enrollment count, with new enrollments this month.
- **Average Rating:** Average review rating, with the total review count.

### Revenue & Enrollment Charts
Two twelve-month trend charts rendered with Chart.js.
- **Revenue Overview Chart:** Line chart of monthly instructor earnings over the last 12 months.
- **Enrollments Trend Chart:** Bar chart of monthly enrollment counts over the last 12 months.

### Additional Stats
A second row of summary metrics.
- **Completion Rate:** Percentage of enrollments that reached completed status.
- **Active Courses:** Count of published courses out of total courses.
- **Refund Rate:** Currently always shown as 0%, as refund tracking is not yet wired into this metric.
- **Monthly Revenue:** Earnings recorded in the current calendar month.

### Top Performing Courses
A ranked list of the instructor's five highest-revenue courses.
- **Rank:** Numbered position (#1-#5).
- **Course Title:** Name of the course.
- **Enrollments:** Total enrollment count for that course.
- **Revenue:** Total completed-payment earnings attributed to that course.
- **Rating:** Average review rating for that course.
- **Completion Bar:** Progress bar and percentage showing what share of enrolled students completed the course.
- **Empty State:** Message shown when there is no course performance data yet.

### Student Engagement
A breakdown of the instructor's student base by activity level.
- **Active Students:** Count and percentage of students with an approved or completed enrollment.
- **Completing Courses:** Count and percentage of students who have completed a course.
- **At-Risk Students:** Count and percentage of students whose enrollment is still pending.

### Recent Activity (Analytics)
A feed of the eight most recent enrollment and review events across the instructor's courses.
- **Activity Item:** Icon, message (e.g. "X enrolled in..." or "X rated... N stars"), and a relative timestamp.
- **Empty State:** Message shown when there is no recent activity.

### Student Reviews
The list of approved reviews left on the instructor's courses, with reply tools.
- **Average Rating:** Stat card showing the mean rating with total review count.
- **Five-Star Reviews:** Stat card showing the count and percentage of 5-star reviews.
- **Total Reviews:** Stat card showing the overall review count.
- **Total Replies:** Stat card showing how many replies the instructor has posted.
- **Star Filter Buttons:** All, 5, 4, 3, 2, or 1 star, filtering the list client-side.
- **Review Card:** Student avatar and name, course title, star rating, date, and the review comment text.
- **Replies Section:** Shows every reply on the review, each labeled with an Instructor or Student badge and a date.
- **Reply Button:** Opens an inline reply form; hidden and replaced with a "You have replied" indicator once the instructor has already replied to that review.
- **Reply Textarea:** Field for composing a reply (up to 1000 characters).
- **Cancel / Send Reply Buttons:** Dismiss the form or submit the reply.
- **Empty State:** Message shown when the instructor has no reviews yet.
- **Pagination:** Page controls (6 per page).

## 7. Earnings & Withdrawals

Route: `/instructor/earnings` · `/instructor/withdrawals` (GET, list) · `/instructor/withdrawals` (POST, submit request).

This page group covers the instructor's revenue tracking and the payout request workflow, letting them monitor balances, review transaction history, and request a withdrawal.

### Earnings Overview
The main earnings dashboard, combining balances, a trend chart, and a full transaction ledger.
- **Withdraw Funds Button:** Links to the Withdrawals screen.
- **Available Balance:** Stat card showing funds ready to withdraw.
- **Pending Balance:** Stat card showing earnings still pending or unprocessed.
- **Earnings This Month:** Stat card showing completed earnings in the current calendar month.
- **Total Earnings:** Stat card showing lifetime completed earnings.
- **Monthly Earnings Chart:** Line chart of earnings, switchable between Last 3/6/12/24 Months, This Year, or Last Year via a dropdown.
- **Filter Buttons:** All, Sales, or Withdrawals, filtering the transaction table client-side.
- **Date Column:** When the transaction occurred.
- **Type Column:** "Sale" or "Withdrawal" badge.
- **Description Column:** Course title for sales, or payout method for withdrawals.
- **Student Column:** Name of the student whose payment generated a sale row, or a dash for withdrawals.
- **Amount Column:** Signed amount (positive/green for sales, negative/red for withdrawals) in the site's currency.
- **Status Column:** Badge showing the transaction's current status.
- **Empty State:** Message shown when there are no transactions yet.
- **Pagination:** Page controls (10 per page).

### Withdrawals
The withdrawal request form and history.
- **Back to Earnings Link:** Returns to the Earnings Overview.
- **Available for Withdrawal:** Stat card showing the current withdrawable balance.
- **Pending Withdrawals:** Stat card showing the sum of requests still pending or processing.
- **Completed:** Stat card showing the count of completed withdrawal requests.
- **Pending Requests:** Stat card showing the count of requests awaiting processing.
- **Withdraw Method:** Dropdown — Bank Transfer, PayPal, or Stripe; the request form only appears once the available balance meets the minimum withdrawal amount.
- **Amount to Withdraw:** Numeric field, bounded by the minimum withdrawal amount and the available balance.
- **Payout Details:** Free-text field for account/payment details relevant to the chosen method.
- **Withdraw Button:** Submits the request, deducting the amount from the available balance immediately and creating a pending withdrawal record.
- **Withdrawal History Table:** Lists each request's Date, Method (with icon), Amount, Status badge, and Completed Date.
- **Filter Buttons:** All, Completed, or Pending, filtering the history table client-side.
- **Empty State:** Message shown when no withdrawals have been requested yet.
- **Pagination:** Page controls (10 per page).

## 8. Points, Rewards & Referrals

Route: `/instructor/points` (GET, view) · `/instructor/points/check-in` (POST) · `/instructor/points/packages` (GET) · `/instructor/catalog` (GET) · `/instructor/catalog/{catalogItem}/redeem` (POST) · `/instructor/catalog/redemptions` (GET) · `/instructor/referral` (GET).

Instructors take part in the same platform-wide points/gamification system as students: they earn points for getting a course approved, for daily check-ins, and for inviting new students through a personal referral link, then can spend those points in the reward catalog or top up their balance directly through ToyyibPay. This reuses the same underlying points ledger, catalog, and referral engine as the student side, just surfaced on the instructor dashboard with instructor-specific earning rules.

### My Points Wallet
The instructor's points dashboard: current balance, lifetime earning/spending totals, the daily check-in reward, the list of active earning rules, and a full transaction ledger.
- **Current Balance:** Stat tile showing the points the instructor has available to spend right now.
- **Lifetime Earned:** Stat tile showing the total points earned since the account was created.
- **Lifetime Spent:** Stat tile showing the total points redeemed to date.
- **Buy Points:** Button linking to the Buy Points screen to purchase additional points via ToyyibPay.
- **Redeem:** Button linking to the Point Catalog to spend points on rewards.
- **Daily Check-in:** Action card awarding bonus points for a once-per-day check-in; the button reads "Check in now" and becomes disabled and labeled "Checked in today" once claimed for the day.
- **Ways to Earn Points:** Panel listing every active platform-wide earning rule with its point value, including instructor-specific ones — Course Approved (Instructor) for getting a submitted course approved and Referral Bonus (Inviter) for a successful referral — alongside the same general rules students see, such as Complete a Course, Pass a Quiz, Complete a Lesson, and Daily Check-in.
- **Ledger Table:** Date, Type, Description, signed Points (green credit / red debit), and running Balance After for every transaction.
- **Pagination:** Page controls for browsing older ledger entries (20 per page).

### Buy Points
Lets an instructor purchase point bundles that top up their wallet instantly through the payment gateway — the exact same package catalog and ToyyibPay checkout flow used on the student side.
- **Back to Wallet Link:** Returns to My Points Wallet.
- **Package Card:** Displays the bundle's total point value, package name, and any bonus points included on top of the base amount.
- **Price:** The purchase price of the package shown in the configured currency.
- **Buy Now:** Button that starts a checkout session (via ToyyibPay) to purchase the selected package; on completion the instructor is redirected back to their own wallet/packages screens rather than the student ones.
- **Empty State:** "No Packages Available" message shown when the admin has not configured any active point packages.

### Point Catalog
Displays the rewards available for purchase with accumulated points — the same catalog students redeem from, since catalog items are not role-restricted.
- **Points Available:** Badge showing the instructor's current spendable point balance.
- **My Redemptions:** Link to the redemption history screen.
- **Catalog Item Card:** Reward image (if set), title, description, and point cost.
- **Stock Remaining:** Shown on items with a limited quantity.
- **Redeem:** Button that spends the item's point cost after a confirmation prompt; disabled and relabeled "Not enough points" when the balance is insufficient, or disabled when out of stock.

### My Redemptions
Tracks the fulfillment status of every reward the instructor has redeemed.
- **Back to Catalog Link:** Returns to the Point Catalog.
- **Item:** Redeemed catalog item's title, or "Deleted item" if since removed.
- **Points Spent:** Points deducted for the redemption.
- **Status:** Badge — Pending, Fulfilled, or another fulfillment state.
- **Redeemed On:** Date the redemption was requested.
- **Notes:** Any fulfillment notes left by staff, or a dash if none.
- **Empty State:** "No redemptions yet" message.
- **Pagination:** Page controls (20 per page).

### Referral Program
Gives the instructor a personal invite link/code to share with prospective students and tracks who signed up through it and the rewards earned. This reuses the platform's single referral engine end to end: the instructor's link points to the normal student registration page, and both sides are rewarded once the invited student's first enrollment is approved (the same deferred, anti-farming trigger used for student-to-student referrals) — rather than instructors referring other instructors.
- **Your Referral Link:** Read-only field with the instructor's unique student sign-up link (`/register?ref=CODE`).
- **Copy Link:** Copies the referral link to the clipboard.
- **Referral Code:** The instructor's short invite code, as an alternative to the full link.
- **Students Invited:** Stat tile — total students who signed up through the link/code.
- **Rewarded Referrals:** Stat tile — referrals confirmed and rewarded (invited student's enrollment approved).
- **Points Earned:** Stat tile — total points credited from successful referrals.
- **Referral Table:** Student name, Status (Pending/Rewarded) badge, Your Reward (points or dash), and Invited On date.
- **Empty State:** "No referrals yet" message shown when nobody has signed up through the instructor's link.

## 9. Messages & Notifications

Route: `/instructor/messages` (inbox) · `/instructor/messages/requests` (pending requests) · `/instructor/messages/{conversation}` (thread) · `/instructor/notifications` (list) · `/instructor/notifications/{id}/read` (GET) · `/instructor/notifications/read-all` (GET).

This page group covers the instructor's direct-messaging inbox — including a separate queue for message requests from students who aren't yet enrolled — and the platform notification center.

### Messages — Inbox / Requests
The conversation list, split into two tabs.
- **Inbox Tab:** Shows conversations already accepted by the instructor.
- **Requests Tab:** Shows conversations initiated by students who are not enrolled in any of the instructor's courses, awaiting accept/decline; displays a red badge with the count of pending requests.
- **Conversation Card:** Student avatar (photo or initial), name, a preview of the latest message (prefixed "You:" when the instructor sent it last), and a relative timestamp.
- **Accept Button:** Approves a pending request, moving it into the Inbox (Requests tab only).
- **Decline Button:** Rejects a pending request after a confirmation prompt (Requests tab only).
- **Unread Badge:** Rounded counter showing unread messages from that student.
- **Empty State:** Message shown when the Inbox or Requests tab has nothing to display.
- **Pagination:** Page controls for longer conversation lists.

### Message Thread
The one-on-one chat window for a single conversation.
- **Back Button:** Returns to the conversation list.
- **Student Header:** Avatar and name, with a "Student" role label.
- **Pending Acceptance Notice:** Warning banner shown when the conversation is still an unaccepted request.
- **Enrolled Courses Button:** Opens a panel listing the courses (with thumbnails) the student is enrolled in with this instructor, or a message noting they aren't enrolled in any.
- **Accept / Decline Buttons:** Shown only while the conversation is a pending request.
- **Message Bubble:** Individual chat entry, right-aligned/theme-colored for the instructor's own messages, left-aligned/white for the student's, each with a timestamp.
- **Attachment (Image):** Inline thumbnail, expandable by clicking.
- **Attachment (File):** Downloadable file chip showing the file name.
- **Attach File Button:** Paperclip icon opening a file picker (images, PDF, Word/Excel documents, ZIP — up to 10MB each).
- **File Preview Row:** Shows files staged for upload before sending, each individually removable.
- **Message Input Field:** Text box for composing a new message.
- **Send Button:** Submits the typed message and any attached files.
- **Live Polling:** Background mechanism that automatically fetches and displays new student messages without a page refresh.
- **Empty State:** "Start the conversation" message shown when no messages exist yet.

### Notifications
The instructor's platform notification feed.
- **Mark All Read Button:** Marks every unread notification as read in one action.
- **Notification Card:** Icon (varying by type — course, instructor, student, or a default bell), Title, Message body, and a relative timestamp; unread items are visually highlighted with an accent border.
- **New Badge:** Small label shown on unread notifications.
- **Mark as Read Link:** Marks a single unread notification as read without navigating away.
- **View Details Button:** Marks the notification read and redirects to its related page, when a target URL is attached.
- **Empty State:** "All Caught Up!" message shown when there are no notifications.
- **Pagination:** Page controls (15 per page).

## 10. Settings

Route: `/instructor/settings` (GET, view) · `/instructor/settings/profile` (PUT) · `/instructor/settings/password` (PUT) · `/instructor/settings/notifications` (PUT) · `/instructor/settings/account` (DELETE).

This page centralizes the instructor's public profile, password, notification preferences, and account-deletion request, in a layout closely mirroring the student Settings page.

### Profile Information
Lets the instructor update their public-facing profile details, bio, and social links.
- **Profile Picture:** Avatar upload with a live preview; clicking the image opens a file picker for a new photo.
- **Full Name:** Required text field.
- **Email Address:** Required, unique email field used for login and communication.
- **Phone Number:** Optional contact phone field.
- **Bio:** Textarea shown on the instructor's public profile.
- **LinkedIn / Twitter / Facebook / YouTube:** Optional URL fields for social profile links.
- **Cancel Button:** Resets the form to its last saved values.
- **Save Changes Button:** Submits the updated profile information.

### Change Password
Lets the instructor update their account password, verified against the current one.
- **Current Password:** Required field for the existing password, with an eye icon to toggle visibility.
- **New Password:** Required field for the replacement password (minimum 8 characters), with a visibility toggle.
- **Confirm New Password:** Must match the new password, with a visibility toggle.
- **Cancel Button:** Clears the password fields without submitting.
- **Update Password Button:** Submits the password change.

### Notification Preferences
Controls which categories of notifications the instructor receives, saving automatically as each toggle is switched.
- **Email Notifications:** Toggle for general email notifications.
- **Course Updates:** Toggle for emails about activity on the instructor's courses.
- **Review Notifications:** Toggle for emails when a student leaves a review.
- **Marketing Emails:** Toggle for promotional and marketing communications.

### Danger Zone
Contains the irreversible account-deletion request, gated behind admin approval.
- **Deletion Status Banner:** Alert shown when a deletion request exists, indicating whether it is awaiting approval, was rejected (with the admin's note), or has already been approved.
- **Delete Account Button:** Opens a confirmation dialog and, once confirmed, submits an account-deletion request for admin review; it becomes disabled and reads "Awaiting Approval" while a request is pending.
