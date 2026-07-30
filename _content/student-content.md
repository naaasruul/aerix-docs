## 1. Dashboard & Navigation

Route: `/student/dashboard` — the sidebar (desktop) and bottom tab bar (mobile) shown here appear on every page of the student portal.

The student dashboard is the central landing page after login, summarizing course progress, recent activity, and quick links into the rest of the platform. On mobile widths, the desktop dashboard layout is replaced by a dedicated app-style home screen with its own search, quick actions, and course discovery widgets.

### Profile Widget
Sits at the top of the sidebar and identifies the signed-in learner across every page.
- **Profile Photo:** Circular avatar showing the student's uploaded profile picture, or a default placeholder image if none has been set.
- **Full Name:** The student's display name.
- **Role Badge:** Static label reading "Student" beneath the name.
- **Status Badge:** A checkmark "Active" badge confirming the account is in good standing.
- **Menu Toggle:** Collapsible "Menu" button (with hamburger icon) that expands or collapses the navigation list on smaller screens.

### Primary Navigation Sidebar
The main sidebar menu, listed here in the exact order it appears on screen, giving direct access to every section of the student portal.
- **Dashboard:** Returns to the main dashboard/landing page.
- **Notifications:** Opens the notifications center for platform and course alerts.
- **AI Assistant:** Opens the AI chat assistant for learning help.
- **Messages:** Opens direct messaging, with a red badge indicator that appears when unread chats are pending.
- **My Courses:** Opens the list of enrolled courses.
- **My Assignments:** Opens the assignment tracking page across all courses.
- **My Quiz Attempts:** Opens the history of quiz attempts across all courses.
- **Certificates:** Opens the list of earned course completion certificates.
- **Payment History:** Opens the record of course payments and receipts.
- **My Points:** Opens the points balance and history page.
- **Point Catalog:** Opens the catalog of rewards redeemable with earned points.
- **Referrals:** Opens the referral program page.
- **Install App:** Conditional item (hidden until the browser reports the platform is installable) that triggers the "Add to Home Screen" / PWA install prompt.
- **Settings:** Opens account settings (profile, password, notification preferences).
- **Logout:** Signs the student out of the account.

### Mobile Bottom Navigation
A four-item tab bar fixed to the bottom of the screen on mobile widths, replacing the sidebar for primary navigation.
- **Home:** Returns to the student dashboard.
- **Courses:** Opens the My Courses list.
- **Wishlist:** Opens the list of courses the student has favorited.
- **Profile:** Opens the student's profile page.

### Key Metrics Summary Bar
A row of stat tiles on the desktop dashboard giving an at-a-glance summary of the student's learning activity.
- **Enrolled Courses:** Total count of courses with an approved or completed enrollment.
- **Completed:** Count of courses the student has finished.
- **Pending:** Count of enrollments still awaiting instructor/admin approval.
- **Total Lessons:** Sum of all lessons across the student's enrolled courses.
- **My Points:** Current points balance, formatted with thousands separators; the tile doubles as a link into the Points page.

### Recent Enrollments
A "Recent Activity" feed listing the student's five most recently enrolled courses.
- **Course Title:** Clickable link that opens the course directly in the Course Player.
- **Instructor Name:** Name of the course's instructor, or a generic "Instructor" label if unavailable.
- **Lesson Count:** Number of lessons contained in that course.
- **Enrolled Time:** Relative timestamp (e.g. "3 days ago") showing when the enrollment occurred.
- **Empty State:** "No enrollments yet" message with an inline link to browse courses when the student has no recent enrollments.
- **View All Courses Button:** Appears when at least one enrollment exists; links through to the full My Courses list.

### Quick Actions
An "Explore" card offering shortcuts to the most common next steps.
- **Browse All Courses Button:** Primary button linking to the public course catalog.
- **My Courses Button:** Secondary (outlined) button linking to the student's enrolled courses list.

### Mobile Home Screen
The app-shell version of the dashboard shown only on mobile widths, replacing the desktop stat/activity layout with a search-first, card-based home screen.
- **Header Greeting:** Student's avatar and name alongside the subtitle "Let's learn something new."
- **Notification Bell:** Icon button opening Notifications, with a red dot indicator when unread notifications exist.
- **Search Bar:** Text field for searching the course catalog, with a filter button that submits the search to the Browse Courses page.
- **Quick Action Grid:** Six icon shortcuts — Category (course catalog), My Courses, Reward (points catalog), Free Courses (catalog pre-filtered to free items), Events (event bookings), and Quiz (quiz attempts history).
- **Popular Courses Section:** Grid of up to eight published courses ranked by enrollment count, each card showing the course image, title, and price ("Free" or formatted price); a "See all" link opens the full Browse Courses page.
- **Empty State:** "No courses published yet" message when no published courses are available.

## 2. My Courses & Course Player

