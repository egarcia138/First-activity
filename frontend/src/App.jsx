import { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:8000'

function Card({ title, children }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <h2 className="mb-3 text-lg font-semibold text-slate-800">{title}</h2>
      {children}
    </div>
  )
}

export default function App() {
  const [file, setFile] = useState(null)
  const [shifts, setShifts] = useState([])
  const [selectedShift, setSelectedShift] = useState('')
  const [bridge, setBridge] = useState(null)
  const [baseShift, setBaseShift] = useState('')
  const [compareShift, setCompareShift] = useState('')
  const [comparison, setComparison] = useState(null)

  const fetchShifts = async () => {
    const res = await axios.get(`${API}/shifts`)
    setShifts(res.data)
  }

  useEffect(() => {
    fetchShifts().catch(console.error)
  }, [])

  const uploadCsv = async () => {
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    await axios.post(`${API}/upload`, formData)
    await fetchShifts()
  }

  const loadBridge = async () => {
    if (!selectedShift) return
    const res = await axios.get(`${API}/bridge/${selectedShift}`)
    setBridge(res.data)
  }

  const loadComparison = async () => {
    if (!baseShift || !compareShift) return
    const res = await axios.get(`${API}/compare`, {
      params: { base_shift_id: baseShift, compare_shift_id: compareShift },
    })
    setComparison(res.data)
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">ShiftBridgePro</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="CSV Upload">
          <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0])} />
          <button className="ml-3 rounded bg-blue-600 px-4 py-2 text-white" onClick={uploadCsv}>
            Upload
          </button>
        </Card>

        <Card title="Bridge Generator">
          <select className="mr-3 rounded border p-2" onChange={(e) => setSelectedShift(e.target.value)} value={selectedShift}>
            <option value="">Select Shift</option>
            {shifts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shift_name} {s.date}
              </option>
            ))}
          </select>
          <button className="rounded bg-emerald-600 px-4 py-2 text-white" onClick={loadBridge}>
            Generate
          </button>
        </Card>

        {bridge && (
          <Card title="Bridge Output">
            <p><strong>Primary Driver:</strong> {bridge.primary_driver}</p>
            <p className="mt-2">{bridge.quantified_gap}</p>
            <p className="mt-2 text-slate-700">{bridge.narrative}</p>
            <h3 className="mt-3 font-semibold">Short-Term Actions</h3>
            <ul className="list-disc pl-5">
              {bridge.action_plan.short_term.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3 className="mt-3 font-semibold">Medium-Term Actions</h3>
            <ul className="list-disc pl-5">
              {bridge.action_plan.medium_term.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Card>
        )}

        <Card title="Shift Comparison">
          <div className="flex flex-wrap gap-2">
            <select className="rounded border p-2" onChange={(e) => setBaseShift(e.target.value)} value={baseShift}>
              <option value="">Base Shift</option>
              {shifts.map((s) => (
                <option key={`base-${s.id}`} value={s.id}>
                  {s.shift_name} {s.date}
                </option>
              ))}
            </select>
            <select className="rounded border p-2" onChange={(e) => setCompareShift(e.target.value)} value={compareShift}>
              <option value="">Compare Shift</option>
              {shifts.map((s) => (
                <option key={`cmp-${s.id}`} value={s.id}>
                  {s.shift_name} {s.date}
                </option>
              ))}
            </select>
            <button className="rounded bg-violet-600 px-4 py-2 text-white" onClick={loadComparison}>Compare</button>
          </div>
          {comparison && (
            <div className="mt-4 text-sm">
              <p className="font-medium">{comparison.summary}</p>
              <h4 className="mt-2 font-semibold">Coaching Focus</h4>
              <ul className="list-disc pl-5">
                {comparison.coaching_focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h4 className="mt-2 font-semibold">Recognition</h4>
              <ul className="list-disc pl-5">
                {comparison.recognition.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
        </Card>
      </div>
    </main>
  )
}
