import React from "react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <main className="container app-panel">
      <div className="panel">
        <header className="panel-header">
          <h1 className="panel-title">Contacts</h1>
          <p className="panel-sub">Manage your contacts with the 4Geeks Playground API</p>
        </header>

        <section className="panel-body">
          <p>
            Use the <Link to="/contacts">Contacts</Link> page to view, add, edit, or delete contacts.
          </p>
          <div className="home-cta">
            <Link className="btn btn-success" to="/contacts/new">Add new contact</Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
