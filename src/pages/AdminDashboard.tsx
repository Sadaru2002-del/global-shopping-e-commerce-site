import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, ShoppingBag, TrendingUp, Settings, 
  LogOut, Search, Plus, Filter, MoreVertical, 
  ArrowUpRight, ArrowDownRight, Package, CreditCard, User,
  Globe, HelpCircle, BellRing, Sun, Moon
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// --- MOCK DATA ---
const REVENUE_DATA = [
  { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 }, { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 }, { name: 'Jun', value: 5500 },
];

const CATEGORY_DATA = [
  { name: 'Electronics', value: 400 },
  { name: 'Fashion', value: 300 },
  { name: 'Home', value: 200 },
  { name: 'Other', value: 100 },
];

const COLORS = ['#7C3AED', '#10B981', '#F59E0B', '#EF4444'];

const PRODUCTS = [
  { id: '1', name: 'Premium Wireless Headphones', price: '$299', stock: 45, status: 'In Stock', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100' },
  { id: '2', name: 'Smart Fitness Watch', price: '$199', stock: 12, status: 'Low Stock', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100' },
  { id: '3', name: 'Ultra-light Running Shoes', price: '$129', stock: 0, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100' },
];

// --- SUB-COMPONENTS ---

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <motion.div className="stat-card" whileHover={{ y: -5 }}>
    <div className="stat-header">
      <div className="stat-icon-wrap" style={{ background: `${color}15`, color }}>
        <Icon size={20} />
      </div>
      <span className={`trend ${trend > 0 ? 'up' : 'down'}`}>
        {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {Math.abs(trend)}%
      </span>
    </div>
    <div className="stat-body">
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  </motion.div>
);

export const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('Overview');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Products', icon: Package },
    { name: 'Orders', icon: CreditCard },
    { name: 'Customers', icon: Users },
    { name: 'Notifications', icon: BellRing },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className={`admin-app ${theme}`}>
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">GS</div>
            <span>Globle Admin</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button 
              key={item.name}
              className={`menu-item ${activeTab === item.name ? 'active' : ''}`}
              onClick={() => setActiveTab(item.name)}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
              {activeTab === item.name && <motion.div layoutId="active-pill" className="active-pill" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <h2>{activeTab}</h2>
            <p className="breadcrumb">Dashboard / {activeTab}</p>
          </div>
          
          <div className="topbar-right">
            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search data..." />
            </div>
            
            <div className={`theme-switch ${theme}`} onClick={toggleTheme}>
              <div className="switch-handle">
                {theme === 'light' ? <Sun size={14} /> : <Moon size={14} />}
              </div>
              <Sun size={14} className="icon-sun" />
              <Moon size={14} className="icon-moon" />
            </div>
            
            <div className="profile-trigger" onClick={() => setShowProfileMenu(!showProfileMenu)}>
              <div className="avatar">
                <img src={user?.photoURL || 'https://ui-avatars.com/api/?name=Admin'} alt="Profile" />
                <div className="status-dot"></div>
              </div>
              <div className="profile-info">
                <h4>{user?.displayName || 'Administrator'}</h4>
                <p>{user?.email || 'admin@globle.com'}</p>
              </div>
            </div>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div 
                  className="profile-dropdown"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <a href="#"><User size={16} /> My Profile</a>
                  <a href="#"><Settings size={16} /> Account Settings</a>
                  <a href="#"><HelpCircle size={16} /> Support Center</a>
                  <hr />
                  <button onClick={logout} className="logout-link"><LogOut size={16} /> Sign Out</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="admin-content">
          <AnimatePresence mode="wait">
            {activeTab === 'Overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="section-container"
              >
                <div className="stats-grid">
                  <StatCard title="Total Revenue" value="$45,231.89" trend={20.1} icon={TrendingUp} color="#7C3AED" />
                  <StatCard title="Total Sales" value="+2,350" trend={10.5} icon={ShoppingBag} color="#10B981" />
                  <StatCard title="Active Users" value="1,203" trend={-4.3} icon={Users} color="#F59E0B" />
                  <StatCard title="New Orders" value="156" trend={12.2} icon={CreditCard} color="#EF4444" />
                </div>

                <div className="charts-grid">
                  <div className="chart-card main-chart">
                    <div className="chart-header">
                      <h3>Revenue Analytics</h3>
                      <div className="chart-actions">
                        <select><option>Last 6 Months</option></select>
                      </div>
                    </div>
                    <div className="chart-body">
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={REVENUE_DATA}>
                          <defs>
                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                          <XAxis dataKey="name" stroke="var(--text-muted)" />
                          <YAxis stroke="var(--text-muted)" />
                          <Tooltip 
                            contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}
                            itemStyle={{ color: 'var(--text-main)' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-header">
                      <h3>Sales by Category</h3>
                    </div>
                    <div className="chart-body">
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie 
                            data={CATEGORY_DATA} 
                            innerRadius={60} 
                            outerRadius={80} 
                            paddingAngle={5} 
                            dataKey="value"
                            stroke="none"
                          >
                            {CATEGORY_DATA.map((_entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="chart-legend">
                        {CATEGORY_DATA.map((item, i) => (
                          <div key={i} className="legend-item">
                            <span className="dot" style={{ background: COLORS[i] }}></span>
                            <span>{item.name}</span>
                            <span className="val">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="table-section">
                  <div className="table-header">
                    <h3>Recent Transactions</h3>
                    <button className="view-all">View All</button>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Product</th>
                          <th>Customer</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>#ORD-7392</td>
                          <td className="product-cell"><Package size={14} /> iPhone 15 Pro</td>
                          <td>John Doe</td>
                          <td>$999.00</td>
                          <td><span className="badge success">Success</span></td>
                          <td>March 20, 2024</td>
                        </tr>
                        <tr>
                          <td>#ORD-7393</td>
                          <td className="product-cell"><Package size={14} /> Sony WH-1000XM5</td>
                          <td>Sarah Smith</td>
                          <td>$349.99</td>
                          <td><span className="badge pending">Pending</span></td>
                          <td>March 19, 2024</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Products' && (
              <motion.div 
                key="products"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="section-container"
              >
                <div className="toolbar">
                  <div className="toolbar-left">
                    <div className="search-bar">
                      <Search size={18} />
                      <input type="text" placeholder="Search products..." />
                    </div>
                    <button className="btn-secondary"><Filter size={18} /> Filter</button>
                  </div>
                  <button className="btn-primary"><Plus size={18} /> Add Product</button>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th><input type="checkbox" /></th>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRODUCTS.map((product) => (
                        <tr key={product.id}>
                          <td><input type="checkbox" /></td>
                          <td className="product-info-cell">
                            <img src={product.image} alt={product.name} />
                            <div>
                              <h4>{product.name}</h4>
                              <p>ID: {product.id}</p>
                            </div>
                          </td>
                          <td>{product.price}</td>
                          <td>{product.stock} pcs</td>
                          <td>
                            <span className={`badge ${
                              product.status === 'In Stock' ? 'success' : 
                              product.status === 'Low Stock' ? 'warning' : 'danger'
                            }`}>
                              {product.status}
                            </span>
                          </td>
                          <td><button className="icon-btn"><MoreVertical size={16} /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Placeholder for other tabs */}
            {!['Overview', 'Products'].includes(activeTab) && (
              <motion.div 
                key="temp"
                className="placeholder-section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="placeholder-content">
                  <Globe size={48} />
                  <h3>{activeTab} Module</h3>
                  <p>The {activeTab} management interface is coming soon.</p>
                  <button className="btn-primary" onClick={() => setActiveTab('Overview')}>Back to Dashboard</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        .admin-app {
          display: flex;
          min-height: 100vh;
          background: var(--bg-main);
          color: var(--text-main);
          font-family: 'Inter', sans-serif;
        }

        /* --- SIDEBAR --- */
        .admin-sidebar {
          width: 280px;
          background: var(--bg-card);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 100;
        }
        .sidebar-header { padding: 2rem; }
        .logo { 
          display: flex; 
          align-items: center; 
          gap: 1rem; 
          font-weight: 800; 
          font-size: 1.25rem;
          color: var(--primary);
        }
        .logo-icon {
          width: 40px;
          height: 40px;
          background: var(--primary);
          color: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sidebar-menu { flex: 1; padding: 0 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .menu-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          border-radius: 14px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s;
          position: relative;
        }
        .menu-item:hover { background: rgba(var(--primary-rgb), 0.05); color: var(--primary); }
        .menu-item.active { color: var(--primary); }
        .active-pill {
          position: absolute;
          left: 0;
          width: 4px;
          height: 20px;
          background: var(--primary);
          border-radius: 0 4px 4px 0;
        }
        .sidebar-footer { padding: 2rem; border-top: 1px solid var(--border); }
        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid #ef444430;
          background: transparent;
          color: #ef4444;
          font-weight: 600;
          cursor: pointer;
        }

        /* --- MAIN CONTENT --- */
        .admin-main { flex: 1; min-width: 0; }
        .admin-topbar {
          height: 80px;
          background: var(--bg-card);
          border-bottom: 1px solid var(--border);
          padding: 0 2.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 90;
        }
        .topbar-left h2 { font-size: 1.5rem; font-weight: 800; }
        .breadcrumb { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem; }
        
        .topbar-right { display: flex; align-items: center; gap: 1.5rem; }
        .search-box {
          background: var(--bg-main);
          border: 1px solid var(--border);
          padding: 0.6rem 1rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 260px;
        }
        .search-box input { border: none; background: transparent; outline: none; color: var(--text-main); width: 100%; }
        
        .theme-switch {
          width: 64px;
          height: 32px;
          background: var(--bg-main);
          border: 1px solid var(--border);
          border-radius: 100px;
          position: relative;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 8px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .icon-sun { color: #F59E0B; opacity: 0.5; }
        .icon-moon { color: #7C3AED; opacity: 0.5; }
        .theme-switch.light .icon-sun { opacity: 0; }
        .theme-switch.dark .icon-moon { opacity: 0; }
        
        .switch-handle {
          position: absolute;
          left: 4px;
          width: 24px;
          height: 24px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .theme-switch.dark .switch-handle {
          left: calc(100% - 28px);
          background: var(--secondary);
        }
        .theme-switch:hover { border-color: var(--primary); }
        
        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.5rem;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }
        .profile-trigger:hover { background: var(--bg-main); }
        .avatar { position: relative; width: 42px; height: 42px; border-radius: 12px; overflow: hidden; }
        .avatar img { width: 100%; height: 100%; object-fit: cover; }
        .status-dot { position: absolute; bottom: -2px; right: -2px; width: 14px; height: 14px; background: #10B981; border: 3px solid var(--bg-card); border-radius: 50%; }
        .profile-info h4 { font-size: 0.9rem; font-weight: 700; margin-bottom: 0.1rem; }
        .profile-info p { font-size: 0.75rem; color: var(--text-muted); }

        .profile-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          width: 220px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 0.75rem;
          margin-top: 1rem;
          box-shadow: var(--shadow);
        }
        .profile-dropdown a, .profile-dropdown button {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          color: var(--text-main);
          text-decoration: none;
          font-size: 0.9rem;
          width: 100%;
          border: none;
          background: transparent;
          cursor: pointer;
        }
        .profile-dropdown a:hover { background: var(--bg-main); }
        .logout-link { color: #ef4444 !important; }

        .admin-content { padding: 2.5rem; }

        /* --- STAT CARDS --- */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background: var(--bg-card);
          padding: 1.5rem;
          border-radius: 24px;
          border: 1px solid var(--border);
        }
        .stat-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
        .stat-icon-wrap { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; }
        .trend { display: flex; align-items: center; gap: 0.25rem; font-size: 0.8rem; font-weight: 700; padding: 0.4rem 0.6rem; border-radius: 100px; }
        .trend.up { background: #10B98115; color: #10B981; }
        .trend.down { background: #EF444415; color: #EF4444; }
        .stat-body h3 { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.25rem; }
        .stat-body p { color: var(--text-muted); font-size: 0.9rem; }

        /* --- CHARTS --- */
        .charts-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-bottom: 2rem; }
        .chart-card { background: var(--bg-card); padding: 1.5rem; border-radius: 24px; border: 1px solid var(--border); }
        .chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .chart-header h3 { font-size: 1.1rem; font-weight: 700; }
        .chart-legend { margin-top: 1rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .legend-item { display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; }
        .legend-item .dot { width: 8px; height: 8px; border-radius: 50%; }
        .legend-item .val { margin-left: auto; font-weight: 700; }

        /* --- TABLES --- */
        .table-section { background: var(--bg-card); padding: 1.5rem; border-radius: 24px; border: 1px solid var(--border); }
        .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .admin-table-wrap { overflow-x: auto; }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; padding: 1rem; color: var(--text-muted); font-size: 0.85rem; font-weight: 600; border-bottom: 1px solid var(--border); }
        .admin-table td { padding: 1.25rem 1rem; font-size: 0.9rem; border-bottom: 1px solid var(--border); }
        .product-cell { display: flex; align-items: center; gap: 0.5rem; color: var(--primary); font-weight: 600; }
        .badge { padding: 0.4rem 0.8rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700; }
        .badge.success { background: #10B98115; color: #10B981; }
        .badge.pending { background: #F59E0B15; color: #F59E0B; }
        .badge.warning { background: #F59E0B15; color: #F59E0B; }
        .badge.danger { background: #EF444415; color: #EF4444; }

        .product-info-cell { display: flex; align-items: center; gap: 1rem; }
        .product-info-cell img { width: 48px; height: 48px; border-radius: 10px; object-fit: cover; }
        .product-info-cell h4 { font-size: 0.95rem; font-weight: 600; }
        .product-info-cell p { font-size: 0.8rem; color: var(--text-muted); }

        /* --- TOOLBAR --- */
        .toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .toolbar-left { display: flex; items-center; gap: 1rem; }
        .search-bar { background: var(--bg-card); border: 1px solid var(--border); padding: 0.6rem 1rem; border-radius: 12px; display: flex; align-items: center; gap: 0.75rem; width: 300px; }
        .search-bar input { border: none; background: transparent; outline: none; color: var(--text-main); }
        .btn-primary { background: var(--primary); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 12px; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
        .btn-secondary { background: var(--bg-card); border: 1px solid var(--border); color: var(--text-main); padding: 0.75rem 1.5rem; border-radius: 12px; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }

        /* --- PLACEHOLDER --- */
        .placeholder-section { height: 400px; display: flex; align-items: center; justify-content: center; text-align: center; }
        .placeholder-content { max-width: 400px; color: var(--text-muted); }
        .placeholder-content h3 { font-size: 1.5rem; color: var(--text-main); margin: 1.5rem 0 0.5rem; }
        .placeholder-content .btn-primary { margin: 2rem auto 0; }

        @media (max-width: 1200px) {
          .charts-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};