Routes: `/student/my-courses` (My Courses list) · `/student/browse/courses` (Browse Courses) · `/student/browse/mentors` (Browse Mentors) · `/student/courses/{courseId}/access` (Course Player) · `/student/courses/{courseId}/completion` (Course Completion page).

This is the core learning experience of the platform: discovering and enrolling in courses, then working through lessons, quizzes, and assignments inside the Course Player, culminating in a completion certificate.

### My Courses List
Displays every course the student has an approved or completed enrollment in, one card per course.
- **Course Card Image:** Featured image of the course, or a default placeholder.
- **Category Badge:** Overlay tag showing the course's category, when set.
- **Enrollment Status Badge:** Overlay tag reading "Pending Approval," "Enrolled," or "Completed" depending on enrollment state.
- **Locked Badge & Access Message:** Overlay "Locked" tag with an explanatory note shown when the student's access to course content is currently restricted (e.g. payment or approval pending).
- **Star Rating:** Decorative five-star display on each card.
- **Course Title:** Clickable link into the Course Player.
- **Intro Video Play Icon:** Opens the course's intro video in a popup, when one is set.
- **Lesson Count:** Number of lessons in the course, shown as "N+ Lessons."
- **Capacity:** Maximum enrolled students for the course, or "Unlimited" when no cap is set.
- **Instructor:** Instructor's avatar and name.
- **Price Label:** Course price, or "Free."
- **Access Course Button:** Primary action opening the Course Player, shown for approved/completed enrollments.
- **Pending Approval Button:** Disabled-style action shown instead of Access Course while enrollment approval is outstanding; links to the course's public detail page.
- **Enrolled Date:** "Enrolled on [date]" caption.
- **Empty State:** "No Courses Enrolled Yet" message with a "Browse Courses" call-to-action button.
- **Pagination:** Page controls when enrollments span multiple pages (12 per page).
- **Mobile List View:** Compact row layout (image, title, instructor + lesson count, "Locked" tag) with a "Pending"/"Done" badge or chevron arrow, plus a header "+" button linking to Browse Courses.

### Browse Courses
Lets students discover and filter the public course catalog.
- **Browse All Courses Button (Desktop):** Links out to the platform's main public Courses catalog page.
- **Header Title (Mobile):** Dynamically reads "Free Courses," the active category name, or "All Courses" depending on the current filter.
- **Search Bar:** Text field filtering courses by title or tags, with a submit/filter button.
- **Category Tabs:** Horizontally scrollable pill list of active course categories (plus an "All" tab) for one-tap filtering.
- **Course Card:** Image, title, and price ("Free" or formatted price), linking to the course detail page.
- **Wishlist Toggle:** Heart-icon button on each card that adds or removes the course from the student's favorites without leaving the page.
- **Pagination:** Page controls for catalog results (12 per page).
- **Empty State:** "No courses found" message when no courses match the filters.

### Browse Mentors
Lets students discover course instructors ("mentors").
- **Browse All Instructors Button (Desktop):** Links out to the platform's public Instructors directory.
- **Search Bar (Mobile):** Text field filtering mentors by name or specialization.
- **Top Mentor Section:** Grid of the six highest-rated instructors.
- **Mentor Section:** Grid of all remaining approved instructors.
- **Mentor Card:** Avatar, name, specialization (or generic "Instructor" label), and a five-star rating computed from approved course reviews; links to the instructor's public profile.
- **Empty State:** "No mentors found" message when no instructors match.

### Course Player — Header & Layout
The persistent chrome around the Course Player, present regardless of which lesson, quiz, or assignment is open.
- **Sidebar Toggle Button:** Shows or hides the course outline sidebar.
- **Current Item Icon:** Play, question-mark, or document icon indicating whether the open item is a lesson, quiz, or assignment.
- **Current Item Title:** Name of the lesson/quiz/assignment currently being viewed.
- **Go to Course Home Link:** Returns to the My Courses list.
- **Previous / Next Floating Buttons:** Fixed navigation controls for moving to the prior or next item in the course curriculum.

### Course Player — Sidebar/Outline
The collapsible course curriculum navigator docked beside the main content area.
- **Search Course Content:** Text field for searching within the current course's lessons, quizzes, and assignments.
- **Topic/Chapter Header:** Collapsible section per course topic, showing the topic number, topic title, and a completed/total item progress count (e.g. "2/5").
- **Curriculum Item Row:** One row per lesson, quiz, or assignment, showing a type icon (play for lessons, comment for quizzes, document for assignments, or a lock icon if inaccessible), the item title, and its duration when applicable.
- **Item Status Indicator:** Check-circle icon when complete, lock icon when inaccessible, or an empty circle when available but not yet completed.
- **Locked State:** Items the student cannot yet access (e.g. due to sequential unlock rules) are visually dimmed and non-clickable.

