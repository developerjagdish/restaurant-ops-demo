# Cedar Kitchen — Restaurant Operations Demo

A responsive WhatsApp-first restaurant operations dashboard built with HTML, CSS and vanilla JavaScript. It runs locally without a build step or dependencies. The workspace is labeled **DEMO MODE**; orders, bot activity, conversations, connection states, and analytics are illustrative.

## Try an order

Open the orders view, select a sample order and change its status. Check the dashboard totals and reload to see what persists. Use the reset control to return to the original data. All customer information is illustrative. No message or payment is sent.

## Run it

Open `index.html` in a modern browser, or serve this folder with any basic static web server. No install step is needed. State changes are saved to this browser's `localStorage`; use **Settings → Demo data → Reset workspace** to restore the seed data.

## Project files

- `index.html` — app shell, shared navigation and page mount point.
- `styles.css` — theme, components and responsive layouts.
- `app.js` — page rendering, navigation, interactions, persistence and CSV exports.
- `data.js` — sample settings, 14 orders, 16 menu items, 12 customers, conversations, alerts and seven daily revenue points.
- `api.js` — mock API adapter for a future secure backend integration.

## Included workflows

Overview, searchable and filterable orders, status transition controls and order timelines, live kitchen board, simulated activity toggle, WhatsApp inbox with local-only demo replies and internal notes, editable menu with live availability preview, customer records and order history, filterable analytics with CSV export, bot configuration and execution preview, notifications, restaurant settings, global search (`Ctrl+K` / `⌘K`), responsive mobile navigation, and demo reset.

Changing order status, menu availability, menu details, bot settings, customer records, notes, notification state, and restaurant settings persists locally. Demo chat replies are appended to the local conversation only. No real WhatsApp request is made.

## n8n integration

`api.js` exposes these mock operations on `window.RestaurantAPI`:

```js
getDashboardMetrics()
getOrders()
updateOrderStatus(orderId, status)
getMenuItems()
saveMenuItem(item)
getCustomers()
getConversations()
sendMessage(customerId, message)
getBotSettings()
saveBotSettings(settings)
testIntegration()
```

To connect n8n, replace the mock implementations with `fetch()` requests to an authenticated server-side proxy. Keep Evolution API credentials and webhook secrets on that server; never put them in this frontend or localStorage. Configure `API_CONFIG.baseUrl` for the proxy endpoint, and add authorization using a short-lived session managed by your backend.

Suggested contracts:

```http
GET /api/dashboard
200 { "ordersToday": 18, "revenueToday": 12450, "aov": 692 }

GET /api/orders
200 { "orders": [{ "id": "RK-2481", "status": "New", "total": 767 }] }

PATCH /api/orders/RK-2481
{ "status": "Accepted" }
200 { "order": { "id": "RK-2481", "status": "Accepted" } }

POST /api/messages
{ "customerId": "C-1001", "message": "Your order is confirmed" }
202 { "messageId": "msg_123", "status": "queued" }

POST /api/integrations/test
200 { "ok": true, "checkedAt": "2026-10-14T12:00:00Z" }
```

The browser should treat webhook delivery as queued/accepted, not delivered, until the backend confirms delivery. Validate inputs and status transitions server-side as well as in the UI. Restrict webhook origins, authenticate admin requests, and avoid returning provider secrets in responses.

## Notes

Google Fonts are optional polish; the CSS includes system font fallbacks. Core functionality has no external runtime dependency. Browser storage is per-origin, so opening the page through `file://` and through a local server may create separate demo states.
