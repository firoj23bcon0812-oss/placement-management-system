import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Campus Placements, <span>Made Simple</span></h1>
        <p>One place for students, the placement cell and companies. No more spreadsheets, emails or phone calls.</p>
        <div className="row center">
          <Link href="/jobs" className="btn">Browse Jobs</Link>
          <Link href="/register" className="btn btn-outline">Create Account</Link>
        </div>
      </section>
      <section className="grid3">
        <div className="card"><h3>👨‍🎓 Students</h3><p>Sign up, browse jobs, apply in one click and track every application.</p></div>
        <div className="card"><h3>🏫 Placement Cell</h3><p>Post and delete jobs, see all applicants, update status and view totals.</p></div>
        <div className="card"><h3>🏢 Companies</h3><p>Post jobs and manage the applicants who applied to them.</p></div>
      </section>
    </>
  );
}
