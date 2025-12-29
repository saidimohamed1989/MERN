import './manageusers.css';
import { useEffect, useState } from 'react';
import api from '../../api/axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const [detailsUser, setDetailsUser] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [detailsForm, setDetailsForm] = useState({ name: '', email: '', roleTitre: '' });
  const [detailsSaving, setDetailsSaving] = useState(false);
  const [detailsFile, setDetailsFile] = useState(null);
  const [search, setSearch] = useState('');
  

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/users');
      setUsers(res.data.users || res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((u) => (u._id || u.id) !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const viewDetails = async (id) => {
    setDetailsLoading(true);
    setDetailsError(null);
    try {
      const res = await api.get(`/users/${id}`);
      const u = res.data.user || res.data;
      setDetailsUser(u);
        setDetailsForm({ name: u.userName || u.name || '', email: u.email || '', roleTitre: u.role?.titre || '', phone: u.phone || '' });
      setDetailsFile(null);
      setIsEditingDetails(false);
    } catch (err) {
      setDetailsError(err.response?.data?.errors?.[0]?.message || err.message || 'Failed to load details');
      setDetailsUser(null);
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetails = () => setDetailsUser(null);

  const startEditDetails = () => setIsEditingDetails(true);
  const cancelEditDetails = () => {
    setIsEditingDetails(false);
    if (detailsUser) setDetailsForm({ name: detailsUser.userName || detailsUser.name || '', email: detailsUser.email || '', roleTitre: detailsUser.role?.titre || '' });
  };

  const saveDetails = async () => {
    if (!detailsUser) return;
    setDetailsSaving(true);
    try {
      const id = detailsUser._id || detailsUser.id;
      let res;
      // if a new file is selected, use FormData
      if (detailsFile) {
        const form = new FormData();
        form.append('name', detailsForm.name);
        form.append('email', detailsForm.email);
        form.append('roleTitre', detailsForm.roleTitre);
        form.append('phone', detailsForm.phone || '');
        form.append('profilePic', detailsFile);
        res = await api.put(`/users/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        const payload = { name: detailsForm.name, email: detailsForm.email, roleTitre: detailsForm.roleTitre, phone: detailsForm.phone };
        res = await api.put(`/users/${id}`, payload);
      }
      const updated = res.data.user || res.data;
      // update local lists
      setUsers((prev) => prev.map((u) => ((u._id || u.id) === id ? updated : u)));
      setDetailsUser(updated);
      setIsEditingDetails(false);
    } catch (err) {
      alert(err.response?.data?.errors?.[0]?.message || err.message || 'Save failed');
    } finally {
      setDetailsSaving(false);
    }
  };

  

  const filteredUsers = users.filter((u) => {
    const q = (search || '').toString().trim().toLowerCase();
    if (!q) return true;
    const name = (u.userName || u.name || '').toString().toLowerCase();
    const email = (u.email || '').toString().toLowerCase();
    const role = (u.role?.titre || u.role || '').toString().toLowerCase();
    const phone = (u.phone || '').toString().toLowerCase();
    return name.includes(q) || email.includes(q) || role.includes(q) || phone.includes(q);
  });

  return (
    <div className="manage-users">
      <div className="mu-header">
        <h3>Manage Users</h3>
        <div className="mu-actions">
          <input
            className="mu-search"
            placeholder="Recherche..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>


      {loading && <div>Loading users...</div>}
      {error && <div className="text-danger">{error}</div>}

      <div className="mu-table">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u, idx) => {
              const id = u._id || u.id || idx;
              return (
                <tr key={id}>
                  <td>{idx + 1}</td>
                  <td>{u.userName || u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role?.titre || u.role || '—'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-info" onClick={() => viewDetails(id)}>Details</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {detailsUser && (
        <div className="mu-modal">
          <div className="mu-modal-backdrop" onClick={closeDetails} />
          <div className="mu-modal-content">
            <button className="mu-modal-close btn btn-sm" onClick={closeDetails}>Close</button>
            {detailsLoading ? (
              <div>Loading details...</div>
            ) : detailsError ? (
              <div className="text-danger">{detailsError}</div>
            ) : (
              <div className="mu-details">
                {detailsUser.profilePic && (
                  <img src={detailsUser.profilePic} alt="profile" style={{width:120,height:120,objectFit:'cover',borderRadius:8,marginBottom:8}} />
                )}
                {isEditingDetails ? (
                  <div className="mu-edit-form">
                    <label>Name</label>
                    <input value={detailsForm.name} onChange={(e) => setDetailsForm(prev => ({ ...prev, name: e.target.value }))} />
                    <label>Email</label>
                    <input value={detailsForm.email} onChange={(e) => setDetailsForm(prev => ({ ...prev, email: e.target.value }))} />
                    <label>Phone</label>
                    <input value={detailsForm.phone || ''} onChange={(e) => setDetailsForm(prev => ({ ...prev, phone: e.target.value }))} />
                    <label>Role (titre)</label>
                    <input value={detailsForm.roleTitre} onChange={(e) => setDetailsForm(prev => ({ ...prev, roleTitre: e.target.value }))} />
                    <label>Profile picture</label>
                    <input type="file" accept="image/*" onChange={(e) => setDetailsFile(e.target.files[0] || null)} />
                    <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm btn-primary" onClick={saveDetails} disabled={detailsSaving}>{detailsSaving ? 'Saving...' : 'Save'}</button>
                      <button className="btn btn-sm btn-outline-secondary" onClick={cancelEditDetails} disabled={detailsSaving}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p><strong>Name:</strong> {detailsUser.userName || detailsUser.name}</p>
                    <p><strong>Email:</strong> {detailsUser.email}</p>
                    <p><strong>Phone:</strong> {detailsUser.phone || '—'}</p>
                    <p><strong>Role:</strong> {detailsUser.role?.titre || detailsUser.role || '—'}</p>
                    <p><strong>Created:</strong> {detailsUser.createdAt ? new Date(detailsUser.createdAt).toLocaleString() : '—'}</p>
                    <div style={{ marginTop: 8 }}>
                      <button className="btn btn-sm btn-outline-secondary" onClick={startEditDetails}>Edit</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}



    </div>
  );
};

export default ManageUsers;
