import Navbar from '../components/Navbar.jsx';
import { useData } from '../context/DataContext.jsx';
import DataTable from 'react-data-table-component';

const AllExpensesPage = () => {
  const { expenses, groups } = useData();

  const rows = expenses.map((e) => ({
    id: e.id,
    title: e.title || e.description,
    groupName: groups.find((g) => g.id === e.groupId)?.name || 'Unknown',
    amount: `₹${e.amount.toFixed(2)}`,
    paidBy: e.paidBy,
    date: new Date(e.date).toLocaleDateString(),
  }));

  const columns = [
    { name: 'Title', selector: (row) => row.title, sortable: true },
    { name: 'Group', selector: (row) => row.groupName, sortable: true },
    { name: 'Amount', selector: (row) => row.amount, sortable: true, right: true },
    { name: 'Paid By', selector: (row) => row.paidBy },
    { name: 'Date', selector: (row) => row.date, sortable: true },
  ];

  return (
    <div>
      <Navbar />
      <div className="container page">
        <h2 className="title" style={{ marginBottom: 16 }}>All Expenses</h2>
        <div className="card">
          <DataTable
            columns={columns}
            data={rows}
            highlightOnHover
            striped
            responsive
            pagination
            noDataComponent={<p className="subtle">No expenses yet.</p>}
          />
        </div>
      </div>
    </div>
  );
};

export default AllExpensesPage;