### Course Player — Lesson View
The content pane shown when a lesson is the active curriculum item.
- **Lesson Title:** Name of the current lesson.
- **Video Player:** Embedded YouTube or Vimeo iframe, or a native Video.js player for uploaded video files, depending on how the lesson video is sourced.
- **Description:** Rich-text lesson description/body content.
- **Video Completion Notice:** Info alert warning that the lesson can only be marked complete once the video has finished playing.
- **Mark as Complete Button:** Marks the lesson done; disabled (with a tooltip explanation) until video watch progress reaches 95%, and relabels to "Completed" with a check icon once finished.

### Course Player — Quiz Interface
The content pane shown when a quiz is the active, not-yet-passed curriculum item.
- **Quiz Title & Description:** Name and description of the quiz.
- **Passing Score Card:** Displays the minimum percentage required to pass.
- **Time Limit Card:** Displays the allotted time (minutes), shown only if the quiz is timed.
- **Total Questions Card:** Displays the number of questions in the quiz.
- **Previous Attempt Alert:** Shown if the student has attempted the quiz before; displays the prior score, a Passed/Failed badge, and a "View Results" button to review that attempt.
- **Question Card:** One per question, showing a question number badge, the question text, and a type badge ("True/False Question" or "Multiple Choice").
- **Answer Options:** Radio-button choices per question for the student to select an answer.
- **Submit Quiz Button:** Submits all answers for grading, accompanied by a reminder to review answers before submitting.
- **Floating Countdown Timer:** Fixed on-screen timer counting down the quiz's time limit, shown only for timed quizzes.

### Course Player — Quiz Results
The content pane shown after a quiz has been passed, or when reviewing a previous attempt.
- **Score Summary Card:** Large percentage score with a Passed/Failed badge and the quiz's passing-score threshold.
- **Correct Answers Card:** Count of correct answers out of total questions.
- **Retake Quiz Button:** Restarts the quiz for a new attempt.
- **Question Review List:** Per-question breakdown marked Correct or Incorrect, showing every answer option with the correct answer highlighted and the student's selected (wrong) answer flagged separately when applicable.

### Course Player — Assignment Interface
The content pane shown when an assignment is the active curriculum item.
- **Assignment Title, Description & Instructions:** Rich-text fields describing what the student must complete.
- **Attachments List:** Instructor-provided reference files, each showing the file name, file size, a download icon, and an inline preview (see File Viewer below).
- **Submission Status Box:** Shown once a submission exists; displays the status label, grade percentage (if graded), instructor notes (if provided), and the submitted timestamp.
- **Your Submission:** Rich-text display of the student's previously submitted response text.
- **Submitted Files List:** Files the student previously uploaded, each with a download link.
- **Resubmission Form:** Shown when the instructor has returned the submission for changes; includes a "Ready to try again?" prompt, a Submission Text textarea, a file upload field (up to 10 files, 10MB each), and a Resubmit Assignment button.
- **Initial Submission Form:** Shown before any submission exists; a Submission Text textarea, a file upload field (same limits), and a Submit Assignment button.

### Course Player — Assignment Submission Confirmation
The confirmation pane shown immediately after successfully submitting an assignment.
- **Success Banner:** Check-circle icon with "Assignment Submitted Successfully!" heading and a note that the submission is pending instructor review.
- **Submission Details Box:** Submitted date/time and a status badge.
- **Your Submission:** The submitted response text, if any.
- **Submitted Files List:** Uploaded files with download links and file sizes.

### Course Player — File Viewer
A reusable inline preview component used wherever assignment attachments or submitted files appear.
- **PDF Preview:** Embedded iframe rendering PDF files directly.
- **Image Preview:** Inline `<img>` rendering for image attachments.
- **Office Document Preview:** Word/Excel/PowerPoint files rendered via an embedded Google Docs viewer.
- **Unsupported File Notice:** Fallback message directing the student to use the download icon when a file type cannot be previewed inline.

### Course Player — Completion Notice
A banner injected above the active lesson/quiz/assignment content once the entire course has been completed.
- **Completion Icon & Heading:** Check-circle icon with a "Congratulations! Course Completed" message.
- **Description:** Encouragement text noting the certificate is ready to download.
- **View Certificate Button:** Links to the Course Completion page for that course.

### Course Completion Page
The dedicated certificate and course-summary page reached after finishing a course.
- **Certificate Preview:** Styled certificate card showing "Certificate of Completion," the student's full name, the course title, and the completion date.
- **Download Certificate Button:** Downloads/opens the certificate file in a new tab.
- **Back to My Courses Button:** Returns to the My Courses list.
- **View Course Details Button:** Opens the course's public detail page.
- **Course Summary Card:** Lists the Instructor name, Completion Date, Category (if set), and Difficulty (if set) for the completed course.

## 3. Assignments

Route: `/student/assignments`

The Assignments page gives students a consolidated view of every assignment they have submitted across their enrolled courses, along with its current review status and grade.

### Key Metrics Summary Bar
Three stat tiles at the top of the page summarize the student's overall submission activity.
- **Total Submissions:** Count of all assignments the student has submitted at least once.
- **Graded:** Count of submissions that have been reviewed and given a final grade by the instructor.
- **Awaiting Feedback:** Combined count of submissions that are still Pending Review or have been Returned for Revision.

