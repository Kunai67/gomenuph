# RoastM3 - Multi-Tenant Digital Menu Platform (MVP)
## Product Vision
A simple, elegant SaaS platform enabling cafes and restaurants to create, manage, and share beautiful digital menus with QR code access and basic analytics.

---

## 🎯 MVP Features & Roadmap

### **Phase 1: Foundation & Multi-Tenancy** 🔴 CRITICAL

#### 1.1 Supabase Integration
**Goal**: Replace localStorage with Supabase for authentication and database

**Micro Tasks**:
- [✅] Install Supabase client library (`@supabase/supabase-js`, `@supabase/auth-helpers-nextjs`)
- [✅] Create Supabase project and obtain credentials
- [✅] Set up environment variables (`.env.local`)
- [✅] Create database schema:
  - [✅] `profiles` table (user metadata)
  - [✅] `venues` table (cafe/restaurant details, owner_id FK)
  - [✅] `menu_items` table (venue_id FK, all item fields)
  - [✅] `categories` table (venue_id FK)
  - [✅] `venue_settings` table (venue_id FK, template, currency, etc.)
  - [✅] `analytics` table (venue_id FK, menu_views, item_clicks JSONB)
- [✅] Set up Row Level Security (RLS) policies for all tables
- [✅] Create Supabase Auth configuration
- [✅] Build authentication pages:
  - [✅] `/auth/login` - Email/password login
  - [✅] `/auth/signup` - Registration with email verification
  - [✅] `/auth/callback` - OAuth callback handler
  - [✅] `/auth/reset-password` - Password reset flow
- [✅] Create auth middleware for protected routes
- [✅] Migrate `store.ts` to use Supabase client instead of localStorage
- [✅] Add loading states and error handling for all DB operations
- [ ] Test CRUD operations for all entities

**Dependencies**: None  
**Estimated Time**: 5-7 days

---

#### 1.2 Multi-Venue Architecture
**Goal**: Allow users to own/manage multiple venues

**Micro Tasks**:
- [✅] Create venue selection/switcher component in admin dashboard
- [✅] Add "Create New Venue" flow:
  - [✅] Venue creation form (name, type, location, etc.)
  - [✅] Automatic default categories/settings initialization
  - [✅] Slug generation for public menu URLs
- [✅] Update all admin pages to filter by selected venue (using `/admin/[venueId]/*` routes)
- [N/A] Create venue context provider for global venue state (using URL params instead)
- [✅] Add venue switching without page reload (slug-based routing)
- [✅] Build venue management page:
  - [✅] List all user's venues (`/admin`)
  - [✅] Edit venue details (`/admin/[venueId]/settings`)
  - [✅] Delete venue (with confirmation)
  - [⏸️] Transfer ownership (deferred - not critical for MVP)
- [✅] Update public menu route to `/menu/[venue-slug]`
- [✅] Add 404 page for non-existent venues
- [✅] Implement venue-specific QR codes

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 4-5 days

---

### **Phase 2: Template & Customization** 🟡 HIGH PRIORITY

#### 2.1 Template System Enhancement
**Goal**: Dual strategy - Custom menus for local restaurants + Pre-made templates for free trial users

**Strategy**:
- **Local Established Restaurants** (Primary Market): Custom-designed menus tailored to their brand
- **Outside Areas** (Free Trial Users): Pre-made template library for self-service onboarding

**Micro Tasks**:
- [✅] Design and implement pre-made templates (for free trial users):
  - [✅] **Elegant** - Fine dining aesthetic
  - [✅] **Vibrant** - Bold colors, modern
  - [✅] **Minimalist** - Ultra-clean, typography-focused
  - [✅] **Rustic** - Warm, handcrafted feel
- [✅] Create template preview gallery in admin
- [✅] Add template switching with live preview
- [✅] Implement basic customization options:
  - [⏸️] Color scheme picker (primary/accent colors) - deferred
  - [✅] Font selection (5 Google Fonts options)
  - [✅] Layout options (grid vs list view)
- [⏸️] Custom menu workflow for local restaurants (DEFERRED - focus on self-service model):
  - [⏸️] Brand consultation checklist (logo, colors, style preferences)
  - [⏸️] Custom template builder/editor (admin-only)
  - [⏸️] Client approval workflow

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 4-5 days

---

### **Phase 3: Enhanced Features** 🟢 MEDIUM PRIORITY

#### 3.1 Image Management
**Goal**: Professional image handling for menu items

