// src/features/posts/PostsPage.tsx
import React, { useEffect, useMemo } from "react";
import { ColumnDef, PaginationState } from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchPosts, deletePost, setPage, setLimit } from "./postsSlice";
import { Post } from "../../core/domain/post";
import { ServerDataTable } from "../../shared/components/ServerDataTable";

const PostsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, total, loading, page, limit } = useAppSelector((state) => state.posts);

  const pagination = useMemo(
    () => ({
      pageIndex: page - 1,
      pageSize: limit,
    }),
    [page, limit]
  );

  useEffect(() => {
    dispatch(fetchPosts({ page, limit }));
  }, [dispatch, page, limit]);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      await dispatch(deletePost(id));
    }
  };

  const columns = useMemo<ColumnDef<Post>[]>(
    () => [
      {
        accessorKey: "id",
        header: "ID",
        cell: (info) => <span className="font-medium text-gray-600">#{String(info.getValue())}</span>,
      },
      {
        accessorKey: "title",
        header: "Title",
        cell: (info) => <span className="font-medium text-gray-900">{String(info.getValue())}</span>,
      },
      {
        accessorKey: "body",
        header: "Content",
        cell: (info) => (
          <span className="text-gray-500 block max-w-xs truncate" title={info.getValue() as string}>
            {info.getValue() as string}
          </span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: (info) => (
          <div className="flex gap-2">
            <button
              onClick={() => handleDelete(info.row.original.id)}
              className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
              title="Delete Post"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ),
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
        {/* Example of extendability: Add Button could go here */}
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Create New Post
        </button>
      </div>

      <ServerDataTable
        data={data}
        columns={columns}
        rowCount={total}
        pagination={pagination}
        onPaginationChange={handlePaginationChange}
        loading={loading}
      />
    </div>
  );
};

export default PostsPage;
