import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';

// One sign-in for the internal app, the client portal and the configurator account (hosted by the website, accounts in the Client Hub).
// Each screen is a controlled form: the app wires onSubmit to its auth. Errors say what to do next and never reveal whether an email exists.
function Shell({ title, description, error, children, footer }) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader><CardTitle>{title}</CardTitle>{description && <CardDescription>{description}</CardDescription>}</CardHeader>
      <CardContent className="grid gap-4">
        {error && <Alert variant="danger" title={error.title}>{error.body}</Alert>}
        {children}
      </CardContent>
      {footer && <CardFooter className="flex-col items-start gap-2 text-sm text-muted-foreground">{footer}</CardFooter>}
    </Card>
  );
}

export function SignInCard({ onSubmit, onForgot, loading, error, fieldErrors = {}, className }) {
  const [email, setEmail] = React.useState(''); const [password, setPassword] = React.useState(''); const [remember, setRemember] = React.useState(false);
  return (
    <form className={className} noValidate onSubmit={(e) => { e.preventDefault(); onSubmit?.({ email, password, remember }); }}>
      <Shell title="Sign in" description="Use the email your TFRS account was created with." error={error}
        footer={<button type="button" onClick={onForgot} className="rounded text-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">Forgot your password?</button>}>
        <Field label="Email" required error={fieldErrors.email}><Input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="Password" required error={fieldErrors.password}><Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        <div className="flex items-center gap-2"><Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(!!v)} /><Label htmlFor="remember" className="font-normal">Keep me signed in on this device</Label></div>
        <Button type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
      </Shell>
    </form>
  );
}

export function MfaCard({ onSubmit, onResend, loading, error, fieldErrors = {}, className }) {
  const [code, setCode] = React.useState('');
  return (
    <form className={className} noValidate onSubmit={(e) => { e.preventDefault(); onSubmit?.({ code }); }}>
      <Shell title="Check your email for a code" description="Enter the 6-digit code we just sent. It works for 10 minutes." error={error}
        footer={<button type="button" onClick={onResend} className="rounded text-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">Send a new code</button>}>
        <Field label="6-digit code" required error={fieldErrors.code}><Input inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="font-mono tracking-[0.4em]" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} /></Field>
        <Button type="submit" disabled={loading || code.length < 6}>{loading ? 'Checking…' : 'Verify and continue'}</Button>
      </Shell>
    </form>
  );
}

export function ResetPasswordCard({ onSubmit, loading, sent, className }) {
  const [email, setEmail] = React.useState('');
  return (
    <form className={className} noValidate onSubmit={(e) => { e.preventDefault(); onSubmit?.({ email }); }}>
      <Shell title="Reset your password" description={sent ? undefined : 'Enter your email and we will send a link.'}>
        {sent ? <Alert variant="success" title="Check your email">If an account exists for that address, a reset link is on its way.</Alert> : (<>
          <Field label="Email" required><Input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Button type="submit" disabled={loading || !email}>{loading ? 'Sending…' : 'Send reset link'}</Button></>)}
      </Shell>
    </form>
  );
}