**Micro Tasks**:
- [✅] Integrate Supabase Storage for images
- [✅] Image upload component with drag-and-drop
- [✅] Image preview before upload
- [✅] Image compression before upload (optimize for web)
- [✅] Basic image cropping tool
- [✅] Delete/replace images
- [✅] Image gallery for reusing uploaded images

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 3-4 days  

---

#### 3.2 Advanced Menu Management
**Goal**: Improve menu editing experience

**Micro Tasks**:
- [✅] Add drag-and-drop reordering:
  - [✅] Install `@dnd-kit/core` and `@dnd-kit/sortable`
  - [✅] Implement category reordering
  - [✅] Implement item reordering within categories
  - [✅] Save order to database
- [✅] Bulk operations:
  - [✅] Select multiple items (checkboxes)
  - [✅] Bulk delete
  - [✅] Bulk category change
  - [✅] Bulk mark as sold out/available
- [✅] Duplicate menu items/categories
- [⏸️] Import/export menu data (CSV/JSON) - deferred for MVP

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 4-5 days

---

#### 3.3 Advanced Analytics Dashboard
**Goal**: Provide actionable insights to venue owners

**Micro Tasks**:
- [✅] Install charting library (`recharts`)
- [✅] Expand analytics data collection:
  - [✅] Track unique visitors (session-based)
  - [⏸️] Time spent on menu (deferred - requires heartbeat mechanism)
  - [✅] Category view counts
  - [✅] Device type (mobile/desktop/tablet)
- [✅] Build analytics visualizations:
  - [✅] Menu views over time (line chart)
  - [✅] Popular items (bar chart)
  - [✅] Category performance (pie chart)
  - [✅] Peak viewing hours heatmap
- [✅] Add date range selector (7 days, 30 days, all time)
- [✅] Export analytics reports (CSV)

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 4-5 days

---

#### 3.4 Customer Menu Enhancements
**Goal**: Simple, clean public menu experience

**Micro Tasks**:
- [✅] Improve item detail modal (already exists, enhance it):
  - [✅] Show full-size image in modal
  - [✅] Display full description
  - [✅] Show allergen information field
  - [✅] Add nutritional info field (optional)
- [✅] Accessibility improvements:
  - [✅] ARIA labels for all interactive elements
  - [✅] Keyboard navigation support
  - [✅] Screen reader optimization
  - [✅] Focus indicators
- [✅] Add basic Open Graph meta tags for sharing
- [⏸️] Pagination for menus with 50+ items (deferred - not critical for MVP)

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 2-3 days

---

### **Phase 4: Business Features** 🔵 LOWER PRIORITY

#### 4.1 QR Code Enhancements
**Goal**: Advanced QR code features for marketing

**Micro Tasks**:
- [✅] QR code analytics:
  - [⏸️] Track scans by location (deferred - requires geolocation service)
  - [✅] Track scans by time (hourly breakdown)
  - [✅] Unique vs returning visitors (via hashed IP, 24-hour window)
- [✅] QR code with logo/branding
- [✅] Multiple QR code formats (PNG, PDF, SVG)
- [✅] Print-ready QR code templates:
  - [✅] Table tents (foldable stand-up card)
  - [⏸️] Posters (deferred - can use existing formats)
  - [⏸️] Business cards (deferred - can use existing formats)
- [⏸️] Batch QR code generation (deferred - can be done manually for MVP)

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 3-4 days

---

#### 4.2 Team & Permissions
**Goal**: Allow multiple users to manage a venue

**Micro Tasks**:
- [ ] Create `team_members` table
- [ ] Define roles (Owner, Manager, Editor, Viewer)
- [ ] Invite team members via email
- [ ] Accept/decline invitations
- [ ] Permission-based UI rendering
- [ ] Audit log for team actions
- [ ] Remove team members
- [ ] Transfer ownership

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 4-5 days

---

#### 4.3 Marketing & SEO
**Goal**: Help venues get discovered

**Micro Tasks**:
- [ ] SEO optimization:
  - [ ] Dynamic meta tags per venue
  - [ ] Sitemap generation
  - [ ] robots.txt
  - [ ] Schema.org structured data
- [ ] Public venue directory:
  - [ ] Opt-in listing page
  - [ ] Search by location/cuisine
  - [ ] Featured venues
- [ ] Email marketing integration:
  - [ ] Collect customer emails
  - [ ] Newsletter signup
  - [ ] Resend or SendGrid integration

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 4-5 days

---

---

