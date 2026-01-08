import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, TrendingUp, TrendingDown, Menu, X } from 'lucide-react';

const initialCustomersData = [
  { id: 1, name: 'Jane Cooper', company: 'Microsoft', phone: '(225) 555-0118', email: 'jane@microsoft.com', country: 'United States', status: 'Active' },
  { id: 2, name: 'Floyd Miles', company: 'Yahoo', phone: '(205) 555-0100', email: 'floyd@yahoo.com', country: 'Kiribati', status: 'Inactive' },
  { id: 3, name: 'Ronald Richards', company: 'Adobe', phone: '(302) 555-0107', email: 'ronald@adobe.com', country: 'Israel', status: 'Inactive' },
  { id: 4, name: 'Marvin McKinney', company: 'Tesla', phone: '(252) 555-0126', email: 'marvin@tesla.com', country: 'Iran', status: 'Active' },
  { id: 5, name: 'Jerome Bell', company: 'Google', phone: '(629) 555-0129', email: 'jerome@google.com', country: 'Reunion', status: 'Active' },
  { id: 6, name: 'Kathryn Murphy', company: 'Microsoft', phone: '(406) 555-0120', email: 'kathryn@microsoft.com', country: 'Curacao', status: 'Active' },
  { id: 7, name: 'Jacob Jones', company: 'Yahoo', phone: '(208) 555-0112', email: 'jacob@yahoo.com', country: 'Brazil', status: 'Active' },
  { id: 8, name: 'Kristin Watson', company: 'Facebook', phone: '(704) 555-0127', email: 'kristin@facebook.com', country: 'Aland Islands', status: 'Inactive' },
];

const StatCard = ({ icon, label, value, trend, trendValue, bgColor }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ backgroundColor: bgColor }}>
      {icon}
    </div>
    <div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value.toLocaleString()}</p>
      {trendValue && (
        <div className="trend">
          {trend === 'up' ? <TrendingUp size={16} color="#10B981" /> : <TrendingDown size={16} color="#EF4444" />}
          <span style={{ color: trend === 'up' ? '#10B981' : '#EF4444' }}>{trendValue}</span>
        </div>
      )}
    </div>
  </div>
);

