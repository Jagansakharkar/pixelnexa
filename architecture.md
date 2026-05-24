# PixelNexa - Production Architecture Documentation

## Project Overview

PixelNexa is a SaaS-based image processing platform that allows users to:

- Convert images between multiple formats
- Compress images
- Resize images
- Generate thumbnails
- Remove metadata
- Store and manage conversion history
- Process images asynchronously
- Support both free and paid plans

The system is designed to be scalable, secure, and production-ready.

---

# High-Level Architecture

```text
┌─────────────────────┐
│      Users          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Next.js Frontend    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Next.js API Layer   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Authentication      │
│ Clerk / NextAuth    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ File Validation     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Cloud Storage       │
│ S3 / R2             │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ BullMQ Queue        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Sharp Workers       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ PostgreSQL          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Download Result     │
└─────────────────────┘
```

---

# Technology Stack

## Frontend

| Technology | Purpose |
|------------|----------|
| Next.js | Full Stack Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Shadcn UI | Components |
| React Hook Form | Forms |
| Zod | Validation |

---

## Backend

| Technology | Purpose |
|------------|----------|
| Next.js Route Handlers | API Layer |
| TypeScript | Backend Development |
| Prisma | ORM |
| PostgreSQL | Database |

---

## Image Processing

| Technology | Purpose |
|------------|----------|
| Sharp | Image Conversion |
| BullMQ | Background Jobs |
| Redis | Queue Storage |

---

## Storage

| Technology | Purpose |
|------------|----------|
| AWS S3 | File Storage |
| Cloudflare R2 | Alternative Storage |

---

## Authentication

| Technology | Purpose |
|------------|----------|
| Clerk | User Authentication |
| NextAuth | Alternative Option |

---

## Payments

| Technology | Purpose |
|------------|----------|
| Stripe | Subscription Billing |
| Razorpay | Indian Payments |

---

# System Modules

---

# Module 1: Authentication

## Responsibilities

- Registration
- Login
- Logout
- Session Management
- Protected Routes

## Flow

```text
User Login
    ↓
Clerk Authentication
    ↓
JWT Session
    ↓
Access Dashboard
```

---

# Module 2: File Upload

## Responsibilities

- Validate Image
- Validate Size
- Upload Original Image
- Generate Upload URL

## Supported Formats

### Input

- JPG
- JPEG
- PNG
- WEBP
- AVIF
- TIFF
- SVG

### Limits

Free Plan

```text
Max File Size: 5 MB
```

Pro Plan

```text
Max File Size: 50 MB
```

---

# Module 3: Image Processing

## Features

### Format Conversion

```text
PNG → JPG
PNG → WEBP
PNG → AVIF

JPG → PNG
JPG → WEBP
JPG → AVIF

WEBP → PNG
WEBP → JPG

AVIF → PNG
AVIF → JPG
```

### Compression

```text
Quality Selection
Lossless Compression
Lossy Compression
```

### Resize

```text
Width
Height
Aspect Ratio Lock
```

### Metadata

```text
Remove EXIF
Remove GPS Data
Remove Camera Information
```

---

# Module 4: Queue System

## Why BullMQ?

Image processing is CPU-intensive.

Without Queue:

```text
Request
    ↓
Processing
    ↓
Response
```

Server becomes slow.

With Queue:

```text
Request
    ↓
Create Job
    ↓
Return Response
    ↓
Worker Processes Job
```

Benefits:

- Better Scalability
- No Timeouts
- Faster User Experience
- Background Processing

---

# Module 5: Storage Layer

## Folder Structure

```text
originals/
│
├── user-1/
├── user-2/

converted/
│
├── user-1/
├── user-2/

thumbnails/
│
├── user-1/
├── user-2/
```

---

# Module 6: Database

## User Table

```sql
User
```

| Field | Type |
|---------|---------|
| id | UUID |
| name | String |
| email | String |
| planId | UUID |
| createdAt | Date |

---

## File Table

```sql
File
```

