# Bug Report 03: Toast Notifications Queue Latency After Websocket Disconnections

## Summary
When the user's internet connection drops and subsequently reconnects, the WebSocket service dumps all queued notifications simultaneously. This triggers dozens of toast messages overlapping on top of each other, lagging the client interface and blocking tap targets.

## Steps to Reproduce
1. Open the dashboard and enable notification sync.
2. Simulate a network drop by enabling "Offline" mode in the browser DevTools Network tab.
3. While offline, trigger several notifications (e.g., dispatching items or user messages in another tab/window).
4. Restore connection by selecting "No throttling" (Online).
5. All queued notifications appear in the bottom-right corner at the same time, causing heavy animation frames lag.

## Expected Behavior
The notification service should limit the number of active onscreen toasts to a maximum of 3 at any time. When a batch of notifications arrives, they should be queued client-side and displayed sequentially with a 500ms delay between dismissals and entrances, or consolidated into a single message (e.g., "You have 12 new updates").