// Mobile Card View for Table Rows
const CustomerCard = ({ customer }) => (
  <div className="customer-card">
    <div className="customer-card-header">
      <strong>{customer.name}</strong>
      <span className={`status-badge ${customer.status.toLowerCase()}`}>
        {customer.status}
      </span>
    </div>
    <div className="customer-details">
      <div><span>Company:</span> {customer.company}</div>
      <div><span>Phone:</span> {customer.phone}</div>
      <div><span>Email:</span> {customer.email}</div>
      <div><span>Country:</span> {customer.country}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('Customers');
  const itemsPerPage = 8;

  const totalCustomers = 5423;
  const members = 1893;
  const activeNow = 189;

  const filteredCustomers = useMemo(() => {
    return initialCustomersData.filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const currentCustomers = filteredCustomers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const menuItems = [
    { name: 'Dashboard', icon: '📊', hasSubmenu: false },
    { name: 'Product', icon: '📦', hasSubmenu: true },
    { name: 'Customers', icon: '👥', hasSubmenu: false },
    { name: 'Income', icon: '💰', hasSubmenu: true },
    { name: 'Promote', icon: '📢', hasSubmenu: true },
    { name: 'Help', icon: '❓', hasSubmenu: true }
  ];

  return (
    <>
      {/* CSS Styles - Responsive */}
      <style jsx>{`
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .container { display: flex; min-height: 100vh; background: #F9FAFB; }
        
        /* Sidebar */
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100%;
          width: 240px;
          background: white;
          box-shadow: 2px 0 8px rgba(0,0,0,0.05);
          z-index: 1000;
          transition: transform 0.3s ease;
          overflow-y: auto;
        }
        @media (max-width: 768px) {
          .sidebar { transform: translateX(-100%); }
          .sidebar.open { transform: translateX(0); }
        }
        
        /* Main Content */
        .main-content {
          flex: 1;
          transition: margin-left 0.3s;
          margin-left: 240px;
        }
        @media (max-width: 768px) {
          .main-content { margin-left: 0; }
        }
        
        /* Header */
        .header {
          background: white;
          padding: 16px 24px;
          border-bottom: 1px solid #E5E7EB;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .search-container {
          position: relative;
          width: 100%;
          max-width: 320px;
        }
        .search-input {
          width: 100%;
          padding: 10px 12px 10px 40px;
          border: 1px solid #E5E7EB;
          border-radius: 8px;
          font-size: 14px;
        }
        
        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
          padding: 32px;
        }
        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          flex-shrink: 0;
        }
        .stat-label { font-size: 13px; color: #6B7280; margin-bottom: 4px; }
        .stat-value { font-size: 28px; font-weight: 700; color: #1F2937; margin: 4px 0; }
        .trend { display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 500; }
        
        /* Table Section */
        .table-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          margin: 0 32px 32px;
          overflow: hidden;
        }
        @media (max-width: 768px) {
          .table-container { margin: 0 16px 32px; }
        }
        
        .table-header {
          padding: 24px 24px 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        @media (min-width: 769px) {
          .table-header { flex-direction: row; justify-content: space-between; align-items: center; }
        }
        
        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }
        .table-search {
          position: relative;
          width: 100%;
          max-width: 240px;
        }
        .table-search-input {
          width: 100%;
          padding: 8px 12px 8px 36px;
          border: 1px solid #E5E7EB;
          border-radius: 6px;
          font-size: 14px;
        }
        
        /* Desktop Table */
        .desktop-table { width: 100%; border-collapse: collapse; }
        .desktop-table th {
          padding: 12px 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          color: #6B7280;
          background: #F9FAFB;
        }
        .desktop-table td {
          padding: 16px;
          font-size: 14px;
          color: #1F2937;
          border-bottom: 1px solid #E5E7EB;
        }
        .status-badge {
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
        }
        .status-badge.active {
          background: #D1FAE5;
          color: #059669;
        }
        .status-badge.inactive {
          background: #FEE2E2;
          color: #DC2626;
        }
        
        /* Mobile Cards */
        .mobile-customers {
          padding: 16px;
        }
        .customer-card {
          background: #FAFAFA;
          border-radius: 10px;
          padding: 16px;
          margin-bottom: 12px;
          border: 1px solid #E5E7EB;
        }
        .customer-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .customer-details div {
          margin-bottom: 8px;
          font-size: 14px;
          color: #4B5563;
        }
        .customer-details span {
          color: #6B7280;
          margin-right: 8px;
        }
        
        /* Pagination */
        .pagination {
          padding: 20px 24px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          border-top: 1px solid #E5E7EB;
        }
        .pagination-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .page-btn {
          padding: 8px 12px;
          border: 1px solid #E5E7EB;
          background: white;
          border-radius: 6px;
          min-width: 36px;
          font-size: 14px;
          cursor: pointer;
        }
        .page-btn.active {
          background: #7C3AED;
          color: white;
          border-color: #7C3AED;
        }
        .page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Overlay for mobile sidebar */
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 999;
          display: none;
        }
        .overlay.open {
          display: block;
        }
        @media (max-width: 768px) {
          .overlay.open { display: block; }
        }
      `}</style>

      <div className="container">
        {/* Overlay for mobile */}
        <div className={`overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)}></div>

        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div style={{ padding: '24px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: '#7C3AED', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '18px' }}>⚙</div>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>Dashboard</span>
              <span style={{ fontSize: '12px', color: '#9CA3AF' }}>v.01</span>
            </div>

            {menuItems.map((item) => (
              <div
                key={item.name}
                onClick={() => { setActiveMenu(item.name); setSidebarOpen(false); }}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  marginBottom: '4px',
                  cursor: 'pointer',
                  backgroundColor: activeMenu === item.name ? '#7C3AED' : 'transparent',
                  color: activeMenu === item.name ? 'white' : '#6B7280',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: '500'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </div>
                {item.hasSubmenu && <ChevronRight size={16} />}
              </div>
            ))}

            {/* Upgrade Banner */}
            <div style={{ margin: '32px 20px', padding: '20px', background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', borderRadius: '12px', color: 'white', textAlign: 'center' }}>
              <div style={{ fontWeight: '600', marginBottom: '8px' }}>Upgrade to PRO</div>
              <p style={{ fontSize: '14px', margin: '0 0 12px' }}>Get access to all features!</p>
              <button style={{ width: '100%', padding: '10px', background: 'white', color: '#7C3AED', border: 'none', borderRadius: '24px', fontWeight: '600', cursor: 'pointer' }}>
                Get Pro Now!
              </button>
            </div>

            {/* User Profile */}
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '12px', borderTop: '1px solid #E5E7EB' }}>
              <img src="https://i.pravatar.cc/40?img=5" alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
              <div>
                <div style={{ fontWeight: '600' }}>Evano</div>
                <div style={{ fontSize: '12px', color: '#6B7280' }}>Project Manager</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Header */}
          <header className="header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <Menu size={24} color="#6B7280" />
              </button>
              <h1 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>Hello Evano 👋🏼</h1>
            </div>
            <div className="search-container">
              <Search size={20} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" placeholder="Search" className="search-input" />
            </div>
          </header>

          {/* Stats */}
          <section className="stats-grid">
            <StatCard icon="👥" label="Total Customers" value={totalCustomers} trend="up" trendValue="16% this month" bgColor="#E0F2FE" />
            <StatCard icon="👤" label="Members" value={members} trend="down" trendValue="1% this month" bgColor="#DCFCE7" />
            <StatCard icon="💻" label="Active Now" value={activeNow} trend="up" bgColor="#FEF3C7" />
          </section>

          {/* Customers Table/Card Section */}
          <section className="table-container">
            <div className="table-header">
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 4px' }}>All Customers</h2>
                <p style={{ color: '#10B981', fontWeight: '500', margin: 0 }}>Active Members</p>
              </div>
              <div className="controls">
                <div className="table-search">
                  <Search size={18} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                    className="table-search-input"
                  />
                </div>
              </div>
            </div>

            {/* Desktop Table */}
            <div style={{ display: window.innerWidth > 768 ? 'block' : 'none', overflowX: 'auto' }}>
              <table className="desktop-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Company</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                    <th>Country</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCustomers.map(customer => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td style={{ color: '#6B7280' }}>{customer.company}</td>
                      <td style={{ color: '#6B7280' }}>{customer.phone}</td>
                      <td style={{ color: '#6B7280' }}>{customer.email}</td>
                      <td style={{ color: '#6B7280' }}>{customer.country}</td>
                      <td>
                        <span className={`status-badge ${customer.status.toLowerCase()}`}>
                          {customer.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="mobile-customers" style={{ display: window.innerWidth <= 768 ? 'block' : 'none' }}>
              {currentCustomers.map(customer => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <div style={{ color: '#6B7280', fontSize: '14px' }}>
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length} entries
              </div>
              <div className="pagination-buttons">
                <button className="page-btn" onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1}>{'<'}</button>
                {[...Array(Math.min(4, totalPages))].map((_, i) => (
                  <button
                    key={i + 1}
                    className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                {totalPages > 4 && <span style={{ padding: '8px', color: '#6B7280' }}>...</span>}
                {totalPages > 4 && (
                  <button className="page-btn" onClick={() => setCurrentPage(totalPages)}>
                    {totalPages}
                  </button>
                )}
                <button className="page-btn" onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages}>{'>'}</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Dashboard;