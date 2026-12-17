import React from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { api, Club, User } from "../../auth/api";

export function Clubs({ user }: { user: User | null }) {
  const [clubs, setClubs] = React.useState<Club[]>([]);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);

  const load = React.useCallback(async () => { setClubs(await api<Club[]>("/clubs")); setLoaded(true); }, []);
  React.useEffect(() => {
    setLoaded(false);
    if (!user) { setClubs([]); return; }
    void load().catch(e => setError(e instanceof Error ? e.message : "Could not load clubs."));
  }, [user, load]);
  async function run(action: () => Promise<unknown>) {
    setBusy(true); setError("");
    try { await action(); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Request failed."); }
    finally { setBusy(false); }
  }

  if (!user) return <main className="container text-light py-4"><h1>Clubs</h1><p>Please login to manage clubs.</p></main>;
  const owned = clubs.find(club => club.ownerId === user.id);
  return <main className="container text-light py-4" style={{ maxWidth: 800, paddingBottom: "5rem" }}>
    <h1>Clubs</h1>
    {error && <Alert variant="danger" role="alert">{error}</Alert>}
    {!loaded && !error && <p>Loading clubs...</p>}
    {loaded && !owned && <Form className="mb-4" onSubmit={e => { e.preventDefault(); void run(async () => { await api("/clubs", "POST", { name }); setName(""); }); }}>
      <Form.Group className="mb-2" controlId="club-name"><Form.Label>New club name</Form.Label><Form.Control required maxLength={150} value={name} onChange={e => setName(e.target.value)} /></Form.Group>
      <Button type="submit" disabled={busy}>Create club</Button>
    </Form>}
    {loaded && clubs.length === 0 && <p>You are not a member of any clubs.</p>}
    {clubs.map(club => <section key={club.id} className="border rounded p-3 mb-3">
      <h2>{club.name}</h2><p>{club.ownerId === user.id ? "Owner" : "Member"}</p>
      <h3>Members</h3>
      <ul>{club.members.map(member => <li key={member.id}>{member.email} ({member.role})
        {club.ownerId === user.id && member.id !== user.id && <>{" "}<Button size="sm" variant="outline-danger" disabled={busy} onClick={() => void run(() => api(`/clubs/${club.id}/members/${encodeURIComponent(member.id)}`, "DELETE"))}>Remove</Button></>}
      </li>)}</ul>
      {club.ownerId === user.id && <>
        <Form className="mb-3" onSubmit={e => { e.preventDefault(); void run(async () => { await api(`/clubs/${club.id}/members`, "POST", { email }); setEmail(""); }); }}>
          <Form.Group className="mb-2" controlId={`member-${club.id}`}><Form.Label>Add registered user by email</Form.Label><Form.Control type="email" required value={email} onChange={e => setEmail(e.target.value)} /></Form.Group>
          <Button type="submit" disabled={busy}>Add member</Button>
        </Form>
        <Form className="mb-3" onSubmit={e => { e.preventDefault(); void run(async () => { await api(`/clubs/${club.id}`, "PUT", { name }); setName(""); }); }}>
          <Form.Group className="mb-2" controlId={`rename-${club.id}`}><Form.Label>Rename club</Form.Label><Form.Control required maxLength={150} value={name} onChange={e => setName(e.target.value)} /></Form.Group>
          <Button type="submit" disabled={busy}>Rename</Button>
        </Form>
        <Button variant="outline-danger" disabled={busy} onClick={() => { if (window.confirm(`Delete ${club.name} and its memberships and lanes?`)) void run(() => api(`/clubs/${club.id}`, "DELETE")); }}>Delete club</Button>
      </>}
    </section>)}
  </main>;
}
