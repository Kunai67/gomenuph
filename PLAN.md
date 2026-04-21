# RoastM3 - Multi-Tenant Digital Menu Platform
## Product Vision
A SaaS platform enabling cafes and restaurants to create, manage, and share beautiful digital menus with QR code access, analytics, and customizable templates.

---

## 🎯 Core Features & Roadmap

### **Phase 1: Foundation & Multi-Tenancy** 🔴 CRITICAL

#### 1.1 Supabase Integration
**Goal**: Replace localStorage with Supabase for authentication and database

**Micro Tasks**:
- [ ] Install Supabase client library (`@supabase/supabase-js`, `@supabase/auth-helpers-nextjs`)
- [ ] Create Supabase project and obtain credentials
- [ ] Set up environment variables (`.env.local`)
- [ ] Create database schema:
  - [ ] `profiles` table (user metadata, subscription tier)
  - [ ] `venues` table (cafe/restaurant details, owner_id FK)
  - [ ] `menu_items` table (venue_id FK, all item fields)
  - [ ] `categories` table (venue_id FK)
  - [ ] `venue_settings` table (venue_id FK, template, currency, etc.)
  - [ ] `analytics` table (venue_id FK, menu_views, item_clicks JSONB)
- [ ] Set up Row Level Security (RLS) policies for all tables
- [ ] Create Supabase Auth configuration
- [ ] Build authentication pages:
  - [ ] `/auth/login` - Email/password login
  - [ ] `/auth/signup` - Registration with email verification
  - [ ] `/auth/callback` - OAuth callback handler
  - [ ] `/auth/reset-password` - Password reset flow
- [ ] Create auth middleware for protected routes
- [ ] Migrate `store.ts` to use Supabase client instead of localStorage
- [ ] Add loading states and error handling for all DB operations
- [ ] Test CRUD operations for all entities

**Dependencies**: None  
**Estimated Time**: 5-7 days

---

#### 1.2 Multi-Venue Architecture
**Goal**: Allow users to own/manage multiple venues

**Micro Tasks**:
- [ ] Create venue selection/switcher component in admin dashboard
- [ ] Add "Create New Venue" flow:
  - [ ] Venue creation form (name, type, location, etc.)
  - [ ] Automatic default categories/settings initialization
  - [ ] Slug generation for public menu URLs
- [ ] Update all admin pages to filter by selected venue
- [ ] Create venue context provider for global venue state
- [ ] Add venue switching without page reload
- [ ] Build venue management page:
  - [ ] List all user's venues
  - [ ] Edit venue details
  - [ ] Delete venue (with confirmation)
  - [ ] Transfer ownership
- [ ] Update public menu route to `/menu/[venue-slug]`
- [ ] Add 404 page for non-existent venues
- [ ] Implement venue-specific QR codes

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 4-5 days

---

### **Phase 2: Monetization & Tiers** 🟡 HIGH PRIORITY

#### 2.1 Subscription System
**Goal**: Implement tiered pricing with Stripe integration

**Micro Tasks**:
- [ ] Install Stripe SDK (`stripe`, `@stripe/stripe-js`)
- [ ] Create Stripe account and obtain API keys
- [ ] Define pricing tiers in code:
  ```
  - FREE: 1 venue, basic template, 50 items max
  - STARTER ($9/mo): 3 venues, all templates, 200 items, basic analytics
  - PROFESSIONAL ($29/mo): Unlimited venues, custom branding, advanced analytics, priority support
  - ENTERPRISE ($99/mo): White-label, API access, custom integrations
  ```
- [ ] Create Stripe products and prices in dashboard
- [ ] Build pricing page (`/pricing`)
- [ ] Implement Stripe Checkout flow:
  - [ ] Create checkout session endpoint
  - [ ] Handle successful payment redirect
  - [ ] Handle payment cancellation
- [ ] Set up Stripe webhooks:
  - [ ] `checkout.session.completed`
  - [ ] `customer.subscription.updated`
  - [ ] `customer.subscription.deleted`
  - [ ] `invoice.payment_failed`
- [ ] Create `subscriptions` table in Supabase
- [ ] Add subscription status to user profile
- [ ] Implement feature gating based on tier:
  - [ ] Venue limit enforcement
  - [ ] Item limit per venue
  - [ ] Template access restrictions
  - [ ] Analytics feature restrictions
- [ ] Build subscription management page:
  - [ ] View current plan
  - [ ] Upgrade/downgrade options
  - [ ] Cancel subscription
  - [ ] View billing history
  - [ ] Update payment method
- [ ] Add trial period logic (14 days free)
- [ ] Implement grace period for failed payments

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 6-8 days

---

#### 2.2 Template System Enhancement
**Goal**: Expand template library with premium options

**Micro Tasks**:
- [ ] Design and implement new templates:
  - [ ] **Elegant** (Premium) - Fine dining aesthetic
  - [ ] **Vibrant** (Premium) - Bold colors, modern
  - [ ] **Minimalist** (Premium) - Ultra-clean, typography-focused
  - [ ] **Rustic** (Premium) - Warm, handcrafted feel
  - [ ] **Dark Mode** variants for all templates