### Filters
A filter bar lets the student narrow the assignment list by course, review status, or title.
- **Course:** Dropdown listing every course the student is approved/enrolled in (or completed), plus an "All Courses" option.
- **Status:** Dropdown to filter by submission status — All statuses, Pending Review, Graded, or Returned.
- **Search:** Text field that filters assignments by matching text in the assignment title.
- **Apply:** Primary button that submits the selected filters and reloads the list.
- **Reset:** Link that clears all active filters and returns to the unfiltered list; only shown when at least one filter is applied.

### Assignment Cards
Each enrolled assignment the student has interacted with is displayed as an individual card.
- **Assignment Title:** The name of the assignment as set by the instructor.
- **Course Name:** The parent course the assignment belongs to, shown below the title.
- **Description:** A short excerpt (up to 140 characters) of the assignment's description or instructions.
- **Status Badge:** Color-coded label showing the latest submission status — Pending Review, Graded, or Returned for Revision.
- **Grade:** The percentage score awarded by the instructor, or a dash if not yet graded.
- **Submitted:** Timestamp of when the student's latest submission was made, or a dash if not submitted.
- **Files:** Count of files attached to the assignment (instructor-provided reference/attachment files).
- **Open Course:** Button that navigates the student into the parent course to view or complete the assignment.

### Empty State
Shown when no assignments match the current filters or the student has none yet.
- **No Assignments to Display:** Message informing the student that assignments from their enrolled courses will appear here once released.

### Pagination
Standard list navigation shown at the bottom when there are more assignments than fit on one page (12 per page).
- **Pagination Info:** Text summarizing the current range being shown out of the total assignment count.
- **Previous / Next:** Buttons to move one page backward or forward through the list.
- **Page Numbers:** Direct links to nearby pages, with the current page highlighted.

## 4. Quiz Attempts

Route: `/student/quiz-attempts`

The Quiz Attempts page lists the full history of quizzes the student has taken across their enrolled courses, including scores and pass/fail outcomes.

### Key Metrics Summary Bar
Four stat tiles summarize the student's overall quiz performance.
- **Total Attempts:** Count of all quiz attempts the student has completed.
- **Passed:** Count of attempts that met or exceeded the quiz's passing score.
- **Failed:** Count of attempts that did not meet the passing score.
- **Avg Score:** The student's average score percentage across all attempts, or a dash if no attempts exist.

### Filters
A filter bar lets the student narrow the attempt history by course, result, or quiz title.
- **Course:** Dropdown listing every course the student is enrolled in (approved or completed), plus an "All Courses" option.
- **Result:** Dropdown to filter by outcome — All results, Passed, or Failed.
- **Search:** Text field that filters attempts by matching text in the quiz title.
- **Apply Filters:** Primary button that submits the selected filters and reloads the list.
- **Reset:** Link that clears all active filters; only shown when at least one filter is applied.

### Attempt History Table
A table listing every quiz attempt matching the current filters, most recently completed first.
- **Quiz:** The title of the quiz that was attempted.
- **Course:** The parent course the quiz belongs to.
- **Score:** The percentage score achieved on the attempt.
- **Result:** Color-coded badge showing Passed or Failed.
- **Time Taken:** Duration spent on the attempt, formatted as hours:minutes:seconds, or a dash if unavailable.
- **Completed:** Timestamp of when the attempt was finished, or a dash if unavailable.

### Empty State
Shown when no quiz attempts match the current filters or the student has not yet taken a quiz.
- **No Quiz Attempts Yet:** Message informing the student that attempts will appear here once they begin taking quizzes.

### Pagination
Standard list navigation shown at the bottom when there are more attempts than fit on one page (15 per page).
- **Pagination Info:** Text summarizing the current range being shown out of the total attempt count.
- **Previous / Next:** Buttons to move one page backward or forward through the list.
- **Page Numbers:** Direct links to nearby pages, with the current page highlighted.

## 5. Certificates

Route: `/student/certificates` (list view); certificate PDF is generated via `/student/courses/{courseId}/certificate/download`

The Certificates page displays every course the student has fully completed and lets them download an official AERIX certificate of completion for each one.

### Certificate Cards
Completed courses are displayed as individual cards, one per completed enrollment.
- **Course Title:** The name of the completed course.
- **Instructor Name:** The name of the course's instructor, shown with a user icon.
- **Completed On:** The date the enrollment was marked complete.
- **Certificate Number:** The unique certificate identifier issued for that course completion.
- **Download Certificate:** Button that generates and downloads the certificate as a PDF file.

### Empty State
Shown when the student has not yet completed any course.
- **No Certificates Yet:** Message explaining that completing a course will earn the student their first certificate.
- **View My Courses:** Button that navigates to the student's course list so they can continue toward completion.

