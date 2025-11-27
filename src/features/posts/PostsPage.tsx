// src/features/posts/PostsPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ColumnDef,
  PaginationState,
  ColumnFiltersState,
  SortingState,
  RowSelectionState,
} from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchPosts,
  deletePost,
  setPage,
  setLimit,
  deletePosts,
} from "./postsSlice";
import { Post } from "../../core/domain/post";
import { ServerDataTable } from "../../shared/components/ServerDataTable";

const PostsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, total, loading, page, limit } = useAppSelector(
    (state) => state.posts
  );
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const pagination = useMemo(
    () => ({
      pageIndex: page - 1,
      pageSize: limit,
    }),
    [page, limit]
  );

  useEffect(() => {
    const filters = columnFilters.reduce((acc, filter) => {
      acc[filter.id] = filter.value;
      return acc;
    }, {} as Record<string, any>);

    const sortParams = sorting.reduce((acc, sort) => {
      acc[sort.id] = sort.desc ? "desc" : "asc";
      return acc;
    }, {} as Record<string, any>);

    dispatch(fetchPosts({ page, limit, ...filters, ...sortParams }));
  }, [dispatch, page, limit, columnFilters, sorting]);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      await dispatch(deletePost(id));
    }
  };

  const handleDeleteSelected = async () => {
    if (confirm("Are you sure you want to delete the selected posts?")) {
      const ids = Object.keys(rowSelection).map(Number);
      await dispatch(deletePosts(ids));
      setRowSelection({});
    }
  };

  const columns = useMemo<ColumnDef<Post>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      {
        accessorKey: "id",
        header: "ID",
        cell: (info) => <span className="font-medium text-gray-600">#{String(info.getValue())}</span>,
        enableColumnFilter: true,
      },
      {
        accessorKey: "title",
        header: "Title",
        cell: (info) => <span className="font-medium text-gray-900">{String(info.getValue())}</span>,
        enableColumnFilter: true,
      },
      {
        accessorKey: "body",
        header: "Content",
        cell: (info) => (
          <span className="text-gray-500 block max-w-xs truncate" title={info.getValue() as string}>
            {info.getValue() as string}
          </span>
        ),
        enableColumnFilter: true,
      },
    ],
    [dispatch]
  );

  const handlePaginationChange = (updater: any) => {
    const nextPagination =
      typeof updater === "function" ? updater(pagination) : updater;

    if (nextPagination.pageSize !== limit) {
        dispatch(setLimit(nextPagination.pageSize));
    } else {
        dispatch(setPage(nextPagination.pageIndex + 1));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Posts Management</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDeleteSelected}
            disabled={Object.keys(rowSelection).length === 0}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Delete Selected ({Object.keys(rowSelection).length})
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Create New Post
          </button>
        </div>
      </div>

      <ServerDataTable
        data={data}
        columns={columns}
        rowCount={total}
        pagination={pagination}
        onPaginationChange={handlePaginationChange}
        columnFilters={columnFilters}
        onColumnFiltersChange={setColumnFilters}
        sorting={sorting}
        onSortingChange={setSorting}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        getContextMenuItems={(row) => [
          {
            label: "Delete",
            onClick: () => handleDelete(row.id),
          },
        ]}
        loading={loading}
      />
    </div>
  );
};

export default PostsPage;
