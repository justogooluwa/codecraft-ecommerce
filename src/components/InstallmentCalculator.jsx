import { useMemo, useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

const InstallmentCalculator = ({
  price,
  options = [],
  minimumDepositPercentage = 30,
  onPlanChange,
}) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [deposit, setDeposit] = useState(
    Math.round(price * minimumDepositPercentage / 100)
  );

  const minimumDeposit = Math.round(
    price * minimumDepositPercentage / 100
  );

  const calculation = useMemo(() => {
    if (!selectedPlan) return null;

    const balance = price - deposit;

    const interest = balance *
      (selectedPlan.interestRate / 100);

    const total = balance + interest;

    return {
      balance,
      interest,
      total,
      repayment: total / selectedPlan.months,
    };
  }, [price, deposit, selectedPlan]);

  const handlePlanChange = (plan) => {
    setSelectedPlan(plan);

    onPlanChange?.({
      type: "installment",
      months: plan.months,
      interestRate: plan.interestRate,
    });
  };

  const handleDepositChange = (value) => {
    const amount = Number(value);

    setDeposit(amount);

    if (selectedPlan) {
      onPlanChange?.({
        type: "installment",
        months: selectedPlan.months,
        interestRate: selectedPlan.interestRate,
        deposit: amount,
      });
    }
  };

  return (
    <div className="border border-gray-200 rounded-xl p-5 mt-5">

      <div className="flex items-center gap-2 mb-5">
        <Calculator className="text-blue-600" />
        <h3 className="font-bold text-lg">
          Installment Payment Calculator
        </h3>
      </div>

      <p className="text-sm text-gray-500 mb-3">
        Select your preferred repayment duration.
      </p>

      <div className="grid grid-cols-3 gap-3">
        {options.map((plan) => (
          <button
            key={plan.months}
            onClick={() => handlePlanChange(plan)}
            className={`border rounded-xl p-3 text-center transition ${
              selectedPlan?.months === plan.months
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-blue-400"
            }`}
          >
            <p className="font-bold">
              {plan.months} Months
            </p>

            <p className="text-xs mt-1">
              {plan.interestRate}% interest
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <label className="block text-sm font-semibold mb-2">
          Initial Deposit
        </label>

        <input
          type="number"
          min={minimumDeposit}
          max={price}
          value={deposit}
          onChange={(e) => handleDepositChange(e.target.value)}
          className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-blue-500"
        />

        <p className="text-xs text-gray-500 mt-2">
          Minimum deposit: {formatPrice(minimumDeposit)}
        </p>
      </div>

      {calculation && (
        <div className="bg-blue-50 rounded-xl p-4 mt-6 space-y-3">

          <h4 className="font-bold text-blue-900">
            Your Payment Breakdown
          </h4>

          <div className="flex justify-between text-sm">
            <span>Product Price</span>
            <span>{formatPrice(price)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Initial Deposit</span>
            <span>{formatPrice(deposit)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Remaining Balance</span>
            <span>{formatPrice(calculation.balance)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Interest</span>
            <span>{formatPrice(calculation.interest)}</span>
          </div>

          <hr className="border-blue-200" />

          <div className="flex justify-between font-bold">
            <span>Monthly Repayment</span>
            <span className="text-blue-700">
              {formatPrice(calculation.repayment)}
            </span>
          </div>

          <div className="flex justify-between text-sm font-semibold">
            <span>Total Payment</span>
            <span>{formatPrice(deposit + calculation.total)}</span>
          </div>

          <p className="text-xs text-blue-800 flex items-start gap-2">
            <CheckCircle2 size={15} />
            This is an illustrative estimate. Final terms are subject
            to backend pricing and approval.
          </p>
        </div>
      )}
    </div>
  );
};

export default InstallmentCalculator;