### Certificate Document
The downloaded PDF is a landscape, print-ready certificate generated per course completion.
- **AERIX Branding:** The AERIX logo displayed at the top of the certificate.
- **Headline:** "Certificate of Completion" title text.
- **Student Name:** The full name of the student the certificate is presented to, shown in a decorative serif font.
- **Completion Statement:** Text confirming the student has successfully completed the named course.
- **Completion Date:** The formatted date the course was completed ("Given this [date]").
- **Partner Logos:** Row of accreditation/partner body logos (HRD Corp, NFPA, AAOS, ACEP, ECSI) displayed in the footer.
- **Legal Notice:** Disclaimer text noting the certificate is valid for AERIX only and represents theory-based learning.
- **Instructor Signature:** The instructor's name and "Course Instructor" title, presented above a signature line.
- **Seal:** A decorative circular seal graphic authenticating the certificate.
- **Certificate No.:** The unique certificate number, matching the one shown on the list page.
- **Verification QR Code:** Scannable QR code linking to the public certificate verification page for that certificate number.

## 6. Events & Bookings

Route: `/student/events/bookings` (bookings list); `/student/events/bookings/{booking}/ticket` (ticket PDF)

The Events & Bookings page lets students track every event they have registered for and retrieve their entry ticket for each booking.

### Bookings Table
A table listing every event booking the student has made, most recent first.
- **Event:** The title of the booked event, with the booking timestamp ("Booked at") shown beneath it; displays "Event removed" if the event no longer exists.
- **Date:** The event's scheduled start date and start time, or "TBD" if not yet set.
- **Seats:** The number of seats reserved under the booking.
- **Status:** Color-coded badge showing the booking status — Confirmed (success), Cancelled (danger), or Pending (warning).
- **Reference:** The unique booking reference code, shown in monospace formatting.
- **View Ticket:** Button that opens the booking's ticket PDF in a new tab.

### Empty State
Shown when the student has no event bookings.
- **No Event Bookings Found:** Message explaining that bookings will appear here once the student reserves a seat.
- **Explore Events:** Button that navigates to the public events listing so the student can browse and book an event.

### Pagination
Standard list navigation shown at the bottom when there are more bookings than fit on one page (10 per page).
- **Page Links:** Numbered links and previous/next controls for moving through the booking history.

### Ticket Document
The ticket is a downloadable/printable PDF generated per booking, used for event entry.
- **Event Title:** The name of the booked event, shown as the ticket header.
- **Reference:** The booking's unique reference code, prominently displayed.
- **Issued:** Timestamp of when the ticket PDF was generated.
- **Attendee:** The name of the person attending, along with their email and phone number if provided.
- **Event Schedule:** The event's start date/time and, if set, its end date/time.
- **Seats:** The number of seats booked, along with the booking's status (e.g. Confirmed).
- **Venue & Contact — Location:** The event's venue or location description, or "To be announced" if unset.
- **Venue & Contact — Event Contact:** The event organizer's contact email and/or phone number, if provided.
- **QR Code:** Scannable code encoding the booking reference, event details, and attendee name for venue check-in.
- **Verification URL:** The public URL that can be used to independently verify the booking's authenticity.

## 7. Notifications, AI Assistant & Messages

Route: `/student/notifications` · `/student/ai-chat` · `/student/messages` · `/student/messages/{conversation}`

This page group covers the student's real-time communication tools — system notifications, the AI learning assistant, and direct messaging with instructors.

### Notifications List
Displays all system-generated notifications for the student in a paginated, reverse-chronological feed.
- **Notification Card:** Individual alert entry showing an icon, title, message body, and a relative timestamp (e.g., "2 hours ago"); unread items are visually highlighted with an accent color and a left border.
- **Type Icon:** Icon that varies by notification category — a graduation cap for course-related alerts, a tie/user icon for instructor-related alerts, and a default bell for general notifications.
- **New Badge:** Small orange label displayed on unread notifications to distinguish them from previously viewed ones.
- **Mark as Read:** Inline link on an unread notification that marks it as read without leaving the page.
- **View Details:** Button that opens the notification, marks it as read, and redirects to the related page (such as a course or announcement) when a target URL is attached.
- **Mark All Read:** Header action button that marks every unread notification as read in one action.
- **Empty State:** "All caught up!" message with a bell-slash icon shown when there are no notifications.
- **Pagination:** Page controls at the bottom of the list for navigating through older notifications.

### AI Assistant Chat
A conversational interface where the student can ask questions and receive AI-generated learning support.
- **Chat Header:** Displays the assistant's name ("AI Assistant") and tagline ("Always here to help you learn") alongside a robot icon.
- **Message History:** Scrollable thread of prior exchanges between the student and the AI assistant, loaded from the student's saved chat history and persisted across sessions.
- **Message Bubble:** Individual chat entry styled differently for the student's messages (right-aligned, theme-colored) versus the AI's replies (left-aligned, white background), each stamped with a timestamp.
- **Empty State:** "No messages yet" prompt with a robot icon and a "Start a conversation with your AI assistant!" message shown before the first exchange.
- **Message Input Field:** Text box for typing a question or message to the assistant, submitted via Enter or the send button.
- **Send Button:** Paper-plane icon button that submits the typed message and triggers the AI's response.
- **Typing Indicator:** Animated three-dot bubble shown while the AI is generating a reply.
- **Conversational Context:** The assistant automatically considers the student's last 10 prior messages to keep replies contextually relevant, without any visible setting for the student to control.

