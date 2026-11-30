
export default function ColorPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium">Theme</label>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-10 h-8 p-0 border rounded" />
    </div>
  );
}
