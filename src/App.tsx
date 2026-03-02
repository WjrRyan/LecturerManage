/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CourseManagement } from './pages/CourseManagement';
import { LecturerManagement } from './pages/LecturerManagement';

export default function App() {
  const [activePage, setActivePage] = useState('课程');

  const renderPage = () => {
    switch (activePage) {
      case '课程':
        return <CourseManagement />;
      case '讲师管理':
        return <LecturerManagement />;
      default:
        return <CourseManagement />;
    }
  };

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </Layout>
  );
}
