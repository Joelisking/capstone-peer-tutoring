# Peer Tutoring Session Booking

CS 590 Low-Code/No-Code Rapid Prototyping, final project. Individual project by Joel Adu-Kwarteng.

A tutor publishes open time slots. A tutee requests one. The tutor accepts or declines, and later marks the session complete. Built with FlutterFlow, Firebase Authentication and Cloud Firestore. All data is synthetic.

Repository: https://github.com/Joelisking/capstone-peer-tutoring

## 1. How to try the app (start here)

The app link and the shared test password are in the Brightspace submission comment. They are not stored in this repository.

| Email | Role | Use it to |
|---|---|---|
| tutor1@test.com | tutor | Publish slots, accept or decline requests, mark sessions complete |
| tutee1@test.com | tutee | Browse open slots and request one |
| tutee2@test.com | tutee | Second tutee, to check that a slot cannot be requested twice |

Roles are assigned by the project owner in the Firebase console. A new account has no role and cannot write anything, so use the accounts above. This is deliberate: if users could pick their own role, anyone could become a tutor.

If a slot you need is no longer open, ask the project owner to set its status back to `open` and clear `requested_by_uid` in the Firestore console.

## 2. Main flow (about 3 minutes)

1. Sign in as `tutor1`. You land on the Tutor page. Tap **Publish a slot**, enter a course code (for example CS240) and tap **Publish slot**, then choose a date and time in the picker. The app returns to the Tutor page and the slot is listed under Open slots.
2. Sign out, sign in as `tutee1`. Tutees see the slot list. The home list shows open slots, soonest first, 10 per page. Use the course dropdown to filter by CS180, CS240 or MA261, or choose All courses; a course with no open slots shows an empty message. Tap the **+** button on a slot. A confirmation message appears and the row leaves the list.
3. Sign out, sign in as `tutor1`. The Tutor page opens. The request is under Pending requests. Tap **Accept**, then **Complete**. Or tap **Decline** to return the slot to open.
4. Role check: the home screen differs by role. A tutor lands on the Tutor page and sees no slot list; a tutee sees the list. The security rules enforce the same limits even if the screens were bypassed. Denied writes show no error in the app, so confirm in the Firestore console.

## 3. Architecture

- **UI:** FlutterFlow (sign-in, Find a Tutor, Publish a Slot, Tutor Dashboard).
- **Auth:** Firebase Authentication, email and password.
- **Data:** Cloud Firestore, collections `users` and `slots` (a Week 9 `requests` collection also exists and is unused).
- **Access control:** `firestore.rules`. The caller's role is read from `users/{uid}`.
- **Index:** `firestore.indexes.json`, `slots` on `status` and `start_time` (both ascending), and on `course_code`, `status` and `start_time`.

Slot lifecycle: `open` -> `pending` -> `confirmed` -> `completed`. A decline returns `pending` to `open` and clears `requested_by_uid`.

Rules in short:
- Only a tutor can create a slot, with their own uid and status `open`.
- A tutee can move an open slot to pending, changing only `status`, `requested_by_uid` and `topic_note`, and `requested_by_uid` must be their own uid.
- Only the slot's own tutor can confirm, decline or complete it.
- Users cannot change their own role.

## 4. Files in this repository

| Path | What it is |
|---|---|
| `firestore.rules` | The security rules as deployed |
| `firestore.indexes.json` | The composite index definition |
| `seed_slots.js` | Optional script that loads 25 synthetic slots into a fresh project (needs a service account key, not included) |
| `Firestore_Export/` | Rules, indexes and a snapshot of the synthetic data |
| `screenshots/` | Firestore data and rules screenshots |
| `docs/Final_Report_Adu-Kwarteng.docx` | Final report |
| `docs/capstone_milestone_Adu-Kwarteng.pdf` | Milestone write-up |
| `docs/firestore_evidence_Adu-Kwarteng.docx` | Evidence document |

## 5. What is not here

- **The FlutterFlow project source.** FlutterFlow's free plan does not allow code download, so the Flutter code is not in this repository. The screens live in the FlutterFlow project; the report describes them.
- **Credentials.** No passwords, keys or service accounts are stored here.

## 6. Known gaps

Coordinator role and ratings are not built. The course filter is a fixed list of three courses. Real-user validation was not completed. See section 5 of the final report for the full list.
