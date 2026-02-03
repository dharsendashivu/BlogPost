
import "./Pagination.css";

export default function Pagination({
  currentpage,
  totalPages,
  onprev,
  onnext,
  postsPerPage,
  onPostsPerPageChange,
}) {
  return (
    <div className="pagination">

      <select
        value={postsPerPage}
        onChange={(e) =>onPostsPerPageChange(Number(e.target.value))
          
        }
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={30}>30</option>
        <option value={40}>40</option>
        <option value={50}>50</option>
      </select>

      <button onClick={onprev} disabled={currentpage === 1}>
        Prev
      </button>

      <span>
        Page {currentpage} of {totalPages}
      </span>

      <button
        onClick={onnext}
        disabled={currentpage === totalPages || totalPages === 0}
      >
        Next
      </button>
    </div>
  );
}
