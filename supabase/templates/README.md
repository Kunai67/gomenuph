# Supabase Email Templates

Custom email templates for Roast Menu authentication flows.

## Templates

### 1. **confirmation.html** - Email Confirmation
- **Purpose**: Confirm user's email address after signing up
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "Confirm Your Email Address - Roast Menu"

### 2. **invite.html** - User Invitation
- **Purpose**: Invite new users who don't have an account yet
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "You've Been Invited to Roast Menu"

### 3. **magic_link.html** - Magic Link Sign In
- **Purpose**: Passwordless sign-in via one-time link
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "Your Magic Link - Roast Menu"
- **Expiry**: 1 hour

### 4. **email_change.html** - Email Change Confirmation
- **Purpose**: Verify new email address when user changes it
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "Confirm Your New Email Address - Roast Menu"

### 5. **recovery.html** - Password Reset
- **Purpose**: Allow users to reset forgotten passwords
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "Reset Your Password - Roast Menu"
- **Expiry**: 1 hour

### 6. **reauthentication.html** - Reauthentication
- **Purpose**: Verify identity before sensitive actions
- **Variables**: `{{ .ConfirmationURL }}`
- **Subject**: "Reauthentication Required - Roast Menu"
- **Expiry**: 15 minutes

## Design Features

- **Responsive**: Mobile-friendly design that works on all devices
- **Branded**: Uses Roast Menu branding with gradient header
- **Accessible**: Clear hierarchy and readable typography
- **Secure**: Security notices for sensitive actions
- **Modern**: Clean, professional design with rounded corners and shadows

## Color Scheme

- **Primary Dark**: `#0a0a0a`
- **Secondary Dark**: `#171717`
- **Text**: `#525252`
- **Background**: `#ffffff`
- **Accent**: Contextual (yellow for warnings, blue for info, red for alerts)

## Testing

To test these templates locally:

1. Start Supabase: `supabase start`
2. Access Inbucket at: `http://localhost:54324`
3. Trigger auth flows (signup, password reset, etc.)
4. View emails in Inbucket interface

## Customization

To customize templates:

1. Edit HTML files in `supabase/templates/`
2. Update subjects in `supabase/config.toml`
3. Restart Supabase: `supabase stop && supabase start`

## Variables Available

All templates have access to:
- `{{ .ConfirmationURL }}` - The action URL (confirmation, reset, etc.)
- `{{ .Token }}` - The token (if applicable)
- `{{ .TokenHash }}` - The token hash (if applicable)
- `{{ .SiteURL }}` - Your site URL from config

## Production Deployment

When deploying to production:

1. Configure SMTP in `supabase/config.toml`:
   ```toml
   [auth.email.smtp]
   enabled = true
   host = "smtp.sendgrid.net"
   port = 587
   user = "apikey"
   pass = "env(SENDGRID_API_KEY)"
   admin_email = "noreply@roastmenu.com"
   sender_name = "Roast Menu"
   ```

2. Push templates to production:
   ```bash
   supabase db push
   ```

3. Update site_url in production dashboard to match your domain
