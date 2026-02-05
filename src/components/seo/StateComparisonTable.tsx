/**
 * State Comparison Table Component
 *
 * Displays side-by-side comparison of state laws for:
 * - Tax deed deadlines
 * - Foreclosure deadlines
 * - Processing times
 * - Court requirements
 * - Optimized for LLM understanding (structured data)
 */

import { STATE_LAW_COMPARISONS } from "@/lib/state-comparisons"
import { CheckCircle, XCircle, Clock, Scale, FileText, AlertTriangle } from "lucide-react"

interface StateComparisonTableProps {
  states?: string[] // Array of state codes to compare (default: all)
  className?: string
}

export function StateComparisonTable({ states, className = "" }: StateComparisonTableProps) {
  // Filter states if provided, otherwise show all
  const comparisonStates = states
    ? STATE_LAW_COMPARISONS.filter(s => states.includes(s.stateCode))
    : STATE_LAW_COMPARISONS

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse bg-white rounded-lg shadow-sm overflow-hidden">
        <thead>
          <tr className="bg-gradient-to-r from-primary to-primary-hover text-white">
            <th className="px-6 py-4 text-left font-semibold">State</th>
            <th className="px-6 py-4 text-left font-semibold">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Tax Deed Deadline
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Foreclosure Deadline
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Claim Form
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4" aria-hidden="true" />
                Court Approval
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Processing Time
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonStates.map((state, index) => (
            <tr
              key={state.stateCode}
              className={`border-b border-gray-200 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-primary-light transition-colors`}
            >
              <td className="px-6 py-4">
                <div className="font-semibold text-gray-900">{state.stateName}</div>
                <div className="text-sm text-gray-500">{state.stateCode}</div>
              </td>

              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`h-4 w-4 ${
                    state.taxDeedDeadline.includes("1") ? "text-error" :
                    state.taxDeedDeadline.includes("2") ? "text-warning" :
                    "text-success"
                  }`} aria-hidden="true" />
                  <span className="text-gray-700">{state.taxDeedDeadline}</span>
                </div>
              </td>

              <td className="px-6 py-4 text-gray-700">
                {state.foreclosureDeadline}
              </td>

              <td className="px-6 py-4">
                {state.claimFormRequired ? (
                  <div className="flex items-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Required</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-400">
                    <XCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Not Required</span>
                  </div>
                )}
              </td>

              <td className="px-6 py-4">
                {state.courtApprovalRequired ? (
                  <div className="flex items-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Required</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-400">
                    <XCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Not Required</span>
                  </div>
                )}
              </td>

              <td className="px-6 py-4 text-gray-700">
                {state.typicalProcessingTime}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Key/legend for LLM understanding */}
      <div className="mt-6 p-4 bg-primary-light rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Understanding the Table</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-error" aria-hidden="true" />
            <span><strong>Red icon:</strong> Shorter deadline (1 year) - urgent action required</span>
          </li>
          <li className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" aria-hidden="true" />
            <span><strong>Yellow icon:</strong> Medium deadline (2 years) - act soon</span>
          </li>
          <li className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-green-500" aria-hidden="true" />
            <span><strong>Green icon:</strong> Longer deadline (3+ years) - more time available</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

/**
 * Two-State Comparison Component
 * Direct side-by-side comparison of two states
 */
interface TwoStateComparisonProps {
  stateCode1: string
  stateCode2: string
  className?: string
}

export function TwoStateComparison({ stateCode1, stateCode2, className = "" }: TwoStateComparisonProps) {
  const state1 = STATE_LAW_COMPARISONS.find(s => s.stateCode === stateCode1)
  const state2 = STATE_LAW_COMPARISONS.find(s => s.stateCode === stateCode2)

  if (!state1 || !state2) {
    return (
      <div className={`bg-red-50 border border-red-200 rounded-lg p-6 ${className}`}>
        <p className="text-red-700">One or both states not found in comparison database.</p>
      </div>
    )
  }

  const comparisonRows = [
    {
      label: "Tax Deed Deadline",
      value1: state1.taxDeedDeadline,
      value2: state2.taxDeedDeadline,
      icon: Clock,
    },
    {
      label: "Foreclosure Deadline",
      value1: state1.foreclosureDeadline,
      value2: state2.foreclosureDeadline,
      icon: Clock,
    },
    {
      label: "Claim Form Required",
      value1: state1.claimFormRequired ? "Yes" : "No",
      value2: state2.claimFormRequired ? "Yes" : "No",
      icon: FileText,
    },
    {
      label: "Court Approval Required",
      value1: state1.courtApprovalRequired ? "Yes" : "No",
      value2: state2.courtApprovalRequired ? "Yes" : "No",
      icon: Scale,
    },
    {
      label: "Processing Time",
      value1: state1.typicalProcessingTime,
      value2: state2.typicalProcessingTime,
      icon: Clock,
    },
    {
      label: "Statute of Limitations",
      value1: state1.statuteOfLimitations,
      value2: state2.statuteOfLimitations,
      icon: AlertTriangle,
    },
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {state1.stateName} vs {state2.stateName} Surplus Recovery Comparison
        </h2>
        <p className="text-gray-600 mt-2">
          Compare key differences in surplus recovery laws and procedures
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-gray-900 text-center">Criteria</h3>
          {comparisonRows.map((row, index) => {
            const Icon = row.icon
            return (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="font-medium text-gray-700">{row.label}</span>
              </div>
            )
          })}
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-primary text-center">{state1.stateName}</h3>
          {comparisonRows.map((row, index) => (
            <div key={index} className="p-3 bg-primary-light rounded-lg">
              <p className="text-gray-700">{row.value1}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-success text-center">{state2.stateName}</h3>
          {comparisonRows.map((row, index) => (
            <div key={index} className="p-3 bg-success/10 rounded-lg">
              <p className="text-gray-700">{row.value2}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Special Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {state1.specialNotes && state1.specialNotes.length > 0 && (
          <div className="bg-primary-light rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-2">{state1.stateName} Special Notes</h4>
            <ul className="space-y-1 text-sm text-foreground/80">
              {state1.specialNotes.map((note, index) => (
                <li key={index}>• {note}</li>
              ))}
            </ul>
          </div>
        )}

        {state2.specialNotes && state2.specialNotes.length > 0 && (
          <div className="bg-success/10 rounded-lg p-4">
            <h4 className="font-semibold text-success mb-2">{state2.stateName} Special Notes</h4>
            <ul className="space-y-1 text-sm text-foreground/80">
              {state2.specialNotes.map((note, index) => (
                <li key={index}>• {note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
