import styled from "styled-components";
import PropTypes from "prop-types";
const TableStyles = styled.div`
  overflow-x: auto;
  background-color: white;
  border-radius: 1rem;
  table {
    width: 100%;
  }
  thead {
    background-color: #f7f7f8;
  }
  th,
  td {
    vertical-align: middle;
    white-space: nowrap;
  }
  th {
    padding: 2rem 3rem;
    font-weight: 600;
    text-align: left;
  }
  td {
    padding: 1rem 3rem;
  }

  tbody {
  }
`;
const Table = ({ children }) => {
  return (
    <TableStyles>
      <table>{children}</table>
    </TableStyles>
  );
};

Table.propTypes = {
  children: PropTypes.node,
};
export default Table;
