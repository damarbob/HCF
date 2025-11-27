// src/shared/components/Filter.tsx
import React from 'react';
import { Column, Table } from '@tanstack/react-table';

interface FilterProps {
  column: Column<any, unknown>;
}

export function Filter({ column }: FilterProps) {
  const columnFilterValue = column.getFilterValue();

  return (
    <input
      type="text"
      value={(columnFilterValue ?? '') as string}
      onChange={(e) => column.setFilterValue(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      placeholder="Search..."
      className="w-full border shadow rounded px-2 py-1"
    />
  );
}
