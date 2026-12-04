import React from 'react';

export default function EnquiryTable({ enquiries }) {
  if (!enquiries || enquiries.length === 0) {
    return (
      <div className="feature-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
        <h4 style={{ marginBottom: '0.4rem' }}>No Enquiries Recorded Yet</h4>
        <p style={{ fontSize: '0.93rem', color: 'var(--color-muted)' }}>
          Submissions made via the public Admissions or Contact forms will appear
          here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="enquiry-table-wrap">
      <table className="enquiry-table">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Type</th>
            <th>Parent / Sender</th>
            <th>Student / Subject</th>
            <th>Programme</th>
            <th>Contact</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((item) => (
            <tr key={item.id}>
              <td style={{ fontWeight: 600 }}>{item.id}</td>
              <td>{item.type}</td>
              <td>{item.parentName}</td>
              <td>{item.studentName}</td>
              <td>{item.programme}</td>
              <td>
                <div>{item.phone}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  {item.email}
                </div>
              </td>
              <td>{item.createdAt}</td>
              <td>
                <span className="status-badge">{item.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
