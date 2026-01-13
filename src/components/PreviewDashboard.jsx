import React, { useState } from 'react';
import {
    LayoutDashboard, Users, ShoppingCart, BarChart3,
    Settings, Bell, Search, Plus, Download, Filter, MoreVertical
} from 'lucide-react';

const PreviewDashboard = ({ themeMode, closePreview }) => {
    return (
        <div className={`preview-wrapper ${themeMode}`} data-bs-theme={themeMode}>
            <div className="d-flex" style={{ minHeight: '100vh', background: 'var(--bs-body-bg)' }}>

                {/* --- SIDEBAR --- */}
                <aside className="d-none d-lg-flex flex-column flex-shrink-0 p-3 bg-body-tertiary border-end" style={{ width: '280px' }}>
                    <div className="d-flex align-items-center mb-4 me-md-auto link-body-emphasis text-decoration-none">
                        <div className="bg-primary rounded p-2 me-2">
                            <LayoutDashboard size={24} color="white" />
                        </div>
                        <span className="fs-4 fw-bold text-primary">VibeTheme</span>
                    </div>
                    <ul className="nav nav-pills flex-column mb-auto gap-1">
                        <li className="nav-item">
                            <a href="#" className="nav-link active d-flex align-items-center gap-2">
                                <LayoutDashboard size={18} /> Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="#" className="nav-link link-body-emphasis d-flex align-items-center gap-2">
                                <Users size={18} /> Customers
                            </a>
                        </li>
                        <li>
                            <a href="#" className="nav-link link-body-emphasis d-flex align-items-center gap-2">
                                <ShoppingCart size={18} /> Orders
                            </a>
                        </li>
                        <li>
                            <a href="#" className="nav-link link-body-emphasis d-flex align-items-center gap-2">
                                <BarChart3 size={18} /> Analytics
                            </a>
                        </li>
                    </ul>
                    <hr />
                    <div className="dropdown">
                        <a href="#" className="d-flex align-items-center link-body-emphasis text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
                            <img src="https://github.com/mdo.png" alt="" width="32" height="32" className="rounded-circle me-2" />
                            <strong>Alex Designer</strong>
                        </a>
                    </div>
                </aside>

                {/* --- MAIN CONTENT --- */}
                <main className="flex-grow-1 d-flex flex-column h-100 overflow-auto">

                    {/* TOP NAVBAR */}
                    <nav className="navbar sticky-top bg-body border-bottom px-4">
                        <div className="container-fluid p-0">
                            <div className="d-flex align-items-center gap-3 w-50">
                                <div className="input-group">
                                    <span className="input-group-text bg-transparent border-end-0">
                                        <Search size={16} />
                                    </span>
                                    <input type="text" className="form-control border-start-0" placeholder="Global search..." />
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <button className="btn btn-link link-body-emphasis position-relative p-1">
                                    <Bell size={20} />
                                    <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                                </button>
                                <button className="btn btn-outline-danger btn-sm" onClick={closePreview}>Exit Preview</button>
                            </div>
                        </div>
                    </nav>

                    <div className="p-4">
                        {/* HEADER AREA */}
                        <div className="d-flex justify-content-between align-items-end mb-4">
                            <div>
                                <h2 className="fw-bold mb-1 text-body">Executive Overview</h2>
                                <p className="text-muted mb-0">Welcome back, here is what's happening today.</p>
                            </div>
                            <div className="d-flex gap-2">
                                <button className="btn btn-outline-primary d-flex align-items-center gap-2">
                                    <Download size={16} /> Export
                                </button>
                                <button className="btn btn-primary d-flex align-items-center gap-2">
                                    <Plus size={16} /> New Report
                                </button>
                            </div>
                        </div>

                        {/* KPI CARDS */}
                        <div className="row g-4 mb-4">
                            {[
                                { label: 'Total Revenue', val: '$45,231.89', change: '+20.1%', color: 'primary' },
                                { label: 'Subscriptions', val: '+2350', change: '+180.1%', color: 'success' },
                                { label: 'Active Now', val: '+573', change: '+201', color: 'info' },
                                { label: 'Bounce Rate', val: '32.4%', change: '-4.3%', color: 'warning' }
                            ].map((kpi, i) => (
                                <div className="col-md-3" key={i}>
                                    <div className={`card border-0 shadow-sm border-start border-4 border-${kpi.color}`}>
                                        <div className="card-body">
                                            <h6 className="text-muted text-uppercase fw-semibold mb-2" style={{ fontSize: '0.75rem' }}>{kpi.label}</h6>
                                            <h3 className="fw-bold mb-0">{kpi.val}</h3>
                                            <small className={`text-${kpi.change.startsWith('+') ? 'success' : 'danger'} fw-medium`}>
                                                {kpi.change} from last month
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="row g-4">
                            {/* DATA TABLE SECTION */}
                            <div className="col-lg-8">
                                <div className="card shadow-sm border-0">
                                    <div className="card-header bg-transparent border-bottom py-3 d-flex justify-content-between align-items-center">
                                        <h5 className="card-title mb-0">Recent Transactions</h5>
                                        <button className="btn btn-sm btn-light border"><Filter size={14} /></button>
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="table-light text-muted small uppercase">
                                                <tr>
                                                    <th>Customer</th>
                                                    <th>Status</th>
                                                    <th>Date</th>
                                                    <th className="text-end">Amount</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { name: 'Olivia Martin', email: 'olivia@email.com', status: 'Success', date: 'Oct 24, 2023', amt: '+$1,999.00' },
                                                    { name: 'Jackson Lee', email: 'jackson@email.com', status: 'Pending', date: 'Oct 23, 2023', amt: '+$39.00' },
                                                    { name: 'Isabella Nguyen', email: 'isabella@email.com', status: 'Success', date: 'Oct 21, 2023', amt: '+$299.00' },
                                                    { name: 'William Kim', email: 'will@email.com', status: 'Failed', date: 'Oct 20, 2023', amt: '+$99.00' },
                                                ].map((row, i) => (
                                                    <tr key={i}>
                                                        <td>
                                                            <div className="d-flex align-items-center gap-3">
                                                                <div className="bg-secondary-subtle rounded-circle" style={{ width: '32px', height: '32px' }}></div>
                                                                <div>
                                                                    <div className="fw-bold">{row.name}</div>
                                                                    <div className="text-muted small">{row.email}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className={`badge rounded-pill bg-${row.status === 'Success' ? 'success' : row.status === 'Pending' ? 'warning' : 'danger'}-subtle text-${row.status === 'Success' ? 'success' : row.status === 'Pending' ? 'warning' : 'danger'}`}>
                                                                {row.status}
                                                            </span>
                                                        </td>
                                                        <td className="text-muted">{row.date}</td>
                                                        <td className="text-end fw-bold">{row.amt}</td>
                                                        <td className="text-end"><MoreVertical size={16} className="text-muted" /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="card-footer bg-transparent py-3">
                                        <nav className="d-flex justify-content-between align-items-center">
                                            <small className="text-muted">Showing 4 of 20 results</small>
                                            <ul className="pagination pagination-sm mb-0">
                                                <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                                                <li className="page-item active"><a className="page-link" href="#">1</a></li>
                                                <li className="page-item"><a className="page-link" href="#">Next</a></li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                            </div>

                            {/* SIDE PANEL / SETTINGS FORM */}
                            <div className="col-lg-4">
                                <div className="card shadow-sm border-0 mb-4">
                                    <div className="card-body">
                                        <h5 className="card-title mb-3">Quick Settings</h5>
                                        <div className="mb-3">
                                            <label className="form-label small fw-bold">Project Name</label>
                                            <input type="text" className="form-control" defaultValue="Acme Corp SaaS" />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label small fw-bold">Visibility</label>
                                            <select className="form-select">
                                                <option>Public</option>
                                                <option>Private</option>
                                                <option>Team Only</option>
                                            </select>
                                        </div>
                                        <div className="form-check form-switch mb-3">
                                            <input className="form-check-input" type="checkbox" id="notify" checked readOnly />
                                            <label className="form-check-label small" htmlFor="notify">Enable notifications</label>
                                        </div>
                                        <button className="btn btn-primary w-100">Update Settings</button>
                                    </div>
                                </div>

                                {/* ALERT PREVIEW */}
                                <div className="alert alert-info border-0 shadow-sm d-flex align-items-center gap-3 mb-0" role="alert">
                                    <Settings size={20} />
                                    <div className="small">
                                        <strong>New Update!</strong> Version 2.0 is now available for deployment.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default PreviewDashboard;
