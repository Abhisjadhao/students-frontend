import { useState } from "react";

const feeCategories = {
  tuition: { icon: "📚", color: "#3B82F6", bg: "#DBEAFE" },
  transportation: { icon: "🚌", color: "#10B981", bg: "#D1FAE5" },
  examination: { icon: "📝", color: "#F59E0B", bg: "#FEF3C7" },
  library: { icon: "📖", color: "#8B5CF6", bg: "#EDE9FE" },
  laboratory: { icon: "🔬", color: "#EF4444", bg: "#FEE2E2" },
  sports: { icon: "⚽", color: "#06B6D4", bg: "#CFFAFE" },
  miscellaneous: { icon: "📋", color: "#6B7280", bg: "#F3F4F6" }
};

const paymentMethods = {
  cash: { icon: "💵", label: "Cash" },
  card: { icon: "💳", label: "Card" },
  online: { icon: "💻", label: "Online Banking" },
  upi: { icon: "📱", label: "UPI" },
  cheque: { icon: "📄", label: "Cheque" }
};

const paymentStatus = {
  paid: { bg: "#DCFCE7", color: "#166534", border: "#86EFAC", label: "Paid" },
  pending: { bg: "#FEF3C7", color: "#92400E", border: "#FCD34D", label: "Pending" },
  overdue: { bg: "#FEE2E2", color: "#991B1B", border: "#FCA5A5", label: "Overdue" },
  partial: { bg: "#E0E7FF", color: "#3730A3", border: "#C7D2FE", label: "Partial" }
};

const initialFeeStructure = [
  {
    id: 1,
    category: "tuition",
    name: "Monthly Tuition Fee",
    amount: 2500,
    frequency: "monthly",
    class: "All Classes",
    academicYear: "2025-2026",
    dueDay: 5,
    lateFee: 50,
    description: "Regular monthly tuition fee for all subjects"
  },
  {
    id: 2,
    category: "transportation",
    name: "Bus Fee",
    amount: 800,
    frequency: "monthly",
    class: "All Classes",
    academicYear: "2025-2026",
    dueDay: 5,
    lateFee: 20,
    description: "School bus transportation fee"
  },
  {
    id: 3,
    category: "examination",
    name: "Annual Exam Fee",
    amount: 500,
    frequency: "annual",
    class: "All Classes",
    academicYear: "2025-2026",
    dueDay: 15,
    lateFee: 100,
    description: "Annual examination fee including practical exams"
  },
  {
    id: 4,
    category: "laboratory",
    name: "Science Lab Fee",
    amount: 300,
    frequency: "annual",
    class: "9-10",
    academicYear: "2025-2026",
    dueDay: 10,
    lateFee: 50,
    description: "Chemistry, Physics, and Biology lab fee"
  },
  {
    id: 5,
    category: "sports",
    name: "Sports Fee",
    amount: 200,
    frequency: "annual",
    class: "All Classes",
    academicYear: "2025-2026",
    dueDay: 20,
    lateFee: 30,
    description: "Sports equipment and activities fee"
  }
];