- [ ] Create template preview gallery in admin
- [ ] Add template switching with live preview
- [ ] Implement template-specific customization options:
  - [ ] Color scheme picker
  - [ ] Font selection (Google Fonts integration)
  - [ ] Layout options (grid vs list)
  - [ ] Image display preferences
- [ ] Add "Pro" badge to premium templates
- [ ] Lock premium templates behind subscription tiers
- [ ] Create template marketplace page (future: allow custom templates)

**Dependencies**: 2.1 Subscription System  
**Estimated Time**: 5-6 days

---

### **Phase 3: Enhanced Features** 🟢 MEDIUM PRIORITY

#### 3.1 Advanced Menu Management
**Goal**: Improve menu editing experience and capabilities

**Micro Tasks**:
- [ ] Add drag-and-drop reordering:
  - [ ] Install `@dnd-kit/core` and `@dnd-kit/sortable`
  - [ ] Implement category reordering
  - [ ] Implement item reordering within categories
  - [ ] Save order to database
- [ ] Bulk operations:
  - [ ] Select multiple items (checkboxes)
  - [ ] Bulk delete
  - [ ] Bulk category change
  - [ ] Bulk price adjustment (% or fixed amount)
  - [ ] Bulk mark as sold out/available
- [ ] Image upload and management:
  - [ ] Integrate Supabase Storage for images
  - [ ] Image upload component with preview
  - [ ] Image compression before upload
  - [ ] Image cropping/editing tool
  - [ ] Image gallery for reuse
- [ ] Menu item variants/modifiers:
  - [ ] Size options (Small, Medium, Large)
  - [ ] Add-ons with prices
  - [ ] Customization options
- [ ] Duplicate menu items/categories
- [ ] Import/export menu data (CSV/JSON)
- [ ] Menu versioning and history
- [ ] Schedule items (available only at certain times)

**Dependencies**: 1.1 Supabase Integration  
**Estimated Time**: 7-9 days

---

#### 3.2 Advanced Analytics Dashboard
**Goal**: Provide actionable insights to venue owners

**Micro Tasks**:
- [ ] Install charting library (`recharts` or `chart.js`)
- [ ] Expand analytics data collection:
  - [ ] Track unique visitors (session-based)
  - [ ] Time spent on menu
  - [ ] Category view counts
  - [ ] Search queries (if search added)
  - [ ] Device type (mobile/desktop)
  - [ ] Geographic data (country/city)
- [ ] Build analytics visualizations:
  - [ ] Menu views over time (line chart)
  - [ ] Popular items (bar chart)
  - [ ] Category performance (pie chart)
  - [ ] Peak viewing hours heatmap
  - [ ] Conversion funnel (views → clicks)
- [ ] Add date range selector
- [ ] Export analytics reports (PDF/CSV)
- [ ] Email weekly/monthly reports
- [ ] Set up analytics goals and alerts
- [ ] A/B testing framework for templates

**Dependencies**: 1.1 Supabase Integration, 2.1 Subscription System (tier-gated)  
**Estimated Time**: 6-8 days

---

#### 3.3 Customer-Facing Enhancements
**Goal**: Improve the public menu experience

**Micro Tasks**:
- [ ] Add search functionality:
  - [ ] Search bar component
  - [ ] Real-time search with debouncing
  - [ ] Highlight search results
  - [ ] Search analytics tracking
- [ ] Add filtering options:
  - [ ] Dietary filters (Vegan, Gluten-Free, etc.)
  - [ ] Price range filter
  - [ ] Availability filter (hide sold out)
- [ ] Implement favorites/wishlist:
  - [ ] Local storage for guest users
  - [ ] Persistent for logged-in customers
- [ ] Add item detail modal:
  - [ ] Full description
  - [ ] Allergen information
  - [ ] Nutritional info
  - [ ] Multiple images gallery
- [ ] Social sharing:
  - [ ] Share menu link
  - [ ] Share individual items
  - [ ] Open Graph meta tags
- [ ] Multi-language support:
  - [ ] i18n setup (`next-intl`)
  - [ ] Language switcher
  - [ ] Translate menu items
- [ ] Accessibility improvements:
  - [ ] ARIA labels
  - [ ] Keyboard navigation
  - [ ] Screen reader optimization
  - [ ] High contrast mode

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 5-7 days

---

### **Phase 4: Business Features** 🔵 LOWER PRIORITY

#### 4.1 QR Code Enhancements
**Goal**: Advanced QR code features for marketing

**Micro Tasks**:
- [ ] QR code analytics:
  - [ ] Track scans by location
  - [ ] Track scans by time
  - [ ] Unique vs returning visitors
- [ ] Dynamic QR codes (redirect to different menus)
- [ ] QR code with logo/branding
- [ ] Multiple QR code formats (PNG, SVG, PDF)
- [ ] Print-ready QR code templates:
  - [ ] Table tents
  - [ ] Posters
  - [ ] Business cards
