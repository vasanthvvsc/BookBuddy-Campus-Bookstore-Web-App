import React from 'react';
import { Subject } from '../types/Book';

const filterContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const labelStyle: React.CSSProperties = {
  marginRight: 8,
  color: '#333'
};

const selectStyle: React.CSSProperties = {
  padding: '0.4rem',
  borderRadius: 6,
  border: '1px solid #ddd'
};

interface FilterBarProps {
  selectedSubject: Subject;
  onSubjectChange: (subject: Subject) => void;

  // NEW PROPS
  sortOrder: string;
  onSortChange: (order: string) => void;
}

const subjects: Subject[] = [
  'All',
  'Science',
  'Literature',
  'History',
  'Mathematics',
  'Computer Science',
  'Business'
];

const FilterBar: React.FC<FilterBarProps> = ({
  selectedSubject,
  onSubjectChange,
  sortOrder,
  onSortChange
}) => {
  return (
    <div style={filterContainerStyle}>
      {/* Subject Filter */}
      <div>
        <label htmlFor="subject-filter" style={labelStyle}>
          Filter by Category:
        </label>
        <select
          id="subject-filter"
          value={selectedSubject}
          onChange={(e) => onSubjectChange(e.target.value as Subject)}
          style={selectStyle}
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      {/* NEW: Sort By Price */}
      <div>
        <label htmlFor="price-sort" style={labelStyle}>
          Sort by Price:
        </label>
        <select
          id="price-sort"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          style={selectStyle}
        >
          <option value="default">Default</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
