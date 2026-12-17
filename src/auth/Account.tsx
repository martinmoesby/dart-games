import React from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { api, User } from "./api";

interface Props {
  user: User | null;
  setUser: (user: User | null) => void;
}

export function Account({ user, setUser }: Props) {
  const [register, setRegister] = React.useState(false);
  const [email, setEmail] = React.useState(user?.email ?? "");
  const [password, setPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => { setEmail(user?.email ?? ""); }, [user]);

  async function run(action: () => Promise<void>) {
    setError(""); setMessage(""); setBusy(true);
    try { await action(); } catch (e) { setError(e instanceof Error ? e.message : "Request failed."); }
    finally { setBusy(false); }
  }

  return <main className="container text-light py-4" style={{ maxWidth: 600, paddingBottom: "5rem" }}>
    <h1>{user ? "Account" : register ? "Register" : "Login"}</h1>
    {error && <Alert variant="danger" role="alert">{error}</Alert>}
    {message && <Alert variant="success">{message}</Alert>}
    {!user ? <>
      <Form onSubmit={event => {
        event.preventDefault();
        void run(async () => {
          if (register) {
            await api("/account/register", "POST", { email, password });
            setRegister(false); setPassword(""); setMessage("Account created. Please sign in.");
          } else {
            setUser(await api<User>("/account/login", "POST", { email, password }));
            setPassword("");
          }
        });
      }}>
        <Form.Group className="mb-3" controlId="auth-email"><Form.Label>Email</Form.Label><Form.Control type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></Form.Group>
        <Form.Group className="mb-3" controlId="auth-password"><Form.Label>Password</Form.Label><Form.Control type="password" required value={password} onChange={e => setPassword(e.target.value)} autoComplete={register ? "new-password" : "current-password"} /></Form.Group>
        {register && <p>Passwords must be at least 6 characters and include uppercase, lowercase, a number, and a symbol.</p>}
        <Button type="submit" disabled={busy}>{register ? "Register" : "Login"}</Button>{" "}
        <Button variant="link" onClick={() => { setRegister(!register); setError(""); setMessage(""); }}>{register ? "Already registered? Login" : "Create an account"}</Button>
      </Form>
    </> : <>
      <Form className="mb-4" onSubmit={e => { e.preventDefault(); void run(async () => { setUser(await api<User>("/account/me", "PUT", { email })); setMessage("Email updated."); }); }}>
        <Form.Group className="mb-2" controlId="profile-email"><Form.Label>Email</Form.Label><Form.Control type="email" required value={email} onChange={e => setEmail(e.target.value)} /></Form.Group>
        <Button type="submit" disabled={busy}>Update email</Button>
      </Form>
      <Form className="mb-4" onSubmit={e => { e.preventDefault(); void run(async () => { await api("/account/me/password", "POST", { currentPassword: password, newPassword }); setPassword(""); setNewPassword(""); setMessage("Password updated."); }); }}>
        <Form.Group className="mb-2" controlId="current-password"><Form.Label>Current password</Form.Label><Form.Control type="password" required value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" /></Form.Group>
        <Form.Group className="mb-2" controlId="new-password"><Form.Label>New password</Form.Label><Form.Control type="password" required value={newPassword} onChange={e => setNewPassword(e.target.value)} autoComplete="new-password" /></Form.Group>
        <Button type="submit" disabled={busy}>Change password</Button>
      </Form>
      <Button variant="outline-light" disabled={busy} onClick={() => void run(async () => { await api("/account/logout", "POST"); setUser(null); setPassword(""); })}>Logout</Button>{" "}
      <Button variant="outline-danger" disabled={busy || !password} onClick={() => {
        if (window.confirm("Delete your account? You must delete any owned club first.")) void run(async () => {
          await api("/account/me", "DELETE", { password }); setUser(null); setPassword(""); setMessage("Account deleted.");
        });
      }}>Delete account</Button>
      <p className="mt-2">Enter your current password above to delete your account.</p>
    </>}
  </main>;
}