- [ ] Batch QR code generation (for multiple tables)
- [ ] QR code expiration dates
- [ ] Password-protected menus via QR

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 3-4 days

---

#### 4.2 Ordering Integration (Future)
**Goal**: Enable online ordering capabilities

**Micro Tasks**:
- [ ] Add "Order Now" button toggle in settings
- [ ] Shopping cart functionality
- [ ] Checkout flow
- [ ] Payment gateway integration (Stripe, Square)
- [ ] Order management dashboard
- [ ] Kitchen display system (KDS)
- [ ] Order status tracking
- [ ] Customer notifications (SMS/Email)
- [ ] Delivery/pickup options
- [ ] Integration with delivery platforms

**Dependencies**: All Phase 1-3 features  
**Estimated Time**: 15-20 days

---

#### 4.3 Team & Permissions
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

#### 4.4 Marketing & SEO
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
  - [ ] Mailchimp/SendGrid integration
- [ ] Social media integration:
  - [ ] Auto-post new items
  - [ ] Instagram feed embed
- [ ] Referral program:
  - [ ] Referral links
  - [ ] Rewards tracking
  - [ ] Discount codes

**Dependencies**: 1.2 Multi-Venue Architecture  
**Estimated Time**: 5-6 days

---

### **Phase 5: Platform Maturity** 🟣 NICE-TO-HAVE

#### 5.1 Mobile App
**Goal**: Native mobile experience for venue owners

**Micro Tasks**:
- [ ] Set up React Native project
- [ ] Implement authentication
- [ ] Build menu management screens
- [ ] Push notifications for orders/analytics
- [ ] Offline mode support
- [ ] App Store & Play Store submission

**Dependencies**: All core features complete  
**Estimated Time**: 20-25 days

---

#### 5.2 API & Integrations
**Goal**: Allow third-party integrations

**Micro Tasks**:
- [ ] Design RESTful API
- [ ] API authentication (JWT tokens)
- [ ] Rate limiting
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Webhooks for events
- [ ] Zapier integration
- [ ] POS system integrations
- [ ] Inventory management sync

**Dependencies**: 2.1 Subscription System (Enterprise tier)  
**Estimated Time**: 8-10 days

---

#### 5.3 White-Label Solution
**Goal**: Allow enterprises to rebrand the platform

**Micro Tasks**:
- [ ] Custom domain support
- [ ] Custom branding (logo, colors)
- [ ] Remove "Powered by RoastM3" footer
- [ ] Custom email templates
- [ ] Dedicated support channel
- [ ] SLA guarantees

**Dependencies**: 2.1 Subscription System (Enterprise tier)  
**Estimated Time**: 6-8 days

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
- Image support for menu items
- Currency customization
- LocalStorage-based data persistence

### 🚧 Partially Implemented
- Templates (only 3 basic ones)
- Analytics (basic metrics only)

### ❌ Not Implemented
- User authentication
- Multi-tenancy
- Database persistence
- Subscription/payment system
- Advanced analytics
- Team collaboration
- Ordering system
- Mobile app
- API access

---

## 🎯 Success Metrics

### Launch Metrics (3 months)
- 100 registered venues
- 50 paying subscribers
- 10,000+ menu views
- 90% uptime SLA

### Growth Metrics (12 months)
- 1,000 registered venues
- 500 paying subscribers ($15K MRR)
- 500,000+ menu views
- <5% churn rate
- 4.5+ star rating

---

## 🛠 Tech Stack Decisions

### Current
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **QR Codes**: qrcode.react

### To Add
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Payments**: Stripe
- **Analytics**: Mixpanel or PostHog
- **Email**: Resend or SendGrid
- **Monitoring**: Sentry
- **Hosting**: Vercel

---

## 📝 Notes & Considerations

1. **Data Migration**: Plan migration path from localStorage to Supabase for existing users
2. **Pricing Strategy**: Consider geographic pricing (lower prices for developing markets)
3. **Compliance**: Ensure GDPR, CCPA compliance for user data
4. **Performance**: Implement caching strategy (Redis) for high-traffic venues
5. **Scalability**: Plan for database sharding if single venue exceeds 10K items
6. **Support**: Set up help desk (Intercom or Crisp) before launch
7. **Legal**: Terms of Service, Privacy Policy, Cookie Policy
8. **Backups**: Automated daily backups with point-in-time recovery
9. **Testing**: Set up E2E tests (Playwright) for critical flows
10. **Documentation**: Create user guides and video tutorials

---

## 🚀 Immediate Next Steps (Sprint 1)

1. Set up Supabase project and database schema
2. Implement authentication flows
3. Migrate store.ts to Supabase client
4. Create venue selection/management UI
5. Update routing for multi-tenant URLs
6. Deploy to staging environment
7. Write migration script for test data

**Sprint Duration**: 2 weeks  
**Team Size**: 1-2 developers
