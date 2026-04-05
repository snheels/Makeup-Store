import { Pagination } from "flowbite-react";

export default function PaginationComp({
  totalPosts,
  postsPerPage,
  currentPage,
  setCurrentPage,
}) {
  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));
  return (
    <div className="flex justify-center mt-5 mb-5">
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
        showIcons
      />
    </div>
  );
}