const initialStudentFees = [
  {
    studentId: 1,
    studentName: "Rahul Kumar",
    class: "10-A",
    rollNo: "101",
    fees: [
      {
        feeStructureId: 1,
        category: "tuition",
        amount: 2500,
        dueDate: "2026-04-05",
        paidAmount: 2500,
        status: "paid",
        paymentDate: "2026-04-03",
        paymentMethod: "online",
        transactionId: "TXN_001",
        lateFee: 0
      },
      {
        feeStructureId: 2,
        category: "transportation",
        amount: 800,
        dueDate: "2026-04-05",
        paidAmount: 800,
        status: "paid",
        paymentDate: "2026-04-03",
        paymentMethod: "cash",
        transactionId: "TXN_002",
        lateFee: 0
      },
      {
        feeStructureId: 3,
        category: "examination",
        amount: 500,
        dueDate: "2026-04-15",
        paidAmount: 0,
        status: "pending",
        paymentDate: null,
        paymentMethod: null,
        transactionId: null,
        lateFee: 0
      }
    ]
  },
  {
    studentId: 2,
    studentName: "Priya Singh",
    class: "10-A",
    rollNo: "102",
    fees: [
      {
        feeStructureId: 1,
        category: "tuition",
        amount: 2500,
        dueDate: "2026-04-05",
        paidAmount: 1500,
        status: "partial",
        paymentDate: "2026-04-10",
        paymentMethod: "upi",
        transactionId: "TXN_003",
        lateFee: 50
      },
      {
        feeStructureId: 2,
        category: "transportation",
        amount: 800,
        dueDate: "2026-04-05",
        paidAmount: 0,
        status: "overdue",
        paymentDate: null,
        paymentMethod: null,
        transactionId: null,
        lateFee: 20
      }
    ]
  },
  {
    studentId: 3,
    studentName: "Amit Sharma",
    class: "9-B",
    rollNo: "203",
    fees: [
      {
        feeStructureId: 1,
        category: "tuition",
        amount: 2500,
        dueDate: "2026-04-05",
        paidAmount: 2500,
        status: "paid",
        paymentDate: "2026-04-01",
        paymentMethod: "card",
        transactionId: "TXN_004",
        lateFee: 0
      },
      {
        feeStructureId: 4,
        category: "laboratory",
        amount: 300,
        dueDate: "2026-04-10",
        paidAmount: 300,
        status: "paid",
        paymentDate: "2026-04-08",
        paymentMethod: "online",
        transactionId: "TXN_005",
        lateFee: 0
      }
    ]
  }
];