### Messages (Conversations List)
The inbox for direct conversations between the student and their instructors.
- **Inbox Tab:** Default view listing all conversations the student has that have been accepted by the instructor.
- **Sent Requests Tab:** View listing conversations the student initiated that are still awaiting the instructor's acceptance.
- **Conversation Card:** Row summarizing a single conversation with the instructor's avatar (photo or initials), name, most recent message preview, and the time it was sent.
- **Awaiting Acceptance Label:** Status shown in place of a message preview when a conversation request has not yet been accepted by the instructor.
- **Unread Badge:** Rounded counter on a conversation card indicating the number of unread messages from that instructor.
- **New Message Button:** Opens a modal to start a new conversation with an instructor.
- **Search Instructor Field:** Live-search input inside the New Message modal that looks up instructors by name as the student types (minimum 2 characters).
- **Instructor Result Item:** Selectable search result showing the instructor's avatar, name, and specialization.
- **Message Field:** Textarea in the New Message modal for composing the first message to the selected instructor before starting the conversation.
- **Send (Start Conversation) Button:** Submits the new conversation request, disabled until an instructor has been selected.
- **Pagination:** Page controls for navigating through longer conversation lists.

### Messages (Conversation Thread)
The one-on-one chat window for an individual conversation with an instructor.
- **Back Button:** Arrow icon returning the student to the conversations list.
- **Instructor Header:** Displays the instructor's avatar and name, along with a "Pending acceptance" status label when the instructor has not yet accepted the conversation.
- **Message Bubble:** Individual chat entry, right-aligned and theme-colored for the student's own messages, left-aligned and white for the instructor's messages, each with a timestamp.
- **Attachment (Image):** Inline thumbnail preview for image attachments, expandable by clicking.
- **Attachment (File):** Downloadable file chip showing the file name and formatted size for non-image attachments.
- **Attach File Button:** Paperclip icon that opens a file picker supporting images, PDFs, Word/Excel documents, and ZIP archives (up to 10 MB each).
- **File Preview Row:** Shows the names of files selected for upload before sending, each removable individually.
- **Message Input Field:** Text box for composing a new message in the thread.
- **Send Button:** Submits the typed message and any attached files to the conversation.
- **Live Polling:** Background mechanism that automatically checks for and displays new messages from the instructor without requiring a page refresh.
- **Empty State:** "Start the conversation" prompt shown when no messages have been exchanged yet.

## 8. Community Q&A

Route: `/student/community` · `/student/community/{id}`

The Community Q&A section lets students ask, browse, and answer discussion questions with fellow learners and instructors.

### Q&A List / Index
The main discussion board listing all community questions with filtering and search tools.
- **Ask Question Button:** Primary action button that opens the question submission modal.
- **All Questions Tab:** Filter showing every question posted in the community.
- **Unanswered Tab:** Filter showing only questions that have not yet received any answers.
- **My Questions Tab:** Filter showing only questions the current student has posted.
- **Search Discussions Field:** Text input that searches question titles and descriptions, submitted via the adjacent search button.
- **Question Card:** Summary entry for a question, showing the author's avatar and name, posting time, a truncated description, topic tags, view count, vote count, and an answer-count badge ("No Answers" or "N Answers").
- **Join Discussion Button:** Opens the full question detail page from a question card.
- **Empty State:** "No questions found" message with a prompt to be the first to start a discussion, shown when a filter or search returns no results.
- **Pagination:** Page controls for navigating through additional questions, preserving the active filter and search term.
- **Ask Question Modal — Question Field:** Text input for the question title.
- **Ask Question Modal — Description Field:** Textarea for the full question details.
- **Ask Question Modal — Topic (Tags) Field:** Comma-separated input for up to 5 topic tags describing the question.
- **Ask Question Modal — Submit Button:** Posts the new question and redirects to its detail page.

