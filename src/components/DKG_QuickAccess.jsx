import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  HomeOutlined, IdcardOutlined, FileTextOutlined,
  RobotOutlined, LineChartOutlined, ProfileOutlined, SettingOutlined
} from '@ant-design/icons';
import { hasPermission } from '../utils/permissions';

const navigationCards = [
  { id: 1, title: 'Home',          icon: <HomeOutlined />,       description: 'Dashboard Overview',   link: '/', color: '#21808d', permission: 'home' },
  { id: 2, title: 'Duty',          icon: <IdcardOutlined />,     description: 'Manage Duties',         link: '/sms', color: '#3b82f6', permission: 'duty' },
  { id: 3, title: 'Records',       icon: <FileTextOutlined />,   description: 'View Records',          link: '/record/sms', color: '#f59e0b', permission: 'records' },
  { id: 4, title: 'AI System',     icon: <RobotOutlined />,      description: 'AI Analysis',           link: '/dashboard/aiSystem', color: '#8b5cf6', permission: 'ai-system' },
  { id: 5, title: 'Data Analysis', icon: <LineChartOutlined />,  description: 'Analytics Dashboard',   link: '#', color: '#ec4899', permission: 'data-analysis' },
  { id: 6, title: 'ISO Reports',   icon: <ProfileOutlined />,    description: 'Generate Reports',      link: '/iso/sms', color: '#14b8a6', permission: 'iso-reports' },
  { id: 7, title: 'Admin',         icon: <SettingOutlined />,    description: 'User Management',       link: '/bsp', color: '#ef4444', permission: 'admin' },
];

const QuickAccess = () => {
    const { userType } = useSelector(state => state.auth);
    const navigate = useNavigate();
    const location = useLocation();

    const getAccessibleCards = () => {
        if (!userType) return [];
        return navigationCards.filter(card => hasPermission(userType, card.permission));
    };

    const accessibleCards = getAccessibleCards();

    if (accessibleCards.length === 0) return null;

    return (
        <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-primary rounded-full" />
                <span className="text-xs font-bold uppercase tracking-wider text-darkBlue">
                    Quick Access
                </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {accessibleCards.map(card => {
                    const getPathSegment = (path) => path.split('/').filter(Boolean)[0];
                    const currentSegment = getPathSegment(location.pathname);
                    const cardSegment = getPathSegment(card.link);
                    
                    const isActive = card.link !== '#' && (
                        (card.link === '/' && location.pathname === '/') ||
                        (cardSegment && currentSegment === cardSegment)
                    );

                    return (
                        <div
                            key={card.id}
                            onClick={() => navigate(card.link)}
                            className={`dkg-premium-card flex flex-col items-center justify-center p-3 cursor-pointer text-center min-h-[90px] transition-all duration-300 ${isActive ? 'active-premium' : ''}`}
                            style={{ 
                                background: isActive ? '#f0f9ff' : '#ffffff', 
                                border: isActive ? '' : '1.2px solid #e5e7eb',
                            }}
                        >
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                                style={{ background: isActive ? `${card.color}20` : `${card.color}14` }}
                            >
                                {React.cloneElement(card.icon, { style: { fontSize: '20px', color: card.color } })}
                            </div>
                            <span className={`text-xs font-bold truncate w-full px-1 ${isActive ? 'text-primary' : 'text-darkBlue'}`}>
                                {card.title}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default QuickAccess;
