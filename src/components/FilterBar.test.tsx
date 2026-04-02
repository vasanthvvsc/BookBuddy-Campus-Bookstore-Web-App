import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from './FilterBar';

describe('FilterBar Component', () => {
  const mockOnSubjectChange = jest.fn();
  const mockOnSortChange = jest.fn();

  test('renders filter dropdown', () => {
    render(
      <FilterBar
        selectedSubject="All"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    expect(screen.getByLabelText(/filter by category/i)).toBeInTheDocument();
  });

  test('displays all subject options', () => {
    render(
      <FilterBar
        selectedSubject="All"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    expect(screen.getByText('Science')).toBeInTheDocument();
    expect(screen.getByText('Business')).toBeInTheDocument();
  });

  test('displays selected subject', () => {
    render(
      <FilterBar
        selectedSubject="Science"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    expect(screen.getByDisplayValue('Science')).toBeInTheDocument();
  });

  test('calls onSubjectChange when selection changes', () => {
    render(
      <FilterBar
        selectedSubject="All"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    fireEvent.change(screen.getByLabelText(/filter by category/i), {
      target: { value: 'Science' }
    });

    expect(mockOnSubjectChange).toHaveBeenCalledWith('Science');
  });

  test('renders sort dropdown', () => {
    render(
      <FilterBar
        selectedSubject="All"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    expect(screen.getByLabelText(/sort by price/i)).toBeInTheDocument();
  });

  test('calls onSortChange when sort option changes', () => {
    render(
      <FilterBar
        selectedSubject="All"
        onSubjectChange={mockOnSubjectChange}
        sortOrder="default"
        onSortChange={mockOnSortChange}
      />
    );

    fireEvent.change(screen.getByLabelText(/sort by price/i), {
      target: { value: 'low' }
    });

    expect(mockOnSortChange).toHaveBeenCalledWith('low');
  });
});