// ── shared style tokens ──────────────────────────────────
const card = { backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px" };
const inSt = { fontSize: "13px", padding: "8px 12px", borderRadius: "10px", border: "1.5px solid #e5e5e0", background: "#fafaf8", color: "#111", outline: "none", width: "100%" };
const Pill = ({ label, bg, color, border }) => (
  <span style={{
    background: bg,
    color,
    border: border ? `1px solid ${border}` : "none",
    fontSize: "11px",
    fontWeight: "500",
    padding: "4px 10px",
    borderRadius: "999px",
    display: "inline-block"
  }}>{label}</span>
);

// ── fee card component ───────────────────────────────────
const FeeCard = ({ fee, onPay, onViewDetails }) => {
  const categoryStyle = feeCategories[fee.category];
  const statusStyle = paymentStatus[fee.status];
  const isOverdue = fee.status === "overdue" || (new Date(fee.dueDate) < new Date() && fee.status !== "paid");

  return (
    <div style={{
      ...card,
      borderLeft: `4px solid ${categoryStyle.color}`,
      marginBottom: "0",
      opacity: fee.status === "paid" ? 0.8 : 1
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: categoryStyle.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px"
          }}>
            {categoryStyle.icon}
          </div>
          <div>
            <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", margin: "0 0 4px" }}>
              {fee.name || `${fee.category.charAt(0).toUpperCase() + fee.category.slice(1)} Fee`}
            </h4>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#666" }}>
              <span>📅 Due: {new Date(fee.dueDate).toLocaleDateString()}</span>
              {isOverdue && <span style={{ color: "#DC2626" }}>⚠️ Overdue</span>}
            </div>
          </div>
        </div>
        <Pill
          label={statusStyle.label}
          bg={statusStyle.bg}
          color={statusStyle.color}
          border={statusStyle.border}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "18px", fontWeight: "600", color: "#111", marginBottom: "4px" }}>
            ₹{fee.amount.toLocaleString()}
            {fee.lateFee > 0 && (
              <span style={{ fontSize: "12px", color: "#DC2626", marginLeft: "8px" }}>
                + ₹{fee.lateFee} late fee
              </span>
            )}
          </div>
          {fee.paidAmount > 0 && fee.paidAmount < fee.amount && (
            <div style={{ fontSize: "12px", color: "#666" }}>
              Paid: ₹{fee.paidAmount.toLocaleString()} • Balance: ₹{(fee.amount - fee.paidAmount).toLocaleString()}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => onViewDetails(fee)}
            style={{
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: "500",
              borderRadius: "6px",
              border: "1px solid #e5e5e0",
              background: "#fff",
              color: "#666",
              cursor: "pointer"
            }}
          >
            Details
          </button>
          {fee.status !== "paid" && (
            <button
              onClick={() => onPay(fee)}
              style={{
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                borderRadius: "6px",
                border: "none",
                background: "#16A34A",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              Pay Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ── payment modal component ──────────────────────────────
const PaymentModal = ({ fee, student, onClose, onPayment }) => {
  const [paymentAmount, setPaymentAmount] = useState(fee.amount - (fee.paidAmount || 0));
  const [paymentMethod, setPaymentMethod] = useState("online");
  const [notes, setNotes] = useState("");

  // Card payment details
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");

  // UPI payment details
  const [upiId, setUpiId] = useState("");
  const [confirmUpiId, setConfirmUpiId] = useState("");

  // Online banking details
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  // Cheque details
  const [chequeNumber, setChequeNumber] = useState("");
  const [chequeBankName, setChequeBankName] = useState("");
  const [chequeDate, setChequeDate] = useState("");

  const handlePayment = () => {
    if (paymentAmount <= 0) return;

    // Validate payment method specific fields
    if (paymentMethod === "card") {
      if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
        alert("Please fill in all card details");
        return;
      }
      if (cardNumber.replace(/\s/g, '').length < 16) {
        alert("Please enter a valid card number");
        return;
      }
    } else if (paymentMethod === "upi") {
      if (!upiId || !confirmUpiId) {
        alert("Please fill in UPI details");
        return;
      }
      if (upiId !== confirmUpiId) {
        alert("UPI IDs do not match");
        return;
      }
    } else if (paymentMethod === "online") {
      if (!bankName || !accountNumber) {
        alert("Please fill in banking details");
        return;
      }
    } else if (paymentMethod === "cheque") {
      if (!chequeNumber || !chequeBankName || !chequeDate) {
        alert("Please fill in cheque details");
        return;
      }
    }

    const payment = {
      amount: paymentAmount,
      method: paymentMethod,
      date: new Date().toISOString(),
      transactionId: `TXN_${Date.now()}`,
      notes,
      // Include payment method specific data
      ...(paymentMethod === "card" && {
        cardDetails: {
          lastFour: cardNumber.slice(-4),
          cardholderName
        }
      }),
      ...(paymentMethod === "upi" && {
        upiId
      }),
      ...(paymentMethod === "online" && {
        bankName,
        accountNumber: accountNumber.slice(-4).padStart(accountNumber.length, '*')
      }),
      ...(paymentMethod === "cheque" && {
        chequeNumber,
        chequeBankName,
        chequeDate
      })
    };

    onPayment(fee, payment);
    onClose();
  };

  const totalAmount = paymentAmount + (fee.lateFee || 0);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "20px"
    }}>
      <div style={{
        ...card,
        maxWidth: "500px",
        width: "100%",
        margin: 0,
        maxHeight: "90vh",
        overflowY: "auto",
        padding: "24px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
            Make Payment
          </h3>
          <button
            onClick={onClose}
            style={{
              padding: "6px",
              border: "none",
              background: "none",
              fontSize: "18px",
              cursor: "pointer",
              color: "#666"
            }}
          >
            ×
          </button>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
            Student: <strong>{student.studentName}</strong> (Roll: {student.rollNo})
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
            Fee: <strong>{fee.name || `${fee.category.charAt(0).toUpperCase() + fee.category.slice(1)} Fee`}</strong>
          </div>
          <div style={{ fontSize: "14px", color: "#666" }}>
            Due Date: <strong>{new Date(fee.dueDate).toLocaleDateString()}</strong>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#111", marginBottom: "8px" }}>
            Payment Amount (₹)
          </label>
          <input
            type="number"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(Math.max(0, parseFloat(e.target.value) || 0))}
            style={inSt}
            min="0"
            step="0.01"
          />
          {fee.lateFee > 0 && (
            <div style={{ fontSize: "12px", color: "#DC2626", marginTop: "4px" }}>
              Late fee: ₹{fee.lateFee}
            </div>
          )}
          <div style={{ fontSize: "14px", fontWeight: "600", color: "#111", marginTop: "8px" }}>
            Total: ₹{totalAmount.toLocaleString()}
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#111", marginBottom: "8px" }}>
            Payment Method
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "8px" }}>
            {Object.entries(paymentMethods).map(([key, method]) => (
              <button
                key={key}
                onClick={() => setPaymentMethod(key)}
                style={{
                  padding: "12px",
                  border: paymentMethod === key ? "2px solid #3B82F6" : "1px solid #e5e5e0",
                  borderRadius: "8px",
                  background: paymentMethod === key ? "#DBEAFE" : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <span style={{ fontSize: "20px" }}>{method.icon}</span>
                <span style={{ fontSize: "12px", fontWeight: "500" }}>{method.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Card Payment Details */}
        {paymentMethod === "card" && (
          <div style={{ marginBottom: "20px", padding: "16px", backgroundColor: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
            <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", marginBottom: "12px" }}>
              Card Details
            </h4>
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
                    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
                    setCardNumber(formatted.slice(0, 19));
                  }}
                  placeholder="1234 5678 9012 3456"
                  style={inSt}
                  maxLength="19"
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        setExpiryDate(value.slice(0, 2) + '/' + value.slice(2, 4));
                      } else {
                        setExpiryDate(value);
                      }
                    }}
                    placeholder="MM/YY"
                    style={inSt}
                    maxLength="5"
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="123"
                    style={inSt}
                    maxLength="4"
                  />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
                  placeholder="John Doe"
                  style={inSt}
                />
              </div>
            </div>
          </div>
        )}

        {/* UPI Payment Details */}
        {paymentMethod === "upi" && (
          <div style={{ marginBottom: "20px", padding: "16px", backgroundColor: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
            <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", marginBottom: "12px" }}>
              UPI Details
            </h4>
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="user@upi"
                  style={inSt}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Confirm UPI ID
                </label>
                <input
                  type="text"
                  value={confirmUpiId}
                  onChange={(e) => setConfirmUpiId(e.target.value)}
                  placeholder="user@upi"
                  style={inSt}
                />
              </div>
              <div style={{ fontSize: "12px", color: "#6B7280", backgroundColor: "#FEF3C7", padding: "8px", borderRadius: "4px", border: "1px solid #FCD34D" }}>
                💡 UPI payment will redirect to your UPI app for authentication
              </div>
            </div>
          </div>
        )}

        {/* Online Banking Details */}
        {paymentMethod === "online" && (
          <div style={{ marginBottom: "20px", padding: "16px", backgroundColor: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
            <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", marginBottom: "12px" }}>
              Online Banking Details
            </h4>
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Bank Name
                </label>
                <select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  style={inSt}
                >
                  <option value="">Select Bank</option>
                  <option value="sbi">State Bank of India</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                  <option value="pnb">Punjab National Bank</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Account Number
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter account number"
                  style={inSt}
                />
              </div>
              <div style={{ fontSize: "12px", color: "#6B7280", backgroundColor: "#DBEAFE", padding: "8px", borderRadius: "4px", border: "1px solid #93C5FD" }}>
                🔒 You will be redirected to your bank's secure payment gateway
              </div>
            </div>
          </div>
        )}

        {/* Cheque Details */}
        {paymentMethod === "cheque" && (
          <div style={{ marginBottom: "20px", padding: "16px", backgroundColor: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
            <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", marginBottom: "12px" }}>
              Cheque Details
            </h4>
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Cheque Number
                </label>
                <input
                  type="text"
                  value={chequeNumber}
                  onChange={(e) => setChequeNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter cheque number"
                  style={inSt}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Bank Name
                </label>
                <input
                  type="text"
                  value={chequeBankName}
                  onChange={(e) => setChequeBankName(e.target.value)}
                  placeholder="Enter bank name"
                  style={inSt}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "4px" }}>
                  Cheque Date
                </label>
                <input
                  type="date"
                  value={chequeDate}
                  onChange={(e) => setChequeDate(e.target.value)}
                  style={inSt}
                />
              </div>
            </div>
          </div>
        )}

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#111", marginBottom: "8px" }}>
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add payment notes..."
            style={{ ...inSt, minHeight: "60px", resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={handlePayment}
            disabled={paymentAmount <= 0}
            style={{
              flex: 1,
              padding: "12px",
              fontSize: "14px",
              fontWeight: "500",
              borderRadius: "8px",
              border: "none",
              background: paymentAmount > 0 ? "#16A34A" : "#e5e5e0",
              color: paymentAmount > 0 ? "#fff" : "#999",
              cursor: paymentAmount > 0 ? "pointer" : "not-allowed"
            }}
          >
            Confirm Payment ₹{totalAmount.toLocaleString()}
          </button>
          <button
            onClick={onClose}
            style={{
              padding: "12px 16px",
              fontSize: "14px",
              fontWeight: "500",
              borderRadius: "8px",
              border: "1px solid #e5e5e0",
              background: "#fff",
              color: "#666",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// ── main component ───────────────────────────────────────
export default function FeeManagementPage() {
  const feeStructure = initialFeeStructure;
  const [studentFees, setStudentFees] = useState(initialStudentFees);
  const [selectedStudent, setSelectedStudent] = useState(studentFees[0]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [viewMode, setViewMode] = useState("students"); // "students" or "structure"
  const [showFeeDetails, setShowFeeDetails] = useState(false);
  const [selectedFeeDetails, setSelectedFeeDetails] = useState(null);

  const filteredStudents = studentFees.filter(student => {
    const matchesSearch = !search ||
      student.studentName.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.includes(search) ||
      student.class.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const calculateTotals = (student) => {
    const totalDue = student.fees.reduce((sum, fee) => sum + fee.amount, 0);
    const totalPaid = student.fees.reduce((sum, fee) => sum + (fee.paidAmount || 0), 0);
    const totalLateFees = student.fees.reduce((sum, fee) => sum + (fee.lateFee || 0), 0);
    const overdueCount = student.fees.filter(fee =>
      fee.status === "overdue" ||
      (new Date(fee.dueDate) < new Date() && fee.status !== "paid")
    ).length;

    return { totalDue, totalPaid, totalLateFees, overdueCount };
  };

  const handlePayment = (fee, payment) => {
    setStudentFees(studentFees.map(student => {
      if (student.studentId === selectedStudent.studentId) {
        return {
          ...student,
          fees: student.fees.map(f => {
            if (f.feeStructureId === fee.feeStructureId && f.dueDate === fee.dueDate) {
              const newPaidAmount = (f.paidAmount || 0) + payment.amount;
              const newStatus = newPaidAmount >= f.amount ? "paid" :
                               newPaidAmount > 0 ? "partial" : f.status;

              return {
                ...f,
                paidAmount: newPaidAmount,
                status: newStatus,
                paymentDate: payment.date,
                paymentMethod: payment.method,
                transactionId: payment.transactionId,
                lateFee: f.lateFee || 0
              };
            }
            return f;
          })
        };
      }
      return student;
    }));
  };

  const viewFeeDetails = (fee) => {
    setSelectedFeeDetails(fee);
    setShowFeeDetails(true);
  };

  const payFee = (fee) => {
    setSelectedFee(fee);
    setShowPaymentModal(true);
  };

  const overallStats = {
    totalStudents: studentFees.length,
    totalRevenue: studentFees.reduce((sum, student) =>
      sum + student.fees.reduce((feeSum, fee) => feeSum + (fee.paidAmount || 0), 0), 0
    ),
    pendingAmount: studentFees.reduce((sum, student) =>
      sum + student.fees.reduce((feeSum, fee) => feeSum + (fee.amount - (fee.paidAmount || 0)), 0), 0
    ),
    overdueStudents: studentFees.filter(student =>
      student.fees.some(fee => fee.status === "overdue" ||
        (new Date(fee.dueDate) < new Date() && fee.status !== "paid"))
    ).length
  };

  // ── render ───────────────────────────────────────────
  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Payment Modal */}
      {showPaymentModal && selectedFee && (
        <PaymentModal
          fee={selectedFee}
          student={selectedStudent}
          onClose={() => setShowPaymentModal(false)}
          onPayment={handlePayment}
        />
      )}

      {/* Fee Details Modal */}
      {showFeeDetails && selectedFeeDetails && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <div style={{
            ...card,
            maxWidth: "600px",
            width: "100%",
            margin: 0,
            maxHeight: "80vh",
            overflowY: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
                Fee Details
              </h3>
              <button
                onClick={() => setShowFeeDetails(false)}
                style={{
                  padding: "6px",
                  border: "none",
                  background: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                  color: "#666"
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
                <div>
                  <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Category</div>
                  <div style={{ fontSize: "14px", fontWeight: "500" }}>
                    {selectedFeeDetails.category.charAt(0).toUpperCase() + selectedFeeDetails.category.slice(1)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Amount</div>
                  <div style={{ fontSize: "14px", fontWeight: "500" }}>₹{selectedFeeDetails.amount.toLocaleString()}</div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Due Date</div>
                  <div style={{ fontSize: "14px", fontWeight: "500" }}>
                    {new Date(selectedFeeDetails.dueDate).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Status</div>
                  <Pill
                    label={paymentStatus[selectedFeeDetails.status].label}
                    bg={paymentStatus[selectedFeeDetails.status].bg}
                    color={paymentStatus[selectedFeeDetails.status].color}
                    border={paymentStatus[selectedFeeDetails.status].border}
                  />
                </div>
              </div>
            </div>

            {selectedFeeDetails.paymentDate && (
              <div style={{ marginBottom: "20px" }}>
                <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#111", margin: "0 0 12px" }}>
                  Payment Information
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                  <div>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Payment Date</div>
                    <div style={{ fontSize: "14px", fontWeight: "500" }}>
                      {new Date(selectedFeeDetails.paymentDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Method</div>
                    <div style={{ fontSize: "14px", fontWeight: "500" }}>
                      {paymentMethods[selectedFeeDetails.paymentMethod]?.label || selectedFeeDetails.paymentMethod}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Transaction ID</div>
                    <div style={{ fontSize: "14px", fontWeight: "500", fontFamily: "monospace" }}>
                      {selectedFeeDetails.transactionId}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Late Fee</div>
                    <div style={{ fontSize: "14px", fontWeight: "500" }}>
                      ₹{selectedFeeDetails.lateFee || 0}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: "8px" }}>
              {selectedFeeDetails.status !== "paid" && (
                <button
                  onClick={() => {
                    setShowFeeDetails(false);
                    payFee(selectedFeeDetails);
                  }}
                  style={{
                    padding: "10px 16px",
                    fontSize: "14px",
                    fontWeight: "500",
                    borderRadius: "8px",
                    border: "none",
                    background: "#16A34A",
                    color: "#fff",
                    cursor: "pointer"
                  }}
                >
                  Pay Now
                </button>
              )}
              <button
                onClick={() => setShowFeeDetails(false)}
                style={{
                  padding: "10px 16px",
                  fontSize: "14px",
                  fontWeight: "500",
                  borderRadius: "8px",
                  border: "1px solid #e5e5e0",
                  background: "#fff",
                  color: "#666",
                  cursor: "pointer"
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Fee Management</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Track payments & dues</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setViewMode("students")}
            style={{
              padding: "8px 16px",
              fontSize: "13px",
              fontWeight: "500",
              borderRadius: "8px",
              border: viewMode === "students" ? "none" : "1px solid #e5e5e0",
              background: viewMode === "students" ? "#1E40AF" : "#fff",
              color: viewMode === "students" ? "#fff" : "#666",
              cursor: "pointer"
            }}
          >
            Student Fees
          </button>
          <button
            onClick={() => setViewMode("structure")}
            style={{
              padding: "8px 16px",
              fontSize: "13px",
              fontWeight: "500",
              borderRadius: "8px",
              border: viewMode === "structure" ? "none" : "1px solid #e5e5e0",
              background: viewMode === "structure" ? "#1E40AF" : "#fff",
              color: viewMode === "structure" ? "#fff" : "#666",
              cursor: "pointer"
            }}
          >
            Fee Structure
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Overview</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>
              ₹{overallStats.totalRevenue.toLocaleString()}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Collected</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#DC2626", margin: 0 }}>
              ₹{overallStats.pendingAmount.toLocaleString()}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Pending Amount</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#F59E0B", margin: 0 }}>
              {overallStats.overdueStudents}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Overdue Students</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#10B981", margin: 0 }}>
              {overallStats.totalStudents}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Students</p>
          </div>
        </div>
      </div>

      {viewMode === "students" ? (
        <>
          {/* Search and Filter */}
          <div style={card}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ ...inSt, maxWidth: "250px" }}
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{ ...inSt, maxWidth: "150px" }}
              >
                <option value="All">All Students</option>
                <option value="overdue">Overdue Only</option>
                <option value="pending">Pending Only</option>
                <option value="paid">Paid Only</option>
              </select>
            </div>
          </div>

          {/* Students List */}
          <div style={{ display: "grid", gap: "16px" }}>
            {filteredStudents.map(student => {
              const stats = calculateTotals(student);
              const hasOverdue = stats.overdueCount > 0;

              return (
                <div
                  key={student.studentId}
                  onClick={() => setSelectedStudent(student)}
                  style={{
                    ...card,
                    cursor: "pointer",
                    borderLeft: hasOverdue ? "4px solid #DC2626" : "4px solid #10B981",
                    marginBottom: "0"
                  }}
                  onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                  onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <div>
                      <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: "0 0 4px" }}>
                        {student.studentName}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "12px", color: "#666" }}>
                        <span>📚 {student.class}</span>
                        <span>🎫 Roll: {student.rollNo}</span>
                        {hasOverdue && <span style={{ color: "#DC2626" }}>⚠️ {stats.overdueCount} overdue</span>}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "20px", fontWeight: "600", color: "#111" }}>
                        ₹{stats.totalDue.toLocaleString()}
                      </div>
                      <div style={{ fontSize: "12px", color: stats.totalPaid === stats.totalDue ? "#10B981" : "#F59E0B" }}>
                        Paid: ₹{stats.totalPaid.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                    {student.fees.map(fee => (
                      <FeeCard
                        key={`${fee.feeStructureId}-${fee.dueDate}`}
                        fee={fee}
                        onPay={payFee}
                        onViewDetails={viewFeeDetails}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Fee Structure View */
        <div style={{ display: "grid", gap: "16px" }}>
          {feeStructure.map(fee => {
            const categoryStyle = feeCategories[fee.category];

            return (
              <div key={fee.id} style={{
                ...card,
                borderLeft: `4px solid ${categoryStyle.color}`,
                marginBottom: "0"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: categoryStyle.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px"
                    }}>
                      {categoryStyle.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: "0 0 4px" }}>
                        {fee.name}
                      </h4>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "12px", color: "#666" }}>
                        <span>📚 {fee.class}</span>
                        <span>🔄 {fee.frequency}</span>
                        <span>📅 Due: {fee.dueDay}th of month</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "20px", fontWeight: "600", color: "#111" }}>
                      ₹{fee.amount.toLocaleString()}
                    </div>
                    <div style={{ fontSize: "12px", color: "#DC2626" }}>
                      Late fee: ₹{fee.lateFee}
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: "14px", color: "#666", marginBottom: "12px" }}>
                  {fee.description}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: "12px", color: "#888" }}>
                    Academic Year: {fee.academicYear}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: "500",
                      borderRadius: "6px",
                      border: "1px solid #e5e5e0",
                      background: "#fff",
                      color: "#666",
                      cursor: "pointer"
                    }}>
                      Edit
                    </button>
                    <button style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: "500",
                      borderRadius: "6px",
                      border: "1px solid #e5e5e0",
                      background: "#fff",
                      color: "#666",
                      cursor: "pointer"
                    }}>
                      Duplicate
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}