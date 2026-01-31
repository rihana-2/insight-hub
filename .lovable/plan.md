

# LawFirm - Legal Practice Management System

A comprehensive legal practice management platform inspired by StarPay's modern design aesthetics and Slack's intuitive dashboard experience.

---

## Part 1: Landing Page (StarPay-Inspired Design)

### Design System
- **Color Theme**: Dark emerald/teal primary color (`oklch(57.4% .128 160.9)`), white backgrounds, gray gradients
- **Typography**: Outfit font family with bold headlines, clean body text
- **Styling**: Modern gradients, glassmorphism effects, smooth animations

### Landing Page Sections
1. **Navigation Header**
   - LawFirm logo on the left
   - Menu links: Features, Solutions, Pricing, About
   - Login & Get Started buttons

2. **Hero Section**
   - Large bold headline: "The Smarter Way to Manage Your Legal Practice"
   - Subtitle about simplifying case management
   - CTA buttons: "Start Free Trial" and "Watch Demo"
   - Floating dashboard mockup with decorative elements

3. **Partner/Client Logos Carousel**
   - Auto-scrolling trusted by section with placeholder logos

4. **How It Works Section**
   - Step-by-step visual guide (1. Create Case → 2. Manage Clients → 3. Track Billing → 4. Collaborate)
   - Interactive cards with icons

5. **Features Grid Section**
   - Case Management
   - Client Portal
   - Time Tracking & Billing
   - Document Management
   - Team Collaboration
   - Reports & Analytics

6. **Dashboard Preview Section**
   - Large screenshot/mockup of the dashboard
   - Feature highlights around it

7. **Security & Compliance Section**
   - Trust badges, encryption mentions
   - Data protection statements

8. **Pricing Section**
   - 3 pricing tiers (Starter, Professional, Enterprise)
   - Feature comparison

9. **Testimonials Section**
   - Client success stories

10. **Footer**
    - Links, contact info, social media icons

---

## Part 2: Slack-Style Dashboard

### Three-Column Layout Architecture

#### Column 1: Primary Sidebar (Icon-based, ~60px wide)
Persistent navigation with icons showing:
- 🏠 Home/Dashboard
- 📋 Matters (Cases)
- 👥 Clients
- 📅 Calendar
- 📁 Documents
- 💰 Billing
- 📊 Reports
- 💬 Channels (Your messaging feature)
- ⚙️ Settings

#### Column 2: Secondary Sidebar (Contextual, ~250px wide)
Changes based on Primary Sidebar selection:

**When "Channels" is selected:**
- Search channels
- ➕ Create new channel
- Collapsible sections:
  - Channels (with #general, #announcements, etc.)
  - Direct Messages (team members)
  - Video Calls
  - Audio Calls

**When "Matters" is selected:**
- Active Matters
- Closed Matters
- By Practice Area (Litigation, Corporate, Real Estate)
- Filters (Assigned to me, High priority, Deadline soon)

**When "Clients" is selected:**
- All Clients
- Leads
- Organizations
- Individuals

#### Column 3: Main Content Area (Flexible width)
Displays the selected view:
- Dashboard overview with stats cards
- Matter details with tabs (Overview, Documents, Notes, Billing)
- Client profiles
- Message threads (like Slack)
- Calendar with deadlines & hearings
- Document library
- Invoice management
- Analytics charts

---

## Part 3: Core Features (with localStorage)

### 1. Case/Matter Management
- Create, edit, delete cases
- Assign to team members
- Status tracking (Open, In Progress, Closed)
- Priority levels
- Practice area categorization

### 2. Client Management
- Client profiles with contact info
- Link clients to matters
- Organization vs Individual contacts
- Client history

### 3. Messaging/Channels (Slack-like)
- Create channels (public/private)
- Direct messages
- Message threading
- File sharing placeholders in messages
- Video/Audio call button placeholders (UI only)
- Message persistence in localStorage

### 4. Calendar & Deadlines
- Visual calendar view
- Court dates & hearings
- Task deadlines
- Reminders

### 5. Document Management
- Folder structure per matter
- Upload placeholders
- Document preview UI

### 6. Billing Overview
- Time entries
- Invoice list
- Payment status

### 7. Reports Dashboard
- Case statistics
- Revenue charts
- Team performance metrics

---

## Part 4: User Experience

### Authentication Flow
1. Landing page → Click "Login" or "Get Started"
2. Simple login form (email/password)
3. Store user in localStorage
4. Redirect to dashboard

### Dashboard Navigation
- Click primary sidebar icon → Secondary sidebar updates
- Click secondary sidebar item → Main content updates
- Both sidebars collapsible for mobile/tablet
- Breadcrumb navigation in main content area

### Visual Design
- Dark purple/slate primary sidebar (matching Slack image)
- Light secondary sidebar
- Clean white main content area
- Consistent card-based UI
- Hover states and smooth transitions

---

## Data Storage
All data persisted in localStorage:
- User profile
- Channels & messages
- Matters/Cases
- Clients
- Calendar events
- Documents metadata

