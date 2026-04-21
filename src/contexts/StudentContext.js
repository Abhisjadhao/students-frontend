import React, { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return context;
};

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      } else {
        // Default students
        const defaultStudents = [
          { id: 1, name: "Abhishek", email: "abhi@gmail.com", course: "Java" },
          { id: 2, name: "Rahul", email: "rahul@gmail.com", course: "React" },
          { id: 3, name: "Priya", email: "priya@gmail.com", course: "Python" }
        ];
        setStudents(defaultStudents);
        localStorage.setItem('students', JSON.stringify(defaultStudents));
      }
    } catch (error) {
      console.error('Error loading students from localStorage:', error);
      // Fallback to default students
      const defaultStudents = [
        { id: 1, name: "Abhishek", email: "abhi@gmail.com", course: "Java" },
        { id: 2, name: "Rahul", email: "rahul@gmail.com", course: "React" },
        { id: 3, name: "Priya", email: "priya@gmail.com", course: "Python" }
      ];
      setStudents(defaultStudents);
    }
  }, []);

  // Save to localStorage whenever students change
  useEffect(() => {
    try {
      localStorage.setItem('students', JSON.stringify(students));
    } catch (error) {
      console.error('Error saving students to localStorage:', error);
    }
  }, [students]);

  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now() };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(prev => prev.map(student => 
      student.id === id ? { ...student, ...updatedStudent } : student
    ));
  };

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(student => student.id !== id));
  };

  const getStudentById = (id) => {
    return students.find(student => student.id === id);
  };

  return (
    <StudentContext.Provider value={{
      students,
      addStudent,
      updateStudent,
      deleteStudent,
      getStudentById
    }}>
      {children}
    </StudentContext.Provider>
  );
};