## 📊 Current Feature Inventory

### ✅ Implemented
- Basic menu display with categories
- Admin dashboard for menu management
- CRUD operations for items and categories
- Template system (Basic, Modern, Warm)
- QR code generator with customization
- Basic analytics (menu views, item clicks)
- Dark mode support
- Sold out / Popular item badges
- Image support for menu items (URL-based)
- Currency customization
- LocalStorage-based data persistence
- Image modal for viewing item photos

### ❌ MVP Needs (Not Yet Implemented)
- User authentication
- Multi-tenancy (multiple venues per user)
- Database persistence (Supabase)
- Image upload & storage
- Advanced analytics with charts
- Drag-and-drop reordering
- Team collaboration
- Enhanced templates with customization

---

## 🎯 MVP Success Metrics

### Beta Launch (1 month)
- 10-20 beta testers
- 100+ menu views
- Gather feedback on core features
- 99% uptime

### Public Launch (3 months)
- 50 registered venues
- 5,000+ menu views
- 10+ active daily users
- <10 critical bugs

### Growth Phase (6 months)
- 200 registered venues
- 50,000+ menu views
- 50+ active daily users
- 4.0+ star rating from users

---

## 🛠 Tech Stack

### Current
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **QR Codes**: qrcode.react

### MVP Additions
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage (for images)
- **Charts**: Recharts
- **Drag & Drop**: @dnd-kit
- **Email**: Resend
- **Hosting**: Vercel

### Post-MVP (Future)
- **Payments**: Stripe
- **Analytics**: PostHog or Mixpanel
- **Monitoring**: Sentry
- **Error Tracking**: LogRocket

---

## 📝 MVP Development Notes

1. **Data Migration**: Create migration script to move localStorage data to Supabase on first login
2. **Compliance**: Basic GDPR compliance (data export, account deletion)
3. **Performance**: Optimize images with Next.js Image component, lazy load menu items
4. **Security**: Implement RLS policies carefully, validate all user inputs
5. **Support**: Simple email support initially (support@roastm3.com)
6. **Legal**: Basic Terms of Service and Privacy Policy (use template)
7. **Backups**: Supabase handles automated backups
8. **Testing**: Manual testing for MVP, add E2E tests post-launch
9. **Documentation**: Simple getting started guide and FAQ
10. **Monitoring**: Use Vercel Analytics for basic metrics

---

## 🚀 MVP Development Timeline

### Sprint 1: Foundation (Week 1-2)
**Goal**: Get Supabase integrated and auth working

1. Set up Supabase project and database schema
2. Implement authentication flows (login, signup, password reset)
3. Migrate store.ts to Supabase client
4. Test CRUD operations with real database
5. Deploy to Vercel staging environment

### Sprint 2: Multi-Tenancy (Week 3-4)
**Goal**: Enable multiple venues per user

1. Create venue selection/management UI
2. Update routing to `/menu/[venue-slug]`
3. Implement venue creation flow
4. Update all admin pages for venue context
5. Test multi-venue workflows

### Sprint 3: Polish & Images (Week 5-6)
**Goal**: Professional image handling and UX improvements

1. Integrate Supabase Storage for images
2. Build image upload component
3. Add new templates (Elegant, Vibrant, Minimalist, Rustic)
4. Improve accessibility on public menu
5. Add pagination for large menus

### Sprint 4: Analytics & Testing (Week 7-8)
**Goal**: Better insights and prepare for launch

1. Implement advanced analytics with charts
2. Add drag-and-drop reordering
3. Build bulk operations
4. Comprehensive testing and bug fixes
5. Write documentation and getting started guide

### Beta Launch (Week 9)
- Deploy to production
- Invite 10-20 beta testers
- Gather feedback
- Fix critical issues

### Public Launch (Week 10-12)
- Marketing push
- Monitor performance
- User support
- Iterate based on feedback

---

## 📅 Estimated MVP Timeline

**Total Development Time**: 8-10 weeks (2-2.5 months)  
**Team Size**: 1-2 developers  
**Launch Target**: Ready for public beta in ~2 months

---

## 🎯 Post-MVP Roadmap (Future Phases)

Once MVP is validated and has users:

1. **Monetization** - Add Stripe integration for paid plans
2. **Team Features** - Multi-user collaboration
3. **Advanced Marketing** - SEO, public directory, referral program
4. **Mobile App** - React Native app for venue owners
5. **API & Integrations** - Third-party integrations
6. **Enterprise** - White-label solution