### Question Detail
The full view of a single question, its answers, and the tools to vote, answer, and accept a solution.
- **Back to Discussions Link:** Returns the student to the Q&A list.
- **Question Title & Metadata:** Displays the question title along with when it was asked, its view count, and its total answer count.
- **Question Vote Widget:** Upvote and downvote arrows beside the question with a running vote total; clicking an active vote again removes it.
- **Question Body:** Full text of the question as written by the author.
- **Topic Tags:** Chips listing the topics associated with the question.
- **Author Info Card:** Shows the question author's avatar, name, and the date it was asked.
- **Answers Count Header:** Running total of answers displayed above the answer list.
- **Answer Vote Widget:** Upvote and downvote arrows beside each answer with a running vote total, matching the question's voting behavior.
- **Accept Answer Button:** Check-circle control visible only to the question's author, used to mark a specific answer as the accepted solution (only one answer per question can be accepted).
- **Accepted Answer Badge:** Highlighted "Accepted Answer" label and colored border shown on the answer marked as the solution.
- **Answer Body:** Full text of an individual answer.
- **Answer Author Info:** Shows the responder's avatar, name, and how long ago they answered.
- **Your Answer Field:** Textarea for composing a new answer to the question.
- **Post Your Answer Button:** Submits the composed answer to the question.
- **Ask Question Button:** Shortcut in the page header that reopens the Ask Question modal from within a question's detail view.

## 9. Payments, Points & Catalog

Route: `/student/payments` · `/student/points` (check-in: `POST /student/points/check-in`) · `/student/points/packages` · `/student/catalog` (redeem: `POST /student/catalog/{catalogItem}/redeem`) · `/student/catalog/redemptions`

This group of pages covers the transactional and gamification layer of the student account — reviewing course payment history, tracking the points wallet, buying point top-ups, and redeeming points for catalog rewards.

### Payment History
Lists every payment tied to the student's course enrollments, with filtering, search, and receipt access.
- **Total Payments:** Summary tile showing the count of all payment records on the account.
- **Completed:** Summary tile showing the number of payments with a completed status.
- **Pending:** Summary tile showing the number of payments awaiting completion.
- **Total Paid:** Summary tile showing the cumulative amount paid across all payments, in the site's configured currency.
- **Method:** Dropdown filter narrowing the table to a specific payment gateway (Razorpay, Stripe, Paystack, Flutterwave, PayPal, SSLCommerz, Mollie, or Offline).
- **Status:** Dropdown filter narrowing the table to Pending, Completed, Failed, or Refunded payments.
- **Search:** Text field matching against the course title or transaction ID.
- **Apply Filters:** Button submitting the selected method, status, and search criteria.
- **Reset Filters:** Link that clears all active filters and returns to the unfiltered list (shown only when a filter is active).
- **Course:** Table column showing the title of the course the payment relates to.
- **Method:** Table column showing the payment gateway used, formatted for readability.
- **Status:** Table column showing a color-coded badge for the payment's current status.
- **Amount:** Table column showing the payment amount in the site's configured currency.
- **Transaction:** Table column showing the gateway transaction ID, or a dash if unavailable.
- **Date:** Table column showing the date and time the payment was recorded.
- **Receipt:** Table column with a Download Receipt link when a receipt file exists, or a dash otherwise.
- **Pagination:** Page-range navigation showing the current record span and total payment count, with Previous/Next controls.

### Points Wallet
Shows the student's current point balance, lifetime earning and spending totals, the daily check-in reward, and a full transaction ledger.
- **Current Balance:** Stat tile showing the points available to spend right now.
- **Lifetime Earned:** Stat tile showing the total points earned since the account was created.
- **Lifetime Spent:** Stat tile showing the total points redeemed or spent to date.
- **Buy Points:** Button linking to the Points Packages screen to purchase additional points.
- **Redeem:** Button linking to the Redemption Catalog to spend points on rewards.
- **Daily Check-in:** Action card awarding bonus points for a once-per-day check-in; the button reads "Check in now" and becomes disabled and labeled "Checked in today" once claimed.
- **Ways to Earn Points:** Panel listing the platform's active point-earning rules (e.g. completing lessons, passing quizzes), each showing the point value and a short label.
- **Date:** Ledger column showing when each point transaction occurred.
- **Type:** Ledger column showing the transaction category (e.g. Earn, Redeem, Daily check-in).
- **Description:** Ledger column with a short note on what triggered the transaction.
- **Points:** Ledger column showing the point amount, shown in green with a plus sign for credits and in red for debits.
- **Balance After:** Ledger column showing the running point balance immediately after the transaction.
- **Pagination:** Page navigation for browsing older ledger entries.

### Points Packages
Lets a student purchase point bundles that top up their wallet instantly through the payment gateway.
- **Package Card:** Displays the bundle's total point value, package name, and any bonus points included on top of the base amount.
- **Price:** The purchase price of the package shown in the configured currency.
- **Buy Now:** Button that starts a checkout session (via ToyyibPay) to purchase the selected package.

### Redemption Catalog
Displays the rewards available for purchase with accumulated points.
- **Points Available:** Badge showing the student's current spendable point balance.
- **My Redemptions:** Link to the Redemption History screen to review past redemptions.
- **Catalog Item Card:** Displays the reward's image (if set), title, description, and point cost.
- **Stock Remaining:** Shown on items with limited quantity, indicating how many units are left.
- **Redeem:** Button that spends the item's point cost from the student's balance after a confirmation prompt; it is disabled and relabeled "Not enough points" when the balance is insufficient, or automatically disabled when the item is out of stock.

