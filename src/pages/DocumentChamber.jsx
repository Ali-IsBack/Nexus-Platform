// ============================================================
// NEXUS PLATFORM — DocumentChamber.jsx
// Milestone 4: Document Processing Chamber
// npm install react-pdf signature_pad
// ============================================================

import { useState, useRef, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import SignaturePad from "signature_pad";
import AppShell from "../components/AppShell";

// Required for react-pdf worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

// ── Seed documents ────────────────────────────────────────────
const SEED_DOCS = [
  { id: "d1", name: "Series A Term Sheet.pdf",   status: "In Review", size: "245 KB", date: "May 1, 2026",  url: null },
  { id: "d2", name: "NDA Agreement.pdf",          status: "Signed",    size: "128 KB", date: "Apr 28, 2026", url: null },
  { id: "d3", name: "Product Roadmap Q2.pdf",     status: "Draft",     size: "512 KB", date: "Apr 25, 2026", url: null },
];

const STATUS_STYLES = {
  "Draft":     { bg: "rgba(245,158,11,0.12)",  color: "#f59e0b", border: "rgba(245,158,11,0.3)"  },
  "In Review": { bg: "rgba(99,102,241,0.12)",  color: "#6366f1", border: "rgba(99,102,241,0.3)"  },
  "Signed":    { bg: "rgba(16,185,129,0.12)",  color: "#10b981", border: "rgba(16,185,129,0.3)"  },
};

export default function DocumentChamber() {
  const [docs,         setDocs]         = useState(SEED_DOCS);
  const [selected,     setSelected]     = useState(null);   // doc being previewed
  const [sigModal,     setSigModal]     = useState(false);  // signature modal
  const [uploadModal,  setUploadModal]  = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sigPad,       setSigPad]       = useState(null);
  const canvasRef = useRef(null);

  // ── Init signature pad when modal opens ──────────────────
  useEffect(() => {
    if (sigModal && canvasRef.current) {
      const pad = new SignaturePad(canvasRef.current, {
        backgroundColor: "rgba(30,41,59,1)",
        penColor: "#f1f5f9"
      });
      setSigPad(pad);
      return () => pad.off();
    }
  }, [sigModal]);

  // ── Upload handler ───────────────────────────────────────
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setDocs((prev) => [{
      id: Date.now().toString(),
      name: file.name,
      status: "Draft",
      size: (file.size / 1024).toFixed(0) + " KB",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      url
    }, ...prev]);
    setUploadModal(false);
  };

  // ── Save signature ───────────────────────────────────────
  const saveSignature = () => {
    if (!sigPad || sigPad.isEmpty()) return;
    setDocs((prev) => prev.map(d => d.id === selected?.id ? { ...d, status: "Signed" } : d));
    setSigModal(false);
  };

  // ── Change status ────────────────────────────────────────
  const changeStatus = (id, status) => {
    setDocs((prev) => prev.map(d => d.id === id ? { ...d, status } : d));
  };

  // ── Delete doc ───────────────────────────────────────────
  const deleteDoc = (id) => {
    setDocs((prev) => prev.filter(d => d.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const filtered = filterStatus === "All" ? docs : docs.filter(d => d.status === filterStatus);

  return (
    <AppShell title="Document Chamber">
      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h2>Document Chamber</h2>
          <p>Upload, preview, and sign deals & contracts.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setUploadModal(true)}>
          + Upload Document
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: selected ? "1fr 420px" : "1fr", gap: 20 }}>

        {/* ── Document List ── */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 4, padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
            {["All", "Draft", "In Review", "Signed"].map(s => (
              <button
                key={s}
                className="btn btn-sm"
                style={{
                  background: filterStatus === s ? "var(--accent)" : "var(--surface2)",
                  color:      filterStatus === s ? "white" : "var(--text-secondary)",
                  border:     "1px solid " + (filterStatus === s ? "var(--accent)" : "var(--border)")
                }}
                onClick={() => setFilterStatus(s)}
              >
                {s}
              </button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--text-muted)", alignSelf: "center" }}>
              {filtered.length} document{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Table */}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Size</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr><td colSpan={5} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>No documents found</td></tr>
                )}
                {filtered.map(doc => {
                  const st = STATUS_STYLES[doc.status];
                  return (
                    <tr key={doc.id} style={{ cursor: "pointer" }} onClick={() => setSelected(doc)}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: "1.1rem" }}>📄</span>
                          <span style={{ fontWeight: 500, color: "var(--text-primary)", fontSize: "0.875rem" }}>{doc.name}</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 99, fontSize: "0.7rem", fontWeight: 600, background: st.bg, color: st.color, border: "1px solid " + st.border }}>
                          {doc.status}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.8rem" }}>{doc.size}</td>
                      <td style={{ fontSize: "0.8rem" }}>{doc.date}</td>
                      <td onClick={e => e.stopPropagation()}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <select
                            className="form-control"
                            style={{ padding: "4px 6px", fontSize: "0.72rem", width: "auto" }}
                            value={doc.status}
                            onChange={e => changeStatus(doc.id, e.target.value)}
                          >
                            <option>Draft</option>
                            <option>In Review</option>
                            <option>Signed</option>
                          </select>
                          {doc.status !== "Signed" && (
                            <button className="btn btn-sm btn-primary"
                              onClick={() => { setSelected(doc); setSigModal(true); }}>
                              ✍️ Sign
                            </button>
                          )}
                          <button className="btn btn-sm btn-danger" onClick={() => deleteDoc(doc.id)}>✕</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── PDF Preview panel ── */}
        {selected && (
          <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--text-primary)" }}>
                📄 {selected.name}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {selected.status !== "Signed" && (
                  <button className="btn btn-sm btn-primary" onClick={() => setSigModal(true)}>✍️ Sign</button>
                )}
                <button className="btn btn-sm btn-secondary" onClick={() => setSelected(null)}>✕</button>
              </div>
            </div>

            <div style={{ flex: 1, overflow: "auto", background: "#111", display: "flex", justifyContent: "center", padding: 16 }}>
              {selected.url ? (
                <Document file={selected.url} onLoadError={() => {}}>
                  <Page pageNumber={1} width={360} />
                </Document>
              ) : (
                /* No real PDF — show mock preview */
                <div style={{ width: "100%", background: "white", borderRadius: 8, padding: 40, color: "#333", minHeight: 400 }}>
                  <div style={{ textAlign: "center", marginBottom: 20, fontWeight: 700, fontSize: "1.1rem" }}>{selected.name}</div>
                  <div style={{ height: 2, background: "#eee", marginBottom: 16 }} />
                  {[...Array(12)].map((_, i) => (
                    <div key={i} style={{ height: 10, background: "#f0f0f0", borderRadius: 4, marginBottom: 10, width: i % 3 === 0 ? "60%" : "100%" }} />
                  ))}
                  <div style={{ textAlign: "center", marginTop: 40, color: "#999", fontSize: "0.8rem" }}>
                    Upload a real PDF to preview it here
                  </div>
                </div>
              )}
            </div>

            {/* Status footer */}
            <div style={{ padding: "10px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Status:</span>
              {(() => { const st = STATUS_STYLES[selected.status]; return (
                <span style={{ padding: "2px 10px", borderRadius: 99, fontSize: "0.7rem", fontWeight: 600, background: st.bg, color: st.color, border: "1px solid " + st.border }}>
                  {selected.status}
                </span>
              );})()}
            </div>
          </div>
        )}
      </div>

      {/* ── Upload Modal ── */}
      {uploadModal && (
        <div className="modal-overlay" onClick={() => setUploadModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Upload Document</span>
              <button className="modal-close" onClick={() => setUploadModal(false)}>✕</button>
            </div>
            <div style={{
              border: "2px dashed var(--border)", borderRadius: 12,
              padding: 40, textAlign: "center", cursor: "pointer",
              transition: "border-color 0.2s"
            }}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); handleUpload({ target: { files: e.dataTransfer.files } }); }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📂</div>
              <p style={{ marginBottom: 16 }}>Drag & drop a PDF or DOC file here</p>
              <label className="btn btn-secondary" style={{ cursor: "pointer" }}>
                Browse Files
                <input type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={handleUpload} />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ── Signature Modal ── */}
      {sigModal && (
        <div className="modal-overlay" onClick={() => setSigModal(false)}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">✍️ E-Signature</span>
              <button className="modal-close" onClick={() => setSigModal(false)}>✕</button>
            </div>

            <p style={{ marginBottom: 12, fontSize: "0.85rem" }}>
              Sign below for: <strong style={{ color: "var(--text-primary)" }}>{selected?.name}</strong>
            </p>

            <div style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", marginBottom: 16 }}>
              <canvas
                ref={canvasRef}
                width={460}
                height={160}
                style={{ display: "block", width: "100%", background: "var(--surface2)", cursor: "crosshair" }}
              />
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 16 }}>
              Draw your signature above using your mouse or touch.
            </div>

            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => sigPad?.clear()}>Clear</button>
              <button className="btn btn-secondary" onClick={() => setSigModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveSignature}>✅ Save & Sign</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}