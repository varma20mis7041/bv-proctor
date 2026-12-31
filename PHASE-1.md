# BV Proctor · Phase 1: Run a proctored session

A candidate runs one terminal command to open the exam in a full-screen window. Our Go agent handles the device checks. Our backend allows **one active agent connection per exam session**.

## What the partner does

The partner installs our private npm package on its server:

- `generateCommand()` — create a device binding and return its ID and the command to show the candidate.
- `regenerateCommand(deviceBindingId)` — replace the command on that binding if setup fails.
- `bindAttempt(deviceBindingId, attemptId)` — link the partner’s attempt to the device binding at **Begin**.

When the student clicks **Begin**, the partner backend creates the attempt for the signed-in candidate and calls `bindAttempt` before letting the test start. BV Proctor checks that the binding belongs to the authenticated partner and is connected. Repeating the same link is safe; swapping in a different attempt is rejected. The binding ID is a reference, not a credential.

The partner keeps its existing answer saves and submissions. No browser SDK or WebSocket service to maintain.

## What happens on the candidate’s machine

1. The candidate runs the command. It downloads and starts a fresh Go agent. The proposed setup window is 100 seconds.
2. The agent connects to our backend over a secure WebSocket. The backend rejects a second connection without disturbing the first.
3. The agent explains the checks, requests permissions, and opens the partner’s configured `exam_url_route` in its full-screen window once the checks pass. It passes the device binding ID to the exam page for **Begin**.

The **agent**, not the exam page, checks background processes, monitors camera and screen-sharing status, restricts copy and paste, and limits navigation to approved sites. It tells the candidate what needs attention if a required check fails.

## When the session ends

The agent sends regular heartbeats and reports changes. Closing the window ends the proctoring session. If the connection drops or heartbeats stop, the backend marks it interrupted. A new command invalidates the old one and cannot replace a live connection.

The backend keeps a timestamped timeline of these events. **Closing the proctoring session does not submit the exam.**

## First demo

Open one dummy exam, verify a second agent is refused, then stop the first agent and confirm the backend records the interruption.
