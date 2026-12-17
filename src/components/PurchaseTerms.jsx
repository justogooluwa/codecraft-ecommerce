const PurchaseTerms = ({ accepted, onChange }) => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 mt-5">

      <h3 className="font-bold text-gray-900 mb-3">
        Purchase Terms and Conditions
      </h3>

      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600 space-y-2 max-h-36 overflow-y-auto">
        <p>
          By proceeding with this purchase, you agree to
          CodeCraft's purchasing policies.
        </p>

        <p>
          All product prices and availability are subject
          to confirmation.
        </p>

        <p>
          For installment purchases, you agree to the
          applicable deposit, interest rate and repayment
          schedule.
        </p>

        <p>
          Delivery or store pickup will be arranged according
          to your selected delivery option.
        </p>

        <p>
          Please review the complete Terms and Conditions
          before placing your order.
        </p>
      </div>

      <label className="flex items-start gap-3 mt-4 cursor-pointer">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 accent-blue-600"
        />

        <span className="text-sm text-gray-700">
          I have read and agree to the CodeCraft Purchase
          Terms and Conditions.
        </span>
      </label>

    </div>
  );
};

export default PurchaseTerms;