| Field | Type |
|---------|---------|
| id | UUID |
| userId | UUID |
| originalName | String |
| format | String |
| size | Number |
| storageUrl | String |
| createdAt | Date |

---

## Conversion Table

```sql
Conversion
```

| Field | Type |
|---------|---------|
| id | UUID |
| userId | UUID |
| fileId | UUID |
| outputFormat | String |
| status | String |
| outputUrl | String |
| createdAt | Date |

---

## Subscription Table

```sql
Subscription
```

| Field | Type |
|---------|---------|
| id | UUID |
| userId | UUID |
| planType | String |
| active | Boolean |
| expiresAt | Date |

---

# Module 7: Dashboard

## Features

### User Dashboard

```text
Total Uploads
Total Conversions
Recent Files
Storage Usage
Current Plan
```

### Analytics

```text
Daily Usage
Weekly Usage
Monthly Usage
File Types
Storage Consumption
```

---

# API Architecture

## Upload API

```http
POST /api/upload
```

Purpose:

```text
Upload Original Image
```

---

## Convert API

```http
POST /api/convert
```

Purpose:

```text
Create Conversion Job
```

---

## History API

```http
GET /api/history
```

Purpose:

```text
Fetch Conversion History
```

---

## Download API

```http
GET /api/download/:id
```

Purpose:

```text
Download Converted File
```

---

## User API

```http
GET /api/user
```

Purpose:

```text
User Information
```

---

# Worker Architecture

## Worker Responsibilities

```text
Fetch Job
Download Original File
Convert Image
Upload Result
Update Database
Complete Job
```

## Worker Flow

```text
BullMQ Job
      ↓
Fetch File
      ↓
Sharp Processing
      ↓
Store Output
      ↓
Update Database
      ↓
Mark Complete
```

---

# Pricing Architecture

## Free Plan

```text
10 Conversions / Day
5 MB Upload Limit
Basic Formats
```

---

## Pro Plan

```text
500 Conversions / Month
50 MB Upload Limit
All Formats
Priority Processing
Batch Conversion
```

---

# Security

## Upload Security

- MIME Type Validation
- File Extension Validation
- File Size Validation

---

## API Security

- Rate Limiting
- Authentication Middleware
- CSRF Protection

---

## Storage Security

- Signed URLs
- Private Buckets
- Expiring Downloads

---

# Folder Structure

```text
pixelnexa/
│
├── app/
│   ├── page.tsx
│   ├── convert/
│   ├── dashboard/
│   ├── history/
│   ├── pricing/
│   └── api/
│
├── components/
│   ├── upload/
│   ├── dashboard/
│   ├── pricing/
│   └── common/
│
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── storage.ts
│   ├── queue.ts
│   ├── sharp.ts
│   └── validation.ts
│
├── workers/
│   └── imageWorker.ts
│
├── prisma/
│   └── schema.prisma
│
├── public/
│
├── types/
│
├── hooks/
│
├── constants/
│
├── middleware.ts
│
├── .env
│
└── package.json
```

---

# Development Roadmap

## Phase 1 (MVP)

- Next.js Setup
- Upload Images
- Sharp Integration
- Convert Images
- Download Images

---

## Phase 2

- Authentication
- Dashboard
- Conversion History
- Database Integration

---

## Phase 3

- Cloud Storage
- Redis
- BullMQ
- Background Workers

---

## Phase 4

- Stripe Payments
- Subscription Plans
- Usage Limits

---

## Phase 5

- Batch Conversion
- AI Optimization
- Team Workspaces
- API Access

---

# Final Production Flow

```text
User Uploads Image
        ↓
Frontend Validation
        ↓
API Validation
        ↓
Store Original Image
        ↓
Create BullMQ Job
        ↓
Redis Queue
        ↓
Worker Picks Job
        ↓
Sharp Converts Image
        ↓
Store Converted Image
        ↓
Update Database
        ↓
Notify User
        ↓
Download File
```

This architecture supports:
- Millions of image conversions
- Horizontal scaling
- SaaS subscriptions
- Background processing
- Enterprise-grade deployment