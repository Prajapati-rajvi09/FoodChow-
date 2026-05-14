import React from 'react';
import { useService } from '../context/ServiceContext';
import './TableModal.css';

const TableModal = () => {
  const { isTableModalOpen, closeTableModal, selectTable, openServiceModal } = useService();

  if (!isTableModalOpen) return null;

  const tables = [
    '34', 'd1', 'd2', 'd3', 'd4',
    'd5', 'd6', 'd7', 'd8', 'd9',
    'd10', 'd11', 'd12', 'd13', 'd14',
    'd15', 'd16', 'd17', 'd18', 'd19',
    'd20', '44', '46', '49', 'TS49',
    'TS1149', 'TS1153', '0', '1', '2',
    '3', '4', '5', '6', '7',
    '8', '9', '10', '11', '12',
    '13', '14', '15', '16', '17',
    '18', '19', '20', 'RT001', 'RT0011'
  ];

  return (
    <div className="modal-overlay" onClick={closeTableModal}>
      <div className="table-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="table-modal-header">
          <button className="back-btn" onClick={() => { closeTableModal(); openServiceModal(); }}>
            <span className="arrow-left">←</span>
          </button>
          <h2 style={{ marginRight: "200px" }}>Dine In</h2>
          <button className="close-btn" onClick={closeTableModal}>&times;</button>
        </div>

        <div className="table-modal-body">
          <p className="select-label">Select Table No</p>
          <div className="table-grid">
            {tables.map((table) => (
              <button
                key={table}
                className="table-item"
                onClick={() => selectTable(table)}
              >
                {table}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableModal;
