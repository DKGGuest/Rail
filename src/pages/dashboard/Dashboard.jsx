import React, { useContext } from 'react';
import { useSelector } from 'react-redux';
import { Input } from 'antd';
import {
  HomeOutlined, IdcardOutlined, FileTextOutlined,
  RobotOutlined, LineChartOutlined, ProfileOutlined, UserOutlined, SettingOutlined
} from '@ant-design/icons';
import Home from './home/Home';
import Duty from './duty/Duty';
import Records from './records/Records';
import AiSystem from './aiSystem/AiSystem';
import DataAnalysis from './dataAnalysis/DataAnalysis';
import IsoReports from './isoReports/IsoReports';
import Admin from './admin/Admin';
import { ActiveTabContext } from '../../context/dashboardActiveTabContext';
import { hasPermission } from '../../utils/permissions';



const navigationCards = [
  { id: 1, title: 'Home',          icon: <HomeOutlined />,       description: 'Dashboard Overview',   tabId: 1, color: '#21808d' },
  { id: 2, title: 'Duty',          icon: <IdcardOutlined />,     description: 'Manage Duties',         tabId: 2, color: '#3b82f6' },
  { id: 3, title: 'Records',       icon: <FileTextOutlined />,   description: 'View Records',          tabId: 3, color: '#f59e0b' },
  { id: 4, title: 'AI System',     icon: <RobotOutlined />,      description: 'AI Analysis',           tabId: 4, color: '#8b5cf6' },
  { id: 5, title: 'Data Analysis', icon: <LineChartOutlined />,  description: 'Analytics Dashboard',   tabId: 5, color: '#ec4899' },
  { id: 6, title: 'ISO Reports',   icon: <ProfileOutlined />,    description: 'Generate Reports',      tabId: 6, color: '#14b8a6' },
  { id: 7, title: 'Admin',         icon: <SettingOutlined />,    description: 'User Management',       tabId: 7, color: '#ef4444' },
];

const dashboardTabItems = [
  { id: 1, title: 'Home', icon: <HomeOutlined />, permission: 'home' },
  { id: 2, title: 'Duty', icon: <IdcardOutlined />, permission: 'duty' },
  { id: 3, title: 'Records', icon: <FileTextOutlined />, permission: 'records' },
  { id: 4, title: 'AI System', icon: <RobotOutlined />, permission: 'ai-system' },
  { id: 5, title: 'Data Analysis', icon: <LineChartOutlined />, permission: 'data-analysis' },
  { id: 6, title: 'ISO Reports', icon: <ProfileOutlined />, permission: 'iso-reports' },
  { id: 7, title: 'Admin', icon: <UserOutlined />, permission: 'admin' },
];

const Dashboard = () => {
  const { activeTab, setActiveTab } = useContext(ActiveTabContext);
  const { userType } = useSelector(state => state.auth);

  const getAccessibleTabs = () => {
    if (!userType) return [];
    return dashboardTabItems.filter(item => hasPermission(userType, item.permission));
  };

  const getAccessibleCards = () => {
    if (!userType) return [];
    const cardPermissions = { 1:'home', 2:'duty', 3:'records', 4:'ai-system', 5:'data-analysis', 6:'iso-reports', 7:'admin' };
    return navigationCards.filter(card => hasPermission(userType, cardPermissions[card.id]));
  };

  const handleCardClick = (tabId) => setActiveTab(tabId);


  const renderTab = () => {
    switch (activeTab) {
      case 1: return <Home />;
      case 2: return <Duty />;
      case 3: return <Records />;
      case 4: return <AiSystem />;
      case 5: return <DataAnalysis />;
      case 6: return <IsoReports />;
      case 7: return <Admin />;
      default: return <Home />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        background: '#f8fafc',
        padding: '1.5rem',
        width: '100%',
        minHeight: '100%',
        fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
      }}
    >
      {/* Quick Access Cards (admin/main admin) */}
      {(userType === 'LOCAL_ADMIN' || userType === 'MAIN_ADMIN') && (
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '3px', height: '18px', background: '#21808d', borderRadius: '2px' }} />
            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#13343b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Quick Access
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {getAccessibleCards().map(card => {
              const isActive = activeTab === card.tabId;
              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card.tabId)}
                  className={`dkg-premium-card ${isActive ? 'active-premium' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '1.5rem 1.75rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    minHeight: '100px',
                    backgroundColor: isActive ? '#f0f9ff' : '#ffffff',
                    borderRadius: '12px',
                    border: isActive ? '' : '1px solid #e5e7eb',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <div
                    style={{
                      width: '52px', height: '52px', borderRadius: '12px',
                      background: isActive ? `${card.color}20` : `${card.color}14`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {React.cloneElement(card.icon, { style: { fontSize: '26px', color: card.color } })}
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: isActive ? card.color : '#13343b', marginBottom: '0.25rem' }}>
                      {card.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: isActive ? '#3b82f6' : '#626c71', lineHeight: 1.4 }}>
                      {card.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        {renderTab()}
      </div>
    </div>
  );
};

export default Dashboard;