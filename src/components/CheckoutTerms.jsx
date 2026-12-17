import { FileText } from "lucide-react";

const CheckoutTerms = ({ accepted, onChange }) => {
  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-2 mb-3">
        <FileText size={20} className="text-blue-600" />
        <h3 className="font-semibold text-gray-900">
          Terms and Conditions
        </h3>
      </div>

      <div className="mb-4 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
        <p className="mb-2 font-medium text-gray-800">
          Please review before placing your order.
        </p>

        <ul className="list-disc space-y-2 pl-5">
          <li>
            You confirm that the personal and delivery information
            provided is accurate.
          </li>
          <li>
            Product availability and final pricing are subject
            to confirmation.
          </li>
          <li>
            Installment purchases must follow the agreed payment
            schedule.
          </li>
          <li>
            Orders are subject to CodeCraft's delivery, pickup,
            return and refund policies.
          </li>
          <li>
            Your order is not considered paid until payment
            has been successfully confirmed.
          </li>
        </ul>
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-4 w-4 accent-blue-600"
        />

        <span className="text-sm text-gray-700">
          I have read and agree to CodeCraft's Terms and
          Conditions and purchase policies.
        </span>
      </label>
    </div>
  );
};

export default CheckoutTerms;
