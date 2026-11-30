
import React, { createContext, useState } from 'react';

// Create Global Context
export const AppContext = createContext();

// Create Provider Component
export const AppProvider = ({ children }) => {

  const [student, setStudent] = useState({
    name: 'Richelle Jane R. Rojas',
    course: 'BS Computer Science',
    year: '3rd Year',
    section: 'BSCS 3B'
  });

  const [saving, setSaving] = useState(false);

  // Update shared student information
  const updateStudent = (newStudent) => {
    setSaving(true);

    setTimeout(() => {
      setStudent(newStudent);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider
      value={{
        student,
        saving,
        updateStudent
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