### Redemption History
Tracks the fulfillment status of every reward the student has redeemed.
- **Item:** Table column showing the redeemed catalog item's title, or "Deleted item" if it has since been removed.
- **Points Spent:** Table column showing how many points were deducted for the redemption.
- **Status:** Table column with a badge showing Pending, Fulfilled, or another fulfillment state.
- **Redeemed On:** Table column showing the date the redemption was requested.
- **Notes:** Table column showing any fulfillment notes left by staff, or a dash if none.
- **Pagination:** Page navigation for browsing older redemptions.

## 10. Referrals & Wishlist

Route: `/student/referral` · `/student/wishlist` (toggle: `POST /student/wishlist/{course}/toggle`)

These pages let students grow the platform by inviting friends for bonus points and keep a running shortlist of courses they intend to take later.

### Referral Program
Gives the student a personal invite link/code and tracks the friends they've referred and the rewards earned.
- **Your Referral Link:** Read-only text field containing the student's unique sign-up link to share with friends.
- **Copy Link:** Button that copies the referral link to the clipboard.
- **Referral Code:** The student's short invite code, shown as an alternative to the full link.
- **Friends Invited:** Stat tile showing the total number of people who have signed up through the student's link or code.
- **Rewarded Referrals:** Stat tile showing how many of those referrals have been confirmed and rewarded.
- **Points Earned:** Stat tile showing the total points credited from successful referrals.
- **Friend:** Table column showing the name of the invited user.
- **Status:** Table column with a badge showing whether the referral is Pending or Rewarded.
- **Your Reward:** Table column showing the points credited for a rewarded referral, or a dash if not yet rewarded.
- **Invited On:** Table column showing the date the friend joined through the referral.

### Wishlist
Holds courses the student has bookmarked to enroll in later, independent of actual enrollment.
- **Course Card:** Displays the saved course's title and instructor name.
- **View:** Button linking to the course's detail page.
- **Remove:** Button (heart-crack icon) that un-saves the course, toggling it off the wishlist.
- **Empty State:** Message shown when no courses are saved, prompting the student to tap the heart icon on a course to add it here.

## 11. Account Settings

Route: `/student/settings` (view: `GET`, profile update: `POST`, notifications update: `PUT /student/settings/notifications`, account deletion: `DELETE /student/settings/account`) · `/student/profile` (mobile Profile Hub)

This page centralizes personal information, password, notification, and account-deletion controls, alongside a mobile-only hub screen that surfaces the rest of the app's sections.

### Profile Information
Lets the student update their public profile details and photo.
- **Profile Picture:** Avatar upload control with a live preview; clicking the image (or its camera overlay) opens a file picker for a new photo.
- **Full Name:** Required text field for the student's display name.
- **Email Address:** Required email field used for login and communication; must be unique across accounts.
- **Phone Number:** Optional text field for a contact phone number.
- **Cancel:** Button that resets the form to its last saved values.
- **Save Changes:** Primary button submitting the updated profile information.

### Change Password
Lets the student update their account password, verified against their current one.
- **Current Password:** Field for the existing password, required only when setting a new one; includes an eye icon to toggle visibility.
- **New Password:** Field for the replacement password (minimum 8 characters); includes an eye icon to toggle visibility.
- **Confirm New Password:** Field that must match the new password before it is accepted; includes an eye icon to toggle visibility.
- **Cancel:** Button that clears the password fields without submitting.
- **Update Password:** Button submitting the password change.

### Notification Preferences
Controls which categories of notifications the student receives, saved automatically as each toggle is switched.
- **Email Notifications:** Toggle controlling whether the student receives general email notifications.
- **Course Reminders:** Toggle controlling reminder emails about course activity and deadlines.
- **Progress Reports:** Toggle controlling periodic emails summarizing the student's learning progress.
- **Marketing Emails:** Toggle controlling promotional and marketing email communications.

### Danger Zone
Contains the irreversible account-deletion request, gated behind admin approval.
- **Deletion Status Banner:** Alert shown when a deletion request exists, indicating whether it is awaiting approval, was rejected (with the admin's note), or has already been approved.
- **Delete Account:** Button that opens a confirmation dialog and, once confirmed, submits an account deletion request for admin review; it becomes disabled and reads "Awaiting Approval" while a request is pending.

### Profile Hub (Mobile)
A mobile-app-only screen that consolidates account identity and links to every other section, since the mobile shell's bottom navigation has limited slots.
- **Profile Header:** Displays the student's avatar, name, and email, with a gear icon shortcut to Settings.
- **Points Balance:** Card showing the current point total with a Wallet button linking to the Points Wallet page.
- **My Learning:** Shortcut list linking to My Courses, Assignments, Quiz Attempts, Certificates, and Event Bookings.
- **Rewards:** Shortcut list linking to My Points, Point Catalog, Buy Points, and Referrals.
- **Account:** Shortcut list linking to Payment History, Messages, Community, Notifications, and Settings.
- **Logout:** Button that signs the student out of the application.
