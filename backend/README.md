## Backend (Node.js + Express + MongoDB)

### Setup

1. Copy `.env.example` to `.env` and fill values
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

### Scripts

- `npm run dev` – Start with Nodemon
- `npm start` – Start production

### API Overview

- `POST /api/v1/auth/signup` – Register
- `POST /api/v1/auth/login` – Login
- `GET /api/v1/auth/me` – Current user

- `GET /api/v1/courses` – Public list
- `GET /api/v1/courses/:id` – Public details
- `POST /api/v1/courses` – Create (instructor/admin)
- `PATCH /api/v1/courses/:id` – Update (owner)
- `DELETE /api/v1/courses/:id` – Delete (owner)
- `POST /api/v1/courses/:id/lessons` – Add lesson (owner)
- `GET /api/v1/courses/instructor/enrollments/me` – Instructor enrollment dashboard

- `POST /api/v1/payments/stripe/session` – Create Stripe checkout session
- `POST /api/v1/payments/stripe/webhook` – Stripe webhook (raw body)
- `POST /api/v1/payments/razorpay/order` – Create Razorpay order
- `POST /api/v1/payments/razorpay/webhook` – Razorpay webhook

- `GET /api/v1/reviews/:courseId` – List reviews
- `POST /api/v1/reviews` – Create/update review

- `GET /api/v1/admin/stats` – Admin dashboard
- `POST /api/v1/admin/courses/:id/approve` – Approve
- `POST /api/v1/admin/courses/:id/reject` – Reject

- `GET /api/v1/uploads/s3-url` – Presigned S3 upload URL (instructor/admin)

