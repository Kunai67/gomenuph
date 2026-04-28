# Blog Admin Security Configuration

## Overview
The blog admin interface and management APIs are protected by authentication middleware to prevent unauthorized access in production.

## Security Implementation

### 1. Middleware Protection
**File**: `/middleware.ts`

The middleware intercepts requests to:
- `/admin/blog/*` - All admin blog pages
- `/api/blog/*` - Blog CRUD API endpoints (POST, PUT, DELETE)
- `/api/upload-blog-image` - Image upload endpoint

**Behavior**:
- **Authenticated users**: Access granted
- **Unauthenticated users**:
  - Admin pages → Redirect to `/auth/login` with return URL
  - API routes → Return 401 Unauthorized JSON response

### 2. Protected Routes

#### Admin Pages (Require Authentication)
- `/admin/blog` - List all blog posts
- `/admin/blog/new` - Create new post
- `/admin/blog/[id]` - Edit existing post

#### API Endpoints (Require Authentication)
- `POST /api/blog` - Create blog post
- `PUT /api/blog/[id]` - Update blog post
- `DELETE /api/blog/[id]` - Delete blog post
- `POST /api/upload-blog-image` - Upload blog image

#### Public Routes (No Authentication Required)
- `GET /api/blog` - List published posts (public)
- `GET /api/blog/[id]` - Get single post (public if published)
- `/blog` - Blog listing page
- `/blog/[slug]` - Blog post detail page

### 3. Database Security (RLS)

The `blog_posts` table has Row Level Security policies:

```sql
-- Public can view published posts
create policy "Blog posts are viewable by everyone"
  on public.blog_posts for select
  using (published = true);

-- Authenticated users can create posts
create policy "Authenticated users can create blog posts"
  on public.blog_posts for insert
  to authenticated
  with check (true);

-- Users can update their own posts
create policy "Users can update their own blog posts"
  on public.blog_posts for update
  to authenticated
  using (auth.uid() = author_id);

-- Users can delete their own posts
create policy "Users can delete their own blog posts"
  on public.blog_posts for delete
  to authenticated
  using (auth.uid() = author_id);
```

### 4. API Route Security

Each API endpoint also validates authentication:

```typescript
const {
  data: { user },
} = await supabase.auth.getUser()

if (!user) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
}
```

This provides **defense in depth** - even if middleware is bypassed, the API will reject unauthorized requests.

## How It Works

### For Admin Pages
1. User navigates to `/admin/blog`
2. Middleware checks authentication
3. If not logged in → Redirect to `/auth/login?redirect=/admin/blog`
4. User logs in → Redirected back to original page
5. If logged in → Page loads normally

### For API Requests
1. Frontend makes request to `/api/blog`
2. Middleware checks authentication
3. If not logged in → Return `401 Unauthorized`
4. Frontend shows error message
5. If logged in → Request proceeds to API handler
6. API handler double-checks authentication
7. Database RLS verifies user owns the post (for updates/deletes)

## Testing Security

### Test Unauthorized Access
```bash
# Try to create a post without authentication
curl -X POST http://localhost:3000/api/blog \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","slug":"test","content":"Test"}'

# Expected: 401 Unauthorized
```

### Test Authorized Access
1. Log in to the application
2. Navigate to `/admin/blog`
3. Create a new post
4. Verify it appears in the list

### Test RLS Policies
1. Create a post as User A
2. Log in as User B
3. Try to edit User A's post
4. Expected: Update fails (RLS blocks it)

## Production Deployment

### Environment Variables Required
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Build Process
```bash
npm run build
```

The middleware is automatically included in the production build and will protect routes in production.

### Verification Checklist
- [ ] Middleware file exists at `/middleware.ts`
- [ ] Environment variables are set
- [ ] RLS policies are enabled on `blog_posts` table
- [ ] Test unauthorized access returns 401
- [ ] Test authorized access works correctly
- [ ] Admin pages redirect to login when not authenticated

## Additional Security Recommendations

### 1. Role-Based Access Control (Future Enhancement)
Add a `roles` table to restrict blog management to specific users:

```sql
create table user_roles (
  user_id uuid references auth.users(id),
  role text check (role in ('admin', 'editor', 'viewer')),
  primary key (user_id, role)
);
```

Update middleware to check roles:
```typescript
const { data: roles } = await supabase
  .from('user_roles')
  .select('role')
  .eq('user_id', user.id)

if (!roles?.some(r => ['admin', 'editor'].includes(r.role))) {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}
```

### 2. Rate Limiting
Add rate limiting to prevent abuse:

```typescript
// Use a package like 'express-rate-limit' or implement custom logic
const rateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
}
```

### 3. CSRF Protection
Next.js provides built-in CSRF protection for API routes. Ensure you're using the built-in `fetch` or proper headers.

### 4. Content Security Policy
Add CSP headers in `next.config.ts`:

```typescript
async headers() {
  return [
    {
      source: '/admin/:path*',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline';"
        }
      ]
    }
  ]
}
```

### 5. Audit Logging
Track all blog management actions:

```sql
create table blog_audit_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  action text, -- 'create', 'update', 'delete'
  post_id uuid references blog_posts(id),
  changes jsonb,
  created_at timestamp with time zone default now()
);
```

## Troubleshooting

### Issue: Middleware not running
- Check that `middleware.ts` is in the root directory (not `/app`)
- Verify the `matcher` config includes your routes
- Check browser console for errors

### Issue: Still getting 401 after login
- Clear cookies and try again
- Check that Supabase session is being set correctly
- Verify environment variables are correct

### Issue: Can't access admin pages
- Ensure you're logged in
- Check that your user exists in the `auth.users` table
- Verify middleware is not blocking all requests

## Summary

✅ **Blog admin pages are protected by authentication**
✅ **API endpoints require valid user session**
✅ **Database has RLS policies for additional security**
✅ **Middleware provides first line of defense**
✅ **API handlers provide second line of defense**
✅ **Database RLS provides third line of defense**

The blog management system uses **defense in depth** with three layers of security, making it safe for production deployment